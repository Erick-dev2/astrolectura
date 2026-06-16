export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import sql from "@/lib/db";

const PRICE_ONE_TIME = "price_1TiE6zIdpOLfyLE9Ql3vvGZG";
const PRICE_SUBSCRIPTION = "price_1TiE7VIdpOLfyLE96rK9TJor";

export async function POST(req: NextRequest) {
  try {
    const { sessionId } = await req.json();
    if (!sessionId) return NextResponse.json({ error: "sessionId requerido" }, { status: 400 });

    const [sesion] = await sql`SELECT id, nombre, pago_completado FROM sesiones WHERE id = ${sessionId}`;
    if (!sesion) return NextResponse.json({ error: "Sesión no encontrada" }, { status: 404 });
    if (sesion.pago_completado) return NextResponse.json({ error: "Ya pagado" }, { status: 400 });

    if (process.env.STRIPE_SECRET_KEY?.includes("placeholder")) {
      await sql`UPDATE sesiones SET pago_completado = TRUE WHERE id = ${sessionId}`;
      return NextResponse.json({ redirect: `/resultado?token=${sessionId}` });
    }

    const customer = await stripe.customers.create({
      name: sesion.nombre,
      metadata: { sessionId: sesion.id },
    });

    const subscription = await stripe.subscriptions.create({
      customer: customer.id,
      items: [{ price: PRICE_SUBSCRIPTION }],
      trial_period_days: 1,
      add_invoice_items: [{ price: PRICE_ONE_TIME }],
      payment_behavior: "default_incomplete",
      payment_settings: { save_default_payment_method: "on_subscription" },
      expand: ["latest_invoice.payment_intent"],
      metadata: { sessionId: sesion.id },
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const invoice = subscription.latest_invoice as any;
    const clientSecret = invoice?.payment_intent?.client_secret as string | undefined;
    const paymentIntentId = invoice?.payment_intent?.id as string | null ?? null;

    if (!clientSecret) {
      console.error("No clientSecret en invoice:", JSON.stringify(invoice, null, 2));
      return NextResponse.json({ error: "Error al crear el pago" }, { status: 500 });
    }

    await sql`UPDATE sesiones SET stripe_session_id = ${paymentIntentId} WHERE id = ${sessionId}`;

    return NextResponse.json({ clientSecret });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error interno";
    console.error("Checkout error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
