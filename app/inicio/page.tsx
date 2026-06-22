"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { calcularSigno, SIGNOS_INFO } from "@/lib/zodiac";
import { getPrecioActualMXN } from "@/lib/pricing";

const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

const anoActual = new Date().getFullYear();
const ANOS = Array.from({ length: anoActual - 1919 }, (_, i) => anoActual - i);

const inputBase: React.CSSProperties = {
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(201,168,76,0.35)",
  color: "#F5F0FF",
  borderRadius: "14px",
  outline: "none",
  width: "100%",
  fontSize: "16px",
};

const selectStyle: React.CSSProperties = {
  ...inputBase,
  padding: "11px 32px 11px 14px",
  appearance: "none",
  WebkitAppearance: "none",
  cursor: "pointer",
};

const STARS = [
  { x: "8%",  y: "12%", size: "1px",   op: 0.6 },
  { x: "20%", y: "28%", size: "1.5px", op: 0.4 },
  { x: "35%", y: "8%",  size: "1px",   op: 0.7 },
  { x: "55%", y: "18%", size: "2px",   op: 0.5 },
  { x: "70%", y: "35%", size: "1px",   op: 0.6 },
  { x: "82%", y: "10%", size: "1.5px", op: 0.4 },
  { x: "90%", y: "55%", size: "1px",   op: 0.5 },
  { x: "15%", y: "65%", size: "1.5px", op: 0.3 },
  { x: "45%", y: "75%", size: "1px",   op: 0.6 },
  { x: "65%", y: "80%", size: "2px",   op: 0.4 },
  { x: "78%", y: "70%", size: "1px",   op: 0.5 },
  { x: "30%", y: "90%", size: "1.5px", op: 0.3 },
  { x: "5%",  y: "45%", size: "1px",   op: 0.4 },
  { x: "95%", y: "30%", size: "1.5px", op: 0.5 },
  { x: "50%", y: "50%", size: "1px",   op: 0.3 },
];

