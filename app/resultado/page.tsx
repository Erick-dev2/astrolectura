export const dynamic = "force-dynamic";

import { notFound, redirect } from "next/navigation";
import sql from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { generarHoroscopo, getMesActual, getAnoActual } from "@/lib/selector";
import { SIGNOS_INFO } from "@/lib/zodiac";
import type { Signo } from "@/lib/zodiac";
import Link from "next/link";
import { PixelPurchase } from "./PixelPurchase";

interface Props {
  searchParams: Promise<{ token?: string }>;
}

export default async function ResultadoPage({ searchParams }: Props) {
  const { token } = await searchParams;
  if (!token) redirect("/");

  const [sesion] = await sql`
    SELECT id, nombre, signo, respuestas, pago_completado, stripe_session_id FROM sesiones WHERE id = ${token}
  `;
  if (!sesion) notFound();

  // Si el webhook aún no llegó, verificamos directamente con Stripe
  if (!sesion.pago_completado && sesion.stripe_session_id) {
    try {
      const stripeId = sesion.stripe_session_id as string;
      if (stripeId.startsWith("pi_")) {
        const pi = await stripe.paymentIntents.retrieve(stripeId);
        if (pi.status === "succeeded") {
          await sql`UPDATE sesiones SET pago_completado = TRUE WHERE id = ${token}`;
          sesion.pago_completado = true;
        }
      } else {
        const checkoutSession = await stripe.checkout.sessions.retrieve(stripeId);
        if (checkoutSession.payment_status === "paid") {
          await sql`UPDATE sesiones SET pago_completado = TRUE WHERE id = ${token}`;
          sesion.pago_completado = true;
        }
      }
    } catch {
      // Si falla la consulta a Stripe, seguimos con el estado de la BD
    }
  }

  if (!sesion.pago_completado) redirect("/preview");

  let montoPagadoMXN = 20;
  if (sesion.stripe_session_id?.startsWith("pi_")) {
    try {
      const pi = await stripe.paymentIntents.retrieve(sesion.stripe_session_id);
      montoPagadoMXN = pi.amount / 100;
    } catch {
      // Si falla, nos quedamos con el valor por defecto
    }
  }

  const h = generarHoroscopo(sesion.id, sesion.signo as Signo, sesion.respuestas as Record<string, string>);
  const info = SIGNOS_INFO[sesion.signo as Signo];
  const mes = getMesActual();
  const ano = getAnoActual();
  const mesCapital = mes.charAt(0).toUpperCase() + mes.slice(1);

  return (
    <main className="min-h-screen px-4 py-12">
      <PixelPurchase eventId={sesion.stripe_session_id ?? sesion.id} value={montoPagadoMXN} />
      <div className="max-w-2xl mx-auto">

        {/* Cabecera */}
        <div className="text-center mb-10">
          <span className="text-xl tracking-widest" style={{ color: "#C9A84C" }}>✦ ASTROLECTURA ✦</span>
          <div className="mt-4 text-7xl float-anim">{info.emoji}</div>
          <h1 className="mt-3 text-3xl font-bold" style={{ color: "#F5F0FF" }}>
            {sesion.nombre}, tu lectura de {mesCapital}
          </h1>
          <p className="mt-1 text-lg" style={{ color: "#C9A84C" }}>
            {info.nombre} · {info.elemento} · {info.fechas}
          </p>

          {/* Botón PDF */}
          <div className="mt-5">
            <Link
              href={`/imprimir?token=${token}`}
              target="_blank"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all"
              style={{ border: "1px solid rgba(201,168,76,0.4)", color: "#C9A84C" }}
            >
              ↓ Descargar PDF
            </Link>
          </div>
        </div>

        {/* 1. Visión General */}
        <Section emoji="🌌" titulo="Visión General del Mes" contenido={h.general} />

        {/* 2. Planeta del Mes */}
        <Section emoji="🪐" titulo="Planeta del Mes" contenido={h.planeta} acento />

        {/* 3. Área Principal */}
        <Section emoji="⭐" titulo={h.areaPrincipal.titulo} contenido={h.areaPrincipal.texto} destacado />

        {/* 4. Semana a Semana */}
        <div className="card-cosmic p-6 mb-6">
          <h2 className="text-sm font-semibold tracking-widest mb-5 flex items-center gap-2" style={{ color: "#C9A84C" }}>
            📅 SEMANA A SEMANA
          </h2>
          <div className="space-y-4">
            {[
              { label: "Primera semana", texto: h.semanas.semana1 },
              { label: "Segunda semana", texto: h.semanas.semana2 },
              { label: "Tercera semana", texto: h.semanas.semana3 },
              { label: "Cuarta semana",  texto: h.semanas.semana4 },
            ].map((s) => (
              <div key={s.label} className="pl-4" style={{ borderLeft: "2px solid rgba(201,168,76,0.3)" }}>
                <p className="text-xs font-semibold mb-1 tracking-wider" style={{ color: "#C9A84C" }}>
                  {s.label.toUpperCase()}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(245,240,255,0.85)" }}>
                  {s.texto}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Energía */}
        <Section emoji="⚡" titulo="Tu Energía este Mes" contenido={h.energia} />

        {/* 6. Afirmación */}
        <div className="card-cosmic p-6 mb-6 text-center" style={{ borderColor: "rgba(201,168,76,0.5)" }}>
          <p className="text-xs font-semibold tracking-widest mb-3" style={{ color: "#C9A84C" }}>
            ✨ AFIRMACIÓN DEL MES
          </p>
          <p className="text-xl font-semibold italic leading-relaxed" style={{ color: "#F5F0FF" }}>
            &ldquo;{h.afirmacion}&rdquo;
          </p>
        </div>

        {/* 7. Cristal */}
        <Section emoji="💎" titulo="Cristal Recomendado" contenido={h.cristal} />

        {/* 8. Tarot */}
        <Section emoji="🃏" titulo="Carta del Tarot" contenido={h.tarot} acento />

        {/* 9. Consejo */}
        <div className="card-cosmic p-6 mb-6" style={{ borderColor: "rgba(201,168,76,0.4)" }}>
          <p className="text-xs font-semibold tracking-widest mb-3" style={{ color: "#C9A84C" }}>
            🔮 CONSEJO DEL UNIVERSO
          </p>
          <p className="text-base leading-relaxed italic" style={{ color: "#F5F0FF" }}>
            &ldquo;{h.consejo}&rdquo;
          </p>
        </div>

        {/* 10. Números y colores */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="card-cosmic p-5 text-center">
            <p className="text-xs tracking-widest mb-2" style={{ color: "#C9A84C" }}>NÚMERO DE LA SUERTE</p>
            <p className="text-5xl font-bold" style={{ color: "#F5F0FF" }}>{h.numeroSuerte}</p>
          </div>
          <div className="card-cosmic p-5 text-center">
            <p className="text-xs tracking-widest mb-2" style={{ color: "#C9A84C" }}>COLOR DE LA SUERTE</p>
            <p className="text-xl font-semibold mt-2" style={{ color: "#F5F0FF" }}>{h.colorSuerte}</p>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="card-cosmic text-center py-8 px-6">
          <p className="text-lg font-semibold mb-2" style={{ color: "#F5F0FF" }}>
            ¿Te ha resonado esta lectura?
          </p>
          <p className="text-sm mb-5" style={{ color: "rgba(245,240,255,0.5)" }}>
            Compártela o descárgala para releerla cuando lo necesites
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href={`/imprimir?token=${token}`}
              target="_blank"
              className="btn-gold px-6 py-3 text-sm"
            >
              ↓ Descargar PDF
            </Link>
            <Link
              href="/"
              className="px-6 py-3 rounded-full text-sm font-medium transition-all"
              style={{ border: "1px solid rgba(201,168,76,0.4)", color: "#C9A84C" }}
            >
              Lectura para otro signo →
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}

function Section({
  emoji, titulo, contenido, destacado, acento,
}: {
  emoji: string;
  titulo: string;
  contenido: string;
  destacado?: boolean;
  acento?: boolean;
}) {
  const style = destacado
    ? { borderColor: "rgba(201,168,76,0.5)", background: "rgba(201,168,76,0.04)" }
    : acento
    ? { borderColor: "rgba(201,168,76,0.25)", background: "rgba(255,255,255,0.02)" }
    : {};

  return (
    <div className="card-cosmic p-6 mb-6" style={style}>
      <h2 className="text-sm font-semibold tracking-widest mb-3 flex items-center gap-2" style={{ color: "#C9A84C" }}>
        <span>{emoji}</span> {titulo.toUpperCase()}
      </h2>
      <p className="text-base leading-relaxed" style={{ color: "rgba(245,240,255,0.9)" }}>
        {contenido}
      </p>
    </div>
  );
}
