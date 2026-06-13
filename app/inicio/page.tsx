"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

const anoActual = new Date().getFullYear();
const ANOS = Array.from({ length: anoActual - 1919 }, (_, i) => anoActual - i);

const selectStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(201,168,76,0.3)",
  color: "#F5F0FF",
  borderRadius: "12px",
  padding: "12px 14px",
  outline: "none",
  width: "100%",
  appearance: "none",
  WebkitAppearance: "none",
  cursor: "pointer",
  fontSize: "15px",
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
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    const edad = hoy.getFullYear() - nacimiento.getFullYear();

    if (edad < 16 || edad > 100 || nacimiento > hoy) {
      setError("Introduce una fecha de nacimiento válida.");
      return;
    }

    setCargando(true);
    sessionStorage.setItem("astro_nombre", nombre.trim());
    sessionStorage.setItem("astro_fecha", fechaNacimiento);
    router.push("/cuestionario");
  }

  const listo = nombre.trim() && dia && mes && ano;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-2xl tracking-widest" style={{ color: "#C9A84C" }}>✦ ASTROLECTURA ✦</span>
          <h1 className="mt-4 text-3xl font-bold" style={{ color: "#F5F0FF" }}>Cuéntame sobre ti</h1>
          <p className="mt-2 text-sm" style={{ color: "rgba(245,240,255,0.6)" }}>
            El universo necesita tu fecha exacta para preparar tu lectura
          </p>
        </div>

        <div className="card-cosmic p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "#C9A84C" }}>
                ¿Cómo te llamas?
              </label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Tu nombre"
                required
                style={{
                  ...selectStyle,
                  border: "1px solid rgba(201,168,76,0.3)",
                }}
                className="placeholder-white/30"
              />
            </div>

            {/* Fecha de nacimiento — tres selectores */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "#C9A84C" }}>
                Fecha de nacimiento
              </label>
              <div className="grid grid-cols-3 gap-2">
                {/* Día */}
                <div className="relative">
                  <select
                    value={dia}
                    onChange={(e) => {
                      setDia(e.target.value);
                      setError("");
                    }}
                    required
                    style={selectStyle}
                  >
                    <option value="" style={{ background: "#1a0a2e" }}>Día</option>
                    {diasValidos.map((d) => (
                      <option key={d} value={String(d)} style={{ background: "#1a0a2e" }}>
                        {d}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: "#C9A84C" }}>▾</span>
                </div>

                {/* Mes */}
                <div className="relative">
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
                      <option key={m} value={String(i + 1)} style={{ background: "#1a0a2e" }}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: "#C9A84C" }}>▾</span>
                </div>

                {/* Año */}
                <div className="relative">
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
                      <option key={a} value={String(a)} style={{ background: "#1a0a2e" }}>
                        {a}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: "#C9A84C" }}>▾</span>
                </div>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-400">{error}</p>
            )}

            <button
              type="submit"
              disabled={cargando || !listo}
              className="btn-gold w-full py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {cargando ? "Calculando tu signo..." : "Continuar →"}
            </button>
          </form>
        </div>

        <p className="text-center mt-4 text-xs" style={{ color: "rgba(245,240,255,0.3)" }}>
          Tus datos solo se usan para generar tu horóscopo
        </p>
      </div>
    </main>
  );
}