export default function InicioPage() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [dia, setDia] = useState("");
  const [mes, setMes] = useState("");
  const [ano, setAno] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [signoTransicion, setSignoTransicion] = useState<string | null>(null);

  const diasEnMes = useMemo(() => {
    if (!mes || !ano) return 31;
    return new Date(Number(ano), Number(mes), 0).getDate();
  }, [mes, ano]);

  const diasValidos = Array.from({ length: diasEnMes }, (_, i) => i + 1);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!nombre.trim() || !dia || !mes || !ano) return;

    const fechaNacimiento = `${ano}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`;
    const nacimiento = new Date(fechaNacimiento);
    const edad = new Date().getFullYear() - nacimiento.getFullYear();

    if (edad < 16 || edad > 100 || nacimiento > new Date()) {
      setError("Introduce una fecha de nacimiento válida.");
      return;
    }

    const signo = calcularSigno(fechaNacimiento);
    setSignoTransicion(SIGNOS_INFO[signo].emoji);
    setCargando(true);

    const [res] = await Promise.all([
      fetch("/api/sesion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: nombre.trim(), fechaNacimiento }),
      }),
      new Promise<void>((resolve) => setTimeout(resolve, 3200)),
    ]);

    const data = await res.json();

    if (data.sessionId) {
      sessionStorage.setItem("astro_nombre", nombre.trim());
      sessionStorage.setItem("astro_fecha", fechaNacimiento);
      sessionStorage.setItem("astro_session", data.sessionId);
      sessionStorage.setItem("astro_signo", data.signo ?? "");
      router.push("/preview");
    } else {
      setError("Error al preparar tu lectura. Inténtalo de nuevo.");
      setCargando(false);
      setSignoTransicion(null);
    }
  }

  const listo = nombre.trim() && dia && mes && ano;

  // Pantalla de transición
  if (cargando) {
    return (
      <main style={{
        position: "fixed", inset: 0, zIndex: 50,
        background: "radial-gradient(ellipse at 50% 30%, #2a1060 0%, #0D1B2A 65%, #060e18 100%)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        textAlign: "center", padding: "0 24px",
      }}>
        {/* Estrellas de fondo */}
        {STARS.map((s, i) => (
          <div key={i} aria-hidden style={{
            position: "fixed",
            left: s.x, top: s.y,
            width: s.size, height: s.size,
            borderRadius: "50%",
            background: "#fff",
            opacity: s.op,
            animation: `twinkle ${2 + (i % 3)}s ease-in-out infinite`,
            animationDelay: `${i * 0.3}s`,
          }} />
        ))}

        {/* Símbolo zodiacal */}
        <div className="anim-fade">
          <div className="float-anim" style={{ fontSize: "90px", lineHeight: 1, marginBottom: "28px" }}>
            {signoTransicion ?? "✨"}
          </div>
        </div>

        {/* Marca */}
        <p className="anim-1" style={{
          color: "#C9A84C", letterSpacing: "6px", fontSize: "11px",
          fontWeight: 600, marginBottom: "36px",
        }}>
          ✦ ASTROLECTURA ✦
        </p>

        {/* Mensaje */}
        <p className="anim-2" style={{
          color: "rgba(245,240,255,0.55)", fontSize: "17px",
          fontWeight: 400, marginBottom: "10px", lineHeight: 1.4,
        }}>
          Según el día de hoy,
        </p>
        <p className="anim-3" style={{
          color: "#F5F0FF", fontSize: "26px",
          fontWeight: 700, lineHeight: 1.3, marginBottom: "32px",
        }}>
          los astros te dicen<br />lo siguiente
        </p>

        {/* Línea dorada */}
        <div className="anim-line" style={{
          height: "2px",
          background: "linear-gradient(90deg, transparent, #C9A84C, transparent)",
          borderRadius: "1px",
        }} />

        {/* Puntos animados */}
        <p className="anim-4" style={{
          color: "rgba(201,168,76,0.5)", fontSize: "13px",
          letterSpacing: "3px", marginTop: "32px",
        }}>
          Preparando tu lectura...
        </p>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen flex flex-col"
      style={{
        background: "radial-gradient(ellipse at 50% 0%, #2a1060 0%, #0D1B2A 55%, #060e18 100%)",
      }}
    >
      <div aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `
          radial-gradient(1px 1px at 15% 20%, rgba(255,255,255,0.5) 0%, transparent 100%),
          radial-gradient(1px 1px at 75% 12%, rgba(255,255,255,0.4) 0%, transparent 100%),
          radial-gradient(1px 1px at 40% 60%, rgba(201,168,76,0.5) 0%, transparent 100%),
          radial-gradient(1px 1px at 88% 45%, rgba(255,255,255,0.3) 0%, transparent 100%),
          radial-gradient(1px 1px at 25% 80%, rgba(255,255,255,0.4) 0%, transparent 100%),
          radial-gradient(1.5px 1.5px at 60% 25%, rgba(201,168,76,0.6) 0%, transparent 100%)
        `,
      }} />

      <div className="relative z-10 flex flex-col flex-1 items-center justify-center px-5 py-10">

        <div className="text-center mb-7">
          <span className="text-base tracking-widest" style={{ color: "#C9A84C", letterSpacing: "6px" }}>
            ✦ ASTROLECTURA ✦
          </span>
          <h1 className="mt-3 text-3xl font-bold leading-tight" style={{ color: "#F5F0FF" }}>
            Cuéntame sobre ti
          </h1>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: "rgba(245,240,255,0.55)" }}>
            El universo necesita tu fecha exacta<br />para preparar tu lectura
          </p>
        </div>

        <div className="w-full" style={{
          maxWidth: "420px",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(201,168,76,0.25)",
          borderRadius: "20px",
          padding: "24px 20px",
          backdropFilter: "blur(12px)",
        }}>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>

            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#C9A84C", marginBottom: "8px", letterSpacing: "0.5px" }}>
                ¿Cómo te llamas?
              </label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Tu nombre"
                autoComplete="given-name"
                required
                style={{ ...inputBase, padding: "12px 14px" }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#C9A84C", marginBottom: "8px", letterSpacing: "0.5px" }}>
                Fecha de nacimiento
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1.1fr", gap: "8px" }}>

                <div style={{ position: "relative" }}>
                  <select value={dia} onChange={(e) => { setDia(e.target.value); setError(""); }} required style={selectStyle}>
                    <option value="" style={{ background: "#1a0a2e" }}>Día</option>
                    {diasValidos.map((d) => (
                      <option key={d} value={String(d)} style={{ background: "#1a0a2e" }}>{d}</option>
                    ))}
                  </select>
                  <span style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", color: "#C9A84C", fontSize: "10px", pointerEvents: "none" }}>▾</span>
                </div>

                <div style={{ position: "relative" }}>
                  <select
                    value={mes}
                    onChange={(e) => {
                      const newMes = e.target.value;
                      setMes(newMes);
                      if (dia) {
                        const maxDia = new Date(Number(ano) || 2000, Number(newMes), 0).getDate();
                        if (Number(dia) > maxDia) setDia("");
                      }
                      setError("");
                    }}
                    required style={selectStyle}
                  >
                    <option value="" style={{ background: "#1a0a2e" }}>Mes</option>
                    {MESES.map((m, i) => (
                      <option key={m} value={String(i + 1)} style={{ background: "#1a0a2e" }}>{m}</option>
                    ))}
                  </select>
                  <span style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", color: "#C9A84C", fontSize: "10px", pointerEvents: "none" }}>▾</span>
                </div>

                <div style={{ position: "relative" }}>
                  <select
                    value={ano}
                    onChange={(e) => {
                      const newAno = e.target.value;
                      setAno(newAno);
                      if (dia && mes) {
                        const maxDia = new Date(Number(newAno), Number(mes), 0).getDate();
                        if (Number(dia) > maxDia) setDia("");
                      }
                      setError("");
                    }}
                    required style={selectStyle}
                  >
                    <option value="" style={{ background: "#1a0a2e" }}>Año</option>
                    {ANOS.map((a) => (
                      <option key={a} value={String(a)} style={{ background: "#1a0a2e" }}>{a}</option>
                    ))}
                  </select>
                  <span style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", color: "#C9A84C", fontSize: "10px", pointerEvents: "none" }}>▾</span>
                </div>

              </div>
            </div>

            {error && (
              <p style={{ fontSize: "13px", color: "#f87171", margin: 0 }}>{error}</p>
            )}

            <button
              type="submit"
              disabled={!listo}
              style={{
                background: listo ? "linear-gradient(135deg, #C9A84C 0%, #e8c96a 100%)" : "rgba(201,168,76,0.3)",
                color: listo ? "#0D1B2A" : "rgba(245,240,255,0.4)",
                fontWeight: 700, fontSize: "16px", padding: "14px",
                borderRadius: "9999px", border: "none", width: "100%",
                cursor: listo ? "pointer" : "not-allowed", transition: "all 0.2s",
              }}
            >
              Ver mi horóscopo →
            </button>

          </form>
        </div>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap", justifyContent: "center" }}>
          {["🔒 Datos privados", "⚡ Acceso inmediato", `✨ $${getPrecioActualMXN()} MXN`].map((item) => (
            <span key={item} style={{ fontSize: "12px", color: "rgba(245,240,255,0.35)" }}>{item}</span>
          ))}
        </div>

      </div>
    </main>
  );
}
