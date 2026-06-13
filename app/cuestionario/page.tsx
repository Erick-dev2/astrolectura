"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const PREGUNTAS = [
  {
    id: "area",
    pregunta: "¿En qué área quieres que el universo te guíe este mes?",
    opciones: [
      { valor: "amor", etiqueta: "Amor y relaciones", emoji: "❤️" },
      { valor: "trabajo", etiqueta: "Trabajo y carrera", emoji: "💼" },
      { valor: "dinero", etiqueta: "Dinero y abundancia", emoji: "✨" },
      { valor: "salud", etiqueta: "Salud y bienestar", emoji: "🌿" },
      { valor: "personal", etiqueta: "Crecimiento personal", emoji: "🌟" },
    ],
  },
  {
    id: "estado",
    pregunta: "¿Cómo describes tu estado emocional este mes?",
    opciones: [
      { valor: "paz", etiqueta: "Tranquilo/a y en paz", emoji: "🕊️" },
      { valor: "esperanza", etiqueta: "Esperanzador/a", emoji: "🌅" },
      { valor: "perdido", etiqueta: "Un poco perdido/a", emoji: "🌊" },
      { valor: "energia", etiqueta: "Con mucha energía", emoji: "⚡" },
      { valor: "cambio", etiqueta: "Necesito un cambio", emoji: "🦋" },
    ],
  },
  {
    id: "reto",
    pregunta: "¿Hay algún reto importante en tu horizonte?",
    opciones: [
      { valor: "laboral", etiqueta: "Sí, laboral", emoji: "🎯" },
      { valor: "personal", etiqueta: "Sí, personal o familiar", emoji: "💫" },
      { valor: "economico", etiqueta: "Sí, económico", emoji: "💰" },
      { valor: "ninguno", etiqueta: "No, todo fluye bien", emoji: "🌈" },
    ],
  },
  {
    id: "amor",
    pregunta: "¿Cómo está tu situación sentimental?",
    opciones: [
      { valor: "buscando", etiqueta: "Buscando el amor", emoji: "🔍" },
      { valor: "pareja", etiqueta: "En pareja, quiero fortalecerla", emoji: "💑" },
      { valor: "pausa", etiqueta: "Tomando un descanso del amor", emoji: "🌙" },
      { valor: "privado", etiqueta: "Prefiero no decirlo", emoji: "🤐" },
    ],
  },
  {
    id: "economia",
    pregunta: "¿Cómo ves tu situación económica este mes?",
    opciones: [
      { valor: "estable", etiqueta: "Estable y segura", emoji: "🏦" },
      { valor: "crecimiento", etiqueta: "En crecimiento, expectante", emoji: "📈" },
      { valor: "dificultad", etiqueta: "Con alguna dificultad", emoji: "🌧️" },
      { valor: "cambios", etiqueta: "Pensando en cambios grandes", emoji: "🚀" },
    ],
  },
  {
    id: "energia",
    pregunta: "¿Qué energía sientes que necesitas este mes?",
    opciones: [
      { valor: "claridad", etiqueta: "Claridad y enfoque", emoji: "🔮" },
      { valor: "valentia", etiqueta: "Valentía para actuar", emoji: "⚔️" },
      { valor: "calma", etiqueta: "Paciencia y calma", emoji: "🧘" },
      { valor: "conexion", etiqueta: "Conexión emocional", emoji: "🌺" },
      { valor: "creatividad", etiqueta: "Creatividad", emoji: "🎨" },
    ],
  },
];

export default function CuestionarioPage() {
  const router = useRouter();
  const [paso, setPaso] = useState(0);
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const [nombre, setNombre] = useState("");
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    const n = sessionStorage.getItem("astro_nombre");
    const f = sessionStorage.getItem("astro_fecha");
    if (!n || !f) router.push("/inicio");
    else setNombre(n);
  }, [router]);

  const preguntaActual = PREGUNTAS[paso];
  const progreso = ((paso + 1) / PREGUNTAS.length) * 100;

  async function seleccionar(valor: string) {
    const nuevas = { ...respuestas, [preguntaActual.id]: valor };
    setRespuestas(nuevas);

    if (paso < PREGUNTAS.length - 1) {
      setPaso(paso + 1);
      return;
    }

    setCargando(true);
    const nombre = sessionStorage.getItem("astro_nombre")!;
    const fechaNacimiento = sessionStorage.getItem("astro_fecha")!;

    const res = await fetch("/api/sesion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, fechaNacimiento, respuestas: nuevas }),
    });

    const data = await res.json();
    if (data.sessionId) {
      sessionStorage.setItem("astro_session", data.sessionId);
      sessionStorage.setItem("astro_signo", data.signo ?? "");
      router.push("/preview");
    } else {
      setCargando(false);
      alert("Error al guardar tus respuestas. Inténtalo de nuevo.");
    }
  }

  if (cargando) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <div className="text-5xl mb-4 float-anim">✦</div>
          <p className="text-lg" style={{ color: "#C9A84C" }}>El universo está preparando tu lectura...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-6">
          <span className="text-xl tracking-widest" style={{ color: "#C9A84C" }}>✦ ASTROLECTURA ✦</span>
          <p className="mt-2 text-sm" style={{ color: "rgba(245,240,255,0.5)" }}>
            Hola {nombre} · Pregunta {paso + 1} de {PREGUNTAS.length}
          </p>
        </div>

        {/* Barra de progreso */}
        <div className="w-full h-1 rounded-full mb-8" style={{ background: "rgba(201,168,76,0.15)" }}>
          <div
            className="h-1 rounded-full transition-all duration-500"
            style={{ width: `${progreso}%`, background: "#C9A84C" }}
          />
        </div>

        <div className="card-cosmic p-6">
          <h2 className="text-xl font-semibold mb-6 text-center leading-snug" style={{ color: "#F5F0FF" }}>
            {preguntaActual.pregunta}
          </h2>

          <div className="space-y-3">
            {preguntaActual.opciones.map((op) => (
              <button
                key={op.valor}
                onClick={() => seleccionar(op.valor)}
                className="w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-200 hover:scale-[1.01]"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(201,168,76,0.2)",
                  color: "#F5F0FF",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,168,76,0.1)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(201,168,76,0.5)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.05)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(201,168,76,0.2)";
                }}
              >
                <span className="text-2xl">{op.emoji}</span>
                <span className="text-sm font-medium">{op.etiqueta}</span>
              </button>
            ))}
          </div>
        </div>

        {paso > 0 && (
          <button
            onClick={() => setPaso(paso - 1)}
            className="mt-4 text-sm w-full text-center"
            style={{ color: "rgba(245,240,255,0.4)" }}
          >
            ← Pregunta anterior
          </button>
        )}
      </div>
    </main>
  );
}
