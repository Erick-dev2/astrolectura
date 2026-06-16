export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import sql from "@/lib/db";
import Stripe from "stripe";

const PRICE_SUBSCRIPTION = "price_1TiE7VIdpOLfyLE96rK9TJor";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) return NextResponse.json({ error: "Sin firma" }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error("Webhook signature error:", err);
    return NextResponse.json({ error: "Firma inválida" }, { status: 400 });
  }

  switch (event.type) {
    case "payment_intent.succeeded": {
      const pi = event.data.object as Stripe.PaymentIntent;
      const sessionId = pi.metadata?.sessionId;
      const customerId = pi.metadata?.customerId ?? pi.customer as string;

      if (sessionId) {
        await sql`UPDATE sesiones SET pago_completado = TRUE WHERE id = ${sessionId}`;
      }

      // Crear suscripción mensual con el método de pago guardado
      if (customerId && pi.payment_method) {
        try {
          await stripe.subscriptions.create({
            customer: customerId,
            items: [{ price: PRICE_SUBSCRIPTION }],
            trial_period_days: 1,
            default_payment_method: pi.payment_method as string,
            metadata: { sessionId: sessionId ?? "" },
          });
        } catch (subErr) {
          console.error("Error creando suscripción:", subErr);
        }
      }
      break;
    }

    // Legado: payment link
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const sessionId = session.metadata?.sessionId ?? session.client_reference_id;
      if (sessionId) {
        await sql`UPDATE sesiones SET pago_completado = TRUE WHERE id = ${sessionId}`;
      }
      break;
    }
  }

  return NextResponse.json({ received: true });
}
