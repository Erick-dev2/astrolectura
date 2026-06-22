export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import sql from "@/lib/db";
import { getPrecioActualMXN } from "@/lib/pricing";

export async function POST(req: NextRequest) {
  try {
    const { sessionId, fbp, fbc } = await req.json();
    if (!sessionId) return NextResponse.json({ error: "sessionId requerido" }, { status: 400 });

    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
    const userAgent = (req.headers.get("user-agent") ?? "").slice(0, 200);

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

    const precioMXN = getPrecioActualMXN();

    const paymentIntent = await stripe.paymentIntents.create({
      amount: precioMXN * 100,
      currency: "mxn",
      customer: customer.id,
      setup_future_usage: "off_session",
      statement_descriptor_suffix: "ASTROLECTURA",
      metadata: {
        sessionId: sesion.id,
        customerId: customer.id,
        fbp: fbp ?? "",
        fbc: fbc ?? "",
        clientIp,
        userAgent,
      },
    });

    await sql`UPDATE sesiones SET stripe_session_id = ${paymentIntent.id} WHERE id = ${sessionId}`;

    return NextResponse.json({ clientSecret: paymentIntent.client_secret, precioMXN });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error interno";
    console.error("Checkout error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
