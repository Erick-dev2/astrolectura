"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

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
  fontSize: "16px", // 16px evita el zoom automático en iOS
};

const selectStyle: React.CSSProperties = {
  ...inputBase,
  padding: "11px 32px 11px 14px",
  appearance: "none",
  WebkitAppearance: "none",
  cursor: "pointer",
};

export default function InicioPage() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [dia, setDia] = useState("");
  const [mes, setMes] = useState("");
  const [ano, setAno] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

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

    setCargando(true);

    const res = await fetch("/api/sesion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre: nombre.trim(), fechaNacimiento }),
    });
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
    }
  }

  const listo = nombre.trim() && dia && mes && ano;

  return (
    <main
      className="min-h-screen flex flex-col"
      style={{
        background: "radial-gradient(ellipse at 50% 0%, #2a1060 0%, #0D1B2A 55%, #060e18 100%)",
      }}
    >
      {/* Estrellitas decorativas */}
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

        {/* Cabecera */}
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

        {/* Card */}
        <div
          className="w-full"
          style={{
            maxWidth: "420px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(201,168,76,0.25)",
            borderRadius: "20px",
            padding: "24px 20px",
            backdropFilter: "blur(12px)",
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>

            {/* Nombre */}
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

            {/* Fecha */}
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#C9A84C", marginBottom: "8px", letterSpacing: "0.5px" }}>
                Fecha de nacimiento
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1.1fr", gap: "8px" }}>

                {/* Día */}
                <div style={{ position: "relative" }}>
                  <select value={dia} onChange={(e) => { setDia(e.target.value); setError(""); }} required style={selectStyle}>
                    <option value="" style={{ background: "#1a0a2e" }}>Día</option>
                    {diasValidos.map((d) => (
                      <option key={d} value={String(d)} style={{ background: "#1a0a2e" }}>{d}</option>
                    ))}
                  </select>
                  <span style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", color: "#C9A84C", fontSize: "10px", pointerEvents: "none" }}>▾</span>
                </div>

                {/* Mes */}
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
                    required
                    style={selectStyle}
                  >
                    <option value="" style={{ background: "#1a0a2e" }}>Mes</option>
                    {MESES.map((m, i) => (
                      <option key={m} value={String(i + 1)} style={{ background: "#1a0a2e" }}>{m}</option>
                    ))}
                  </select>
                  <span style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", color: "#C9A84C", fontSize: "10px", pointerEvents: "none" }}>▾</span>
                </div>

                {/* Año */}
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
                    required
                    style={selectStyle}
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
              disabled={cargando || !listo}
              style={{
                background: listo ? "linear-gradient(135deg, #C9A84C 0%, #e8c96a 100%)" : "rgba(201,168,76,0.3)",
                color: listo ? "#0D1B2A" : "rgba(245,240,255,0.4)",
                fontWeight: 700,
                fontSize: "16px",
                padding: "14px",
                borderRadius: "9999px",
                border: "none",
                width: "100%",
                cursor: listo ? "pointer" : "not-allowed",
                transition: "all 0.2s",
                letterSpacing: "0.3px",
              }}
            >
              {cargando ? "Preparando tu lectura..." : "Ver mi horóscopo →"}
            </button>

          </form>
        </div>

        {/* Garantías */}
        <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap", justifyContent: "center" }}>
          {["🔒 Datos privados", "⚡ Acceso inmediato", "✨ $20 MXN"].map((item) => (
            <span key={item} style={{ fontSize: "12px", color: "rgba(245,240,255,0.35)" }}>{item}</span>
          ))}
        </div>

      </div>
    </main>
  );
}
