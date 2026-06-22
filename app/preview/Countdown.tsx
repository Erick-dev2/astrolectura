"use client";

import { useEffect, useState } from "react";
import { FECHA_AUMENTO_PRECIO } from "@/lib/pricing";

function getTiempoRestante() {
  const diff = new Date(FECHA_AUMENTO_PRECIO).getTime() - Date.now();
  if (diff <= 0) return null;

  const horas = Math.floor(diff / (1000 * 60 * 60));
  const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diff % (1000 * 60)) / 1000);
  return { horas, minutos, segundos };
}

export function Countdown() {
  const [tiempo, setTiempo] = useState(getTiempoRestante());

  useEffect(() => {
    const interval = setInterval(() => setTiempo(getTiempoRestante()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!tiempo) return null;

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div style={{ textAlign: "center", marginBottom: "10px" }}>
      <p style={{ fontSize: "10px", color: "rgba(245,240,255,0.45)", letterSpacing: "1.5px", marginBottom: "4px" }}>
        PRECIO DE LANZAMIENTO TERMINA EN
      </p>
      <p style={{ fontSize: "20px", fontWeight: 700, color: "#C9A84C", letterSpacing: "1px", fontFamily: "monospace" }}>
        {pad(tiempo.horas)}:{pad(tiempo.minutos)}:{pad(tiempo.segundos)}
      </p>
    </div>
  );
}
