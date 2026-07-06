export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import sql from "@/lib/db";
import Stripe from "stripe";
import { sendPurchaseEvent } from "@/lib/metaConversions";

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

      await sendPurchaseEvent({
        eventId: pi.id,
        value: pi.amount / 100,
        currency: pi.currency.toUpperCase(),
        clientIp: pi.metadata?.clientIp,
        userAgent: pi.metadata?.userAgent,
        fbp: pi.metadata?.fbp,
        fbc: pi.metadata?.fbc,
      });

      // Adjuntar tarjeta al cliente y crear suscripción mensual
      if (customerId && pi.payment_method) {
        const paymentMethodId = pi.payment_method as string;

        try {
          await stripe.paymentMethods.attach(paymentMethodId, { customer: customerId });
        } catch (attachErr: unknown) {
          const code = (attachErr as { code?: string })?.code;
          if (code !== "resource_already_exists") {
            console.error("Error adjuntando tarjeta:", attachErr);
          }
        }

        try {
          await stripe.customers.update(customerId, {
            invoice_settings: { default_payment_method: paymentMethodId },
          });
          await stripe.subscriptions.create({
            customer: customerId,
            items: [{ price: PRICE_SUBSCRIPTION }],
            trial_period_days: 30,
            default_payment_method: paymentMethodId,
            metadata: { sessionId: sessionId ?? "" },
          });
          console.log("Suscripción creada para customer:", customerId);
        } catch (subErr) {
          console.error("Error creando suscripción:", subErr);
        }
      }
      break;
    }

    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const sessionId = session.metadata?.sessionId ?? session.client_reference_id;
      if (!sessionId) break;

      await sql`
        UPDATE sesiones
        SET pago_completado = TRUE, stripe_session_id = ${session.id}
        WHERE id = ${sessionId}
      `;

      await sendPurchaseEvent({
        eventId: session.id,
        value: (session.amount_total ?? 20000) / 100,
        currency: (session.currency ?? "mxn").toUpperCase(),
      });

      // Crear suscripción si el pago fue con link (mode = payment) y hay customer
      const customerId = session.customer as string | null;
      if (session.mode === "payment" && customerId) {
        try {
          await stripe.subscriptions.create({
            customer: customerId,
            items: [{ price: PRICE_SUBSCRIPTION }],
            trial_period_days: 1,
            metadata: { sessionId },
          });
          console.log("Suscripción creada para customer:", customerId);
        } catch (subErr) {
          console.error("Error creando suscripción:", subErr);
        }
      }
      break;
    }
  }

  return NextResponse.json({ received: true });
}
