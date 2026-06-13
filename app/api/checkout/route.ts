import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { sessionId } = await req.json();

    if (!sessionId) {
      return NextResponse.json({ error: "sessionId requerido" }, { status: 400 });
    }

    const [sesion] = await sql`
      SELECT id, nombre, signo, pago_completado
      FROM sesiones
      WHERE id = ${sessionId}
    `;

    if (!sesion) {
      return NextResponse.json({ error: "Sesión no encontrada" }, { status: 404 });
    }

    if (sesion.pago_completado) {
      return NextResponse.json({ error: "Esta sesión ya fue pagada" }, { status: 400 });
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    // Modo test sin Stripe configurado
    if (process.env.STRIPE_SECRET_KEY?.includes("placeholder")) {
      await sql`UPDATE sesiones SET pago_completado = TRUE WHERE id = ${sessionId}`;
      return NextResponse.json({ url: `${appUrl}/resultado?token=${sesion.id}` });
    }

    // Payment Link con ambos productos (lectura + suscripción mensual)
    const paymentLink = process.env.STRIPE_PAYMENT_LINK!;
    const paymentUrl = `${paymentLink}?client_reference_id=${sesion.id}`;

    return NextResponse.json({ url: paymentUrl });
  } catch (err) {
    console.error("Error en /api/checkout:", err);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
