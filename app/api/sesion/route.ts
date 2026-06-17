import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";
import { calcularSigno } from "@/lib/zodiac";

export async function POST(req: NextRequest) {
  try {
    const { nombre, fechaNacimiento, respuestas } = await req.json();

    if (!nombre || !fechaNacimiento) {
      return NextResponse.json({ error: "Datos incompletos" }, { status: 400 });
    }

    const respuestasFinal = respuestas ?? {
      area: "personal",
      estado: "esperanza",
      reto: "ninguno",
      amor: "privado",
      economia: "estable",
      energia: "claridad",
    };

    const signo = calcularSigno(fechaNacimiento);

    const [sesion] = await sql`
      INSERT INTO sesiones (nombre, fecha_nacimiento, signo, respuestas)
      VALUES (${nombre}, ${fechaNacimiento}, ${signo}, ${JSON.stringify(respuestasFinal)})
      RETURNING id, signo
    `;

    return NextResponse.json({ sessionId: sesion.id, signo: sesion.signo });
  } catch (err) {
    console.error("Error en /api/sesion:", err);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
