export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import sql from "@/lib/db";
import Stripe from "stripe";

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
    // Flujo Payment Element (nuevo)
    case "payment_intent.succeeded": {
      const pi = event.data.object as Stripe.PaymentIntent;
      await sql`UPDATE sesiones SET pago_completado = TRUE WHERE stripe_session_id = ${pi.id}`;
      break;
    }

    // Flujo Payment Link (legado, por si acaso)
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
