export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import sql from "@/lib/db";

export async function GET(req: NextRequest) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const sessionId = req.nextUrl.searchParams.get("session_id");

  if (!sessionId) {
    return NextResponse.redirect(`${appUrl}/`);
  }

  try {
    const stripeSession = await stripe.checkout.sessions.retrieve(sessionId);
    const token = stripeSession.client_reference_id;

    if (!token) {
      return NextResponse.redirect(`${appUrl}/`);
    }

    // Marcar como pagado si el webhook aún no llegó
    if (stripeSession.payment_status === "paid" || stripeSession.status === "complete") {
      await sql`
        UPDATE sesiones SET pago_completado = TRUE WHERE id = ${token}
      `;
    }

    return NextResponse.redirect(`${appUrl}/resultado?token=${token}`);
  } catch {
    return NextResponse.redirect(`${appUrl}/`);
  }
}
