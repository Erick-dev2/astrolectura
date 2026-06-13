import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";
import { generarHoroscopo } from "@/lib/selector";
import { SIGNOS_INFO } from "@/lib/zodiac";
import type { Signo } from "@/lib/zodiac";

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("sessionId");
  if (!sessionId) return NextResponse.json({ error: "Sin sesión" }, { status: 400 });

  const [sesion] = await sql`
    SELECT id, signo, respuestas, pago_completado
    FROM sesiones WHERE id = ${sessionId}
  `;

  if (!sesion) return NextResponse.json({ error: "No encontrada" }, { status: 404 });
  if (sesion.pago_completado) return NextResponse.json({ pagado: true });

  const horoscopo = generarHoroscopo(
    sesion.id,
    sesion.signo as Signo,
    sesion.respuestas as Record<string, string>
  );

  const info = SIGNOS_INFO[sesion.signo as Signo];

  // Solo devolvemos las primeras frases, no el horóscopo completo
  const primerasFrases = horoscopo.general.split(". ").slice(0, 2).join(". ") + ".";

  return NextResponse.json({
    signo: sesion.signo,
    info,
    primerasFrases,
    areaTitulo: horoscopo.areaPrincipal.titulo,
  });
}
