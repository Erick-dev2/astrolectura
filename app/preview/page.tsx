"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { getMesActual, getAnoActual } from "@/lib/selector";
import { fbEvent } from "@/lib/pixel";
import { getPrecioActualMXN, PRECIO_REGULAR_MXN } from "@/lib/pricing";
import { Countdown } from "./Countdown";
import { CheckoutForm } from "./CheckoutForm";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

function getCookie(name: string): string | undefined {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

const STRIPE_APPEARANCE = {
  theme: "night" as const,
  variables: {
    colorPrimary: "#C9A84C",
    colorBackground: "#1a0a2e",
    colorText: "#F5F0FF",
    colorDanger: "#f87171",
    fontFamily: "inherit",
    borderRadius: "12px",
    spacingUnit: "4px",
  },
  rules: {
    ".Input": { border: "1px solid rgba(201,168,76,0.3)", padding: "12px 14px" },
    ".Input:focus": { border: "1px solid #C9A84C", boxShadow: "none" },
    ".Label": { color: "rgba(245,240,255,0.6)", fontSize: "12px", marginBottom: "6px" },
    ".Tab": { border: "1px solid rgba(201,168,76,0.2)", backgroundColor: "rgba(255,255,255,0.03)" },
    ".Tab--selected": { border: "1px solid #C9A84C", backgroundColor: "rgba(201,168,76,0.08)" },
  },
};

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
  const [sessionId, setSessionId] = useState("");
  const [data, setData] = useState<PreviewData | null>(null);
  const [cargandoDatos, setCargandoDatos] = useState(true);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [cargandoPago, setCargandoPago] = useState(false);
  const [errorPago, setErrorPago] = useState("");
  const [precioMXN, setPrecioMXN] = useState(getPrecioActualMXN());

  const mes = getMesActual();
  const ano = getAnoActual();

  useEffect(() => {
    const n = sessionStorage.getItem("astro_nombre");
    const sid = sessionStorage.getItem("astro_session");
    if (!n || !sid) { router.push("/inicio"); return; }
    setNombre(n);
    setSessionId(sid);

    fetch(`/api/preview-data?sessionId=${sid}`)
      .then((r) => r.json())
      .then((d) => { setData(d); setCargandoDatos(false); })
      .catch(() => setCargandoDatos(false));
  }, [router]);

  async function handleIniciarPago() {
    if (!sessionId) return;
    setCargandoPago(true);
    setErrorPago("");
    fbEvent("InitiateCheckout", { value: precioMXN, currency: "MXN", num_items: 1 });

    const fbp = getCookie("_fbp");
    const fbc = getCookie("_fbc");

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, fbp, fbc }),
    });
    const d = await res.json();

    if (d.redirect) {
      window.location.href = d.redirect;
      return;
    }
    if (d.clientSecret) {
      setClientSecret(d.clientSecret);
      if (d.precioMXN) setPrecioMXN(d.precioMXN);
      setCargandoPago(false);
      setTimeout(() => {
        document.getElementById("checkout-section")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      setErrorPago(d.error ?? "Error al iniciar el pago. Inténtalo de nuevo.");
      setCargandoPago(false);
    }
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

        {/* Bloque con fade */}
        <div className="card-cosmic overflow-hidden mb-5" style={{ position: "relative" }}>
          <div className="px-6 pt-6 pb-2">
            <p className="text-xs font-semibold tracking-widest mb-3" style={{ color: "#C9A84C" }}>✦ VISIÓN GENERAL</p>
            <p className="text-base leading-relaxed" style={{ color: "#F5F0FF", opacity: 0.92 }}>
              {data?.primerasFrases ?? "El universo ha preparado una lectura única basada en tu fecha de nacimiento exacta y en las energías que rodean a tu signo este mes..."}
            </p>
          </div>

          <div style={{ height: "2rem" }} />

          <div className="px-6 space-y-3 select-none pointer-events-none" style={{ filter: "blur(6px)", opacity: 0.7 }}>
            {data && (
              <p className="text-xs font-semibold tracking-widest mb-2" style={{ color: "#C9A84C" }}>
                ✦ {data.areaTitulo.toUpperCase()}
              </p>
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

          {/* Fade */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: "220px",
            background: "linear-gradient(to bottom, transparent 0%, rgba(13,27,42,0.7) 30%, rgba(13,27,42,0.97) 70%, #0D1B2A 100%)",
            pointerEvents: "none",
          }} />

          {/* CTA encima del fade */}
          {!clientSecret && (
            <div className="relative px-5 pb-7 pt-0 text-center" style={{ zIndex: 10 }}>
              {precioMXN < PRECIO_REGULAR_MXN && <Countdown />}
              <button
                onClick={handleIniciarPago}
                disabled={cargandoPago}
                style={{
                  width: "100%",
                  padding: "16px 20px",
                  borderRadius: "16px",
                  border: "1px solid rgba(201,168,76,0.6)",
                  background: "linear-gradient(135deg, rgba(201,168,76,0.15) 0%, rgba(201,168,76,0.08) 100%)",
                  backdropFilter: "blur(8px)",
                  cursor: cargandoPago ? "not-allowed" : "pointer",
                  opacity: cargandoPago ? 0.6 : 1,
                  transition: "all 0.2s",
                }}
              >
                <p style={{ color: "#C9A84C", fontSize: "11px", fontWeight: 600, letterSpacing: "3px", marginBottom: "6px" }}>
                  🔮 LECTURA COMPLETA
                </p>
                <p style={{ color: "#F5F0FF", fontSize: "17px", fontWeight: 700, marginBottom: "4px" }}>
                  {cargandoPago ? "Preparando pago..." : "Quiero saber mi lectura completa"}
                </p>
                {precioMXN < PRECIO_REGULAR_MXN ? (
                  <p style={{ fontSize: "15px", fontWeight: 600 }}>
                    <span style={{ color: "#C9A84C" }}>por solo ${precioMXN} MXN</span>{" "}
                    <span style={{ color: "rgba(245,240,255,0.4)", textDecoration: "line-through", fontWeight: 400 }}>
                      ${PRECIO_REGULAR_MXN} MXN
                    </span>
                  </p>
                ) : (
                  <p style={{ color: "#C9A84C", fontSize: "15px", fontWeight: 600 }}>
                    por ${precioMXN} pesos mexicanos
                  </p>
                )}
              </button>
              {errorPago && <p className="mt-2 text-xs" style={{ color: "#f87171" }}>{errorPago}</p>}
              <p className="mt-3 text-xs" style={{ color: "rgba(245,240,255,0.3)" }}>
                Al continuar aceptas los{" "}
                <a href="/terminos" target="_blank" style={{ color: "#C9A84C", textDecoration: "underline" }}>
                  términos y condiciones
                </a>
                .
              </p>
            </div>
          )}
        </div>

        {/* Formulario de pago inline */}
        {clientSecret && (
          <div
            id="checkout-section"
            className="card-cosmic p-6 mb-5"
            style={{ border: "1px solid rgba(201,168,76,0.4)" }}
          >
            <p className="text-sm font-semibold mb-4 text-center" style={{ color: "#C9A84C" }}>
              🔮 Introduce tus datos de pago
            </p>
            <Elements
              stripe={stripePromise}
              options={{ clientSecret, appearance: STRIPE_APPEARANCE, locale: "es-419" }}
            >
              <CheckoutForm sessionId={sessionId} precioMXN={precioMXN} />
            </Elements>
          </div>
        )}

        {/* Garantías */}
        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            { icon: "🔒", texto: "Pago seguro" },
            { icon: "⚡", texto: "Acceso inmediato" },
            { icon: "✨", texto: `$${precioMXN} MXN` },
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
