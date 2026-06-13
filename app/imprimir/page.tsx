import { notFound, redirect } from "next/navigation";
import sql from "@/lib/db";
import { generarHoroscopo, getMesActual, getAnoActual } from "@/lib/selector";
import { SIGNOS_INFO } from "@/lib/zodiac";
import type { Signo } from "@/lib/zodiac";
import PrintButton from "./PrintButton";

interface Props {
  searchParams: Promise<{ token?: string }>;
}

export default async function ImprimirPage({ searchParams }: Props) {
  const { token } = await searchParams;
  if (!token) redirect("/");

  const [sesion] = await sql`
    SELECT id, nombre, signo, respuestas, pago_completado FROM sesiones WHERE id = ${token}
  `;
  if (!sesion) notFound();
  if (!sesion.pago_completado) redirect("/preview");

  const h = generarHoroscopo(sesion.id, sesion.signo as Signo, sesion.respuestas as Record<string, string>);
  const info = SIGNOS_INFO[sesion.signo as Signo];
  const mes = getMesActual();
  const ano = getAnoActual();
  const mesCapital = mes.charAt(0).toUpperCase() + mes.slice(1);

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: #ffffff !important; color: #1a1a2e !important; min-height: 100vh; }
        .print-wrap { background: #ffffff; color: #1a1a2e; min-height: 100vh; font-family: Georgia, serif; }
        .page { max-width: 720px; margin: 0 auto; padding: 40px 32px; background: #ffffff; }
        .header { text-align: center; padding-bottom: 28px; border-bottom: 2px solid #C9A84C; margin-bottom: 28px; }
        .brand { font-size: 13px; letter-spacing: 6px; color: #9a6f1a; font-family: sans-serif; }
        .emoji { font-size: 56px; margin: 12px 0 8px; }
        .nombre { font-size: 26px; font-weight: bold; color: #1a1a2e; }
        .subtitulo { font-size: 14px; color: #9a6f1a; font-family: sans-serif; margin-top: 4px; }
        .seccion { margin-bottom: 24px; page-break-inside: avoid; }
        .seccion-titulo { font-size: 11px; font-family: sans-serif; font-weight: 700; letter-spacing: 3px; color: #9a6f1a; margin-bottom: 8px; text-transform: uppercase; }
        .seccion-texto { font-size: 14px; line-height: 1.8; color: #2a2a3e; }
        .semanas { margin-bottom: 24px; page-break-inside: avoid; }
        .semana-item { margin-bottom: 14px; padding-left: 14px; border-left: 3px solid #C9A84C; }
        .semana-label { font-size: 11px; font-family: sans-serif; font-weight: 700; letter-spacing: 2px; color: #9a6f1a; margin-bottom: 4px; text-transform: uppercase; }
        .semana-texto { font-size: 13px; line-height: 1.7; color: #2a2a3e; }
        .afirmacion { text-align: center; padding: 20px 24px; border: 1px solid #C9A84C; border-radius: 8px; margin-bottom: 24px; background: #fffdf5; page-break-inside: avoid; }
        .afirmacion-label { font-size: 11px; font-family: sans-serif; letter-spacing: 3px; color: #9a6f1a; margin-bottom: 8px; }
        .afirmacion-texto { font-size: 16px; font-style: italic; color: #1a1a2e; line-height: 1.6; }
        .consejo { padding: 16px 20px; border-left: 4px solid #C9A84C; background: #fffdf5; margin-bottom: 24px; page-break-inside: avoid; }
        .numeros { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }
        .numero-card { border: 1px solid #C9A84C; border-radius: 8px; padding: 16px; text-align: center; background: #fff; }
        .numero-label { font-size: 11px; font-family: sans-serif; letter-spacing: 2px; color: #9a6f1a; margin-bottom: 6px; }
        .numero-valor { font-size: 32px; font-weight: bold; color: #1a1a2e; }
        .color-valor { font-size: 18px; font-weight: bold; color: #1a1a2e; margin-top: 4px; }
        .footer { text-align: center; font-size: 11px; color: #777; font-family: sans-serif; padding-top: 20px; border-top: 1px solid #ddd; margin-top: 28px; letter-spacing: 1px; }
        .print-bar { position: fixed; top: 0; left: 0; right: 0; background: #1a0a2e; color: #C9A84C; padding: 10px 20px; display: flex; align-items: center; justify-content: space-between; gap: 12px; font-family: sans-serif; font-size: 14px; z-index: 100; }
        @media print {
          .print-bar { display: none !important; }
          html, body { background: #fff !important; }
          .print-wrap { padding-top: 0 !important; }
          .page { padding: 20px; }
        }
      `}</style>

      <div className="print-wrap">
      {/* Barra superior solo en pantalla */}
      <div className="print-bar">
        <span>✦ ASTROLECTURA — Vista de impresión</span>
        <PrintButton />
      </div>

      <div style={{ paddingTop: "50px" }}>
        <div className="page">
          {/* Cabecera */}
          <div className="header">
            <div className="brand">✦ ASTROLECTURA ✦</div>
            <div className="emoji">{info.emoji}</div>
            <div className="nombre">{sesion.nombre} — {info.nombre}</div>
            <div className="subtitulo">{info.elemento} · {info.fechas} · {mesCapital} {ano}</div>
          </div>

          {/* Visión General */}
          <div className="seccion">
            <div className="seccion-titulo">🌌 Visión General del Mes</div>
            <div className="seccion-texto">{h.general}</div>
          </div>

          {/* Planeta */}
          <div className="seccion">
            <div className="seccion-titulo">🪐 Planeta del Mes</div>
            <div className="seccion-texto">{h.planeta}</div>
          </div>

          {/* Área Principal */}
          <div className="seccion">
            <div className="seccion-titulo">⭐ {h.areaPrincipal.titulo}</div>
            <div className="seccion-texto">{h.areaPrincipal.texto}</div>
          </div>

          {/* Semanas */}
          <div className="semanas">
            <div className="seccion-titulo">📅 Semana a Semana</div>
            {[
              { label: "Primera semana",  texto: h.semanas.semana1 },
              { label: "Segunda semana",  texto: h.semanas.semana2 },
              { label: "Tercera semana",  texto: h.semanas.semana3 },
              { label: "Cuarta semana",   texto: h.semanas.semana4 },
            ].map((s) => (
              <div key={s.label} className="semana-item">
                <div className="semana-label">{s.label}</div>
                <div className="semana-texto">{s.texto}</div>
              </div>
            ))}
          </div>

          {/* Energía */}
          <div className="seccion">
            <div className="seccion-titulo">⚡ Tu Energía este Mes</div>
            <div className="seccion-texto">{h.energia}</div>
          </div>

          {/* Afirmación */}
          <div className="afirmacion">
            <div className="afirmacion-label">✨ AFIRMACIÓN DEL MES</div>
            <div className="afirmacion-texto">&ldquo;{h.afirmacion}&rdquo;</div>
          </div>

          {/* Cristal */}
          <div className="seccion">
            <div className="seccion-titulo">💎 Cristal Recomendado</div>
            <div className="seccion-texto">{h.cristal}</div>
          </div>

          {/* Tarot */}
          <div className="seccion">
            <div className="seccion-titulo">🃏 Carta del Tarot</div>
            <div className="seccion-texto">{h.tarot}</div>
          </div>

          {/* Consejo */}
          <div className="consejo">
            <div className="seccion-titulo">🔮 Consejo del Universo</div>
            <div className="seccion-texto" style={{ fontStyle: "italic" }}>&ldquo;{h.consejo}&rdquo;</div>
          </div>

          {/* Números */}
          <div className="numeros">
            <div className="numero-card">
              <div className="numero-label">Número de la Suerte</div>
              <div className="numero-valor">{h.numeroSuerte}</div>
            </div>
            <div className="numero-card">
              <div className="numero-label">Color de la Suerte</div>
              <div className="color-valor">{h.colorSuerte}</div>
            </div>
          </div>

          {/* Footer */}
          <div className="footer">
            ASTROLECTURA · Lectura personalizada para {sesion.nombre} · {mesCapital} {ano}
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
