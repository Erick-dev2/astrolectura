"use client";

import { useEffect, useState } from "react";

const CICLO_MS = 24 * 60 * 60 * 1000;

function getTiempoRestante() {
  const restante = CICLO_MS - (Date.now() % CICLO_MS);
  const horas = Math.floor(restante / (1000 * 60 * 60));
  const minutos = Math.floor((restante % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((restante % (1000 * 60)) / 1000);
  return { horas, minutos, segundos };
}

export function Countdown() {
  const [tiempo, setTiempo] = useState(getTiempoRestante());

  useEffect(() => {
    const interval = setInterval(() => setTiempo(getTiempoRestante()), 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "linear-gradient(135deg, #4A1C6C 0%, #2a1060 100%)",
        borderBottom: "1px solid rgba(201,168,76,0.4)",
        padding: "10px 16px",
        textAlign: "center",
      }}
    >
      <span style={{ color: "#F5F0FF", fontSize: "13px", fontWeight: 600 }}>
        🔥 Oferta de lanzamiento termina en{" "}
      </span>
      <span style={{ color: "#C9A84C", fontSize: "14px", fontWeight: 700, fontFamily: "monospace" }}>
        {pad(tiempo.horas)}:{pad(tiempo.minutos)}:{pad(tiempo.segundos)}
      </span>
    </div>
  );
}
