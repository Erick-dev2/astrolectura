"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getMesActual, getAnoActual } from "@/lib/selector";
import { fbEvent } from "@/lib/pixel";

interface PreviewData {
  signo: string;
  info: { nombre: string; emoji: string; elemento: string; fechas: string };
  primerasFrases: string;
  areaTitulo: string;
}

const TEXTO_BORROSO = [
  "Las energías planetarias se alinean de una forma que raramente ocurre más de una vez al año para tu signo. Hay una puerta abierta que solo tú puedes cruzar, y el universo lleva semanas preparando el terreno.",
  "En el terreno del amor, los astros revelan una confluencia de Venus y tu signo ascendente que traerá momentos de claridad emocional profunda. Sabrás exactamente qué necesitas y de quién.",
  "Tu número de la suerte y el color que te protege este mes han sido calculados específicamente para tu fecha de nacimiento. Hay detalles en tu carta astral que marcarán la diferencia.",
];

export default function PreviewPage() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [data, setData] = useState<PreviewData | null>(null);
  const [cargando, setCargando] = useState(false);
  const [cargandoDatos, setCargandoDatos] = useState(true);

  const mes = getMesActual();
  const ano = getAnoActual();

  useEffect(() => {
    const n = sessionStorage.getItem("astro_nombre");
    const sessionId = sessionStorage.getItem("astro_session");
    if (!n || !sessionId) { router.push("/inicio"); return; }
    setNombre(n);

    fetch(`/api/preview-data?sessionId=${sessionId}`)
      .then((r) => r.json())
      .then((d) => { setData(d); setCargandoDatos(false); })
      .catch(() => setCargandoDatos(false));
  }, [router]);

  async function handlePago() {
    const sessionId = sessionStorage.getItem("astro_session");
    if (!sessionId) return;
    setCargando(true);
    fbEvent("InitiateCheckout", { value: 20, currency: "MXN", num_items: 1 });
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    });
    const d = await res.json();
    if (d.url) window.location.href = d.url;
    else { setCargando(false); alert("Error al iniciar el pago. Inténtalo de nuevo."); }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">

        {/* Cabecera */}
        <div className="text-center mb-6">
          <span className="text-xl tracking-widest" style={{ color: "#C9A84C" }}>✦ ASTROLECTURA ✦</span>
          {cargandoDatos ? (
            <p className="mt-3 text-sm" style={{ color: "rgba(245,240,255,0.4)" }}>Preparando tu lectura...</p>
          ) : data ? (
            <>
              <div className="mt-3 text-5xl">{data.info.emoji}</div>
              <h1 className="mt-2 text-2xl font-bold" style={{ color: "#F5F0FF" }}>
                {nombre}, tu horóscopo de {data.info.nombre} está listo
              </h1>
              <p className="mt-1 text-sm" style={{ color: "#C9A84C" }}>
                {data.info.elemento} · {mes} {ano}
              </p>
            </>
          ) : (
            <h1 className="mt-3 text-2xl font-bold" style={{ color: "#F5F0FF" }}>
              Tu horóscopo está listo, {nombre}
            </h1>
          )}
        </div>

        {/* Bloque de texto con fade */}
        <div className="card-cosmic overflow-hidden mb-5" style={{ position: "relative" }}>

          {/* Texto visible — primeras frases reales */}
          <div className="px-6 pt-6 pb-2">
            <p className="text-xs font-semibold tracking-widest mb-3" style={{ color: "#C9A84C" }}>
              ✦ VISIÓN GENERAL
            </p>
            <p className="text-base leading-relaxed" style={{ color: "#F5F0FF", opacity: 0.92 }}>
              {data?.primerasFrases ?? "El universo ha preparado una lectura única basada en tu fecha de nacimiento exacta y en las energías que rodean a tu signo este mes..."}
            </p>
          </div>

          {/* Separador con gradiente hacia el blur */}
          <div style={{
            height: "2rem",
            background: "linear-gradient(to bottom, transparent, rgba(13,27,42,0))",
          }} />

          {/* Texto borroso — más contenido tapado */}
          <div
            className="px-6 space-y-3 select-none pointer-events-none"
            style={{ filter: "blur(6px)", opacity: 0.7 }}
          >
            {data && (
              <div className="mb-3">
                <p className="text-xs font-semibold tracking-widest mb-2" style={{ color: "#C9A84C" }}>
                  ✦ {data.areaTitulo.toUpperCase()}
                </p>
              </div>
            )}
            {TEXTO_BORROSO.map((t, i) => (
              <p key={i} className="text-sm leading-relaxed" style={{ color: "#F5F0FF" }}>{t}</p>
            ))}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="card-cosmic p-3 text-center">
                <p className="text-xs mb-1" style={{ color: "#C9A84C" }}>NÚMERO SUERTE</p>
                <p className="text-2xl font-bold" style={{ color: "#F5F0FF" }}>██</p>
              </div>
              <div className="card-cosmic p-3 text-center">
                <p className="text-xs mb-1" style={{ color: "#C9A84C" }}>COLOR SUERTE</p>
                <p className="text-sm font-semibold" style={{ color: "#F5F0FF" }}>████████</p>
              </div>
            </div>
          </div>

          {/* Gradiente de fade sobre el blur */}
          <div style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "220px",
            background: "linear-gradient(to bottom, transparent 0%, rgba(13,27,42,0.7) 30%, rgba(13,27,42,0.97) 70%, #0D1B2A 100%)",
            pointerEvents: "none",
          }} />

          {/* CTA encima del fade */}
          <div className="relative px-6 pb-6 pt-2 text-center" style={{ zIndex: 10 }}>
            <div className="text-3xl mb-2">🔮</div>
            <p className="font-semibold text-base mb-1" style={{ color: "#F5F0FF" }}>
              Desbloquea tu lectura completa
            </p>
            <p className="text-xs mb-4" style={{ color: "rgba(245,240,255,0.5)" }}>
              Amor · Trabajo · Dinero · Salud · Consejo del universo
            </p>
            <button
              onClick={handlePago}
              disabled={cargando}
              className="btn-gold w-full py-3 text-base disabled:opacity-50"
            >
              {cargando ? "Redirigiendo al pago..." : "Revelar mi lectura completa — $20 MXN"}
            </button>
            <p className="mt-2 text-xs" style={{ color: "rgba(245,240,255,0.3)" }}>
              Pago seguro con Stripe · Al continuar aceptas los{" "}
              <a href="/terminos" target="_blank" style={{ color: "#C9A84C", textDecoration: "underline" }}>
                términos y condiciones
              </a>
              , incluyendo la suscripción mensual de $199 MXN/mes.
            </p>
          </div>

        </div>

        {/* Garantías */}
        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            { icon: "🔒", texto: "Pago seguro" },
            { icon: "⚡", texto: "Acceso inmediato" },
            { icon: "✨", texto: "$20 MXN" },
          ].map((g) => (
            <div key={g.texto} className="card-cosmic py-3 px-2">
              <div className="text-xl mb-1">{g.icon}</div>
              <p className="text-xs" style={{ color: "rgba(245,240,255,0.6)" }}>{g.texto}</p>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
