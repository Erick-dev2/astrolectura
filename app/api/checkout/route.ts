export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";

const STRIPE_LINK = "https://buy.stripe.com/6oUbJ139acGG4nv6Cs7N602";

export async function POST(req: NextRequest) {
  try {
    const { sessionId } = await req.json();
    if (!sessionId) return NextResponse.json({ error: "sessionId requerido" }, { status: 400 });

    const [sesion] = await sql`SELECT id, pago_completado FROM sesiones WHERE id = ${sessionId}`;
    if (!sesion) return NextResponse.json({ error: "Sesión no encontrada" }, { status: 404 });
    if (sesion.pago_completado) return NextResponse.json({ redirect: `/resultado?token=${sessionId}` });

    return NextResponse.json({ redirect: `${STRIPE_LINK}?client_reference_id=${sessionId}` });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error interno";
    console.error("Checkout error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
