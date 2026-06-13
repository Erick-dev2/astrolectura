import Link from "next/link";
import { getMesActual, getAnoActual } from "@/lib/selector";

const SIGNOS = [
  { emoji: "♈", nombre: "Aries" },
  { emoji: "♉", nombre: "Tauro" },
  { emoji: "♊", nombre: "Géminis" },
  { emoji: "♋", nombre: "Cáncer" },
  { emoji: "♌", nombre: "Leo" },
  { emoji: "♍", nombre: "Virgo" },
  { emoji: "♎", nombre: "Libra" },
  { emoji: "♏", nombre: "Escorpio" },
  { emoji: "♐", nombre: "Sagitario" },
  { emoji: "♑", nombre: "Capricornio" },
  { emoji: "♒", nombre: "Acuario" },
  { emoji: "♓", nombre: "Piscis" },
];

export default function LandingPage() {
  const mes = getMesActual();
  const ano = getAnoActual();

  return (
    <main className="relative min-h-screen flex flex-col">
      {/* Header */}
      <header className="relative z-10 flex justify-center py-6 px-4">
        <span className="text-2xl tracking-widest font-light" style={{ color: "#C9A84C" }}>
          ✦ ASTROLECTURA ✦
        </span>
      </header>

      {/* Hero */}
      <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
        <p className="text-sm tracking-widest uppercase mb-4" style={{ color: "#C9A84C", opacity: 0.8 }}>
          {mes} · {ano}
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" style={{ color: "#F5F0FF" }}>
          ¿Qué tiene el{" "}
          <span className="gold-gradient">universo</span>
          <br />
          preparado para ti?
        </h1>

        <p className="text-lg md:text-xl mb-4 max-w-lg" style={{ color: "rgba(245,240,255,0.75)" }}>
          No es el horóscopo genérico del periódico. Es una lectura única,
          basada en <strong>tu fecha de nacimiento exacta</strong> y en lo que
          está pasando en tu vida ahora mismo.
        </p>

        <p className="text-3xl font-bold mb-10" style={{ color: "#C9A84C" }}>
          Solo 1€
        </p>

        <Link href="/inicio" className="btn-gold text-lg px-10 py-4">
          Descubrir mi horóscopo →
        </Link>

        <p className="mt-4 text-sm" style={{ color: "rgba(245,240,255,0.4)" }}>
          Pago único · Sin suscripciones · Resultado inmediato
        </p>
      </section>

      {/* Signos */}
      <section className="relative z-10 px-4 pb-12">
        <div className="max-w-3xl mx-auto grid grid-cols-4 md:grid-cols-6 gap-3">
          {SIGNOS.map((s) => (
            <div key={s.nombre} className="card-cosmic flex flex-col items-center py-3 px-2">
              <span className="text-2xl mb-1">{s.emoji}</span>
              <span className="text-xs" style={{ color: "rgba(245,240,255,0.6)" }}>
                {s.nombre}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="relative z-10 px-4 pb-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-center text-2xl font-semibold mb-8" style={{ color: "#C9A84C" }}>
            ¿Cómo funciona?
          </h2>
          <div className="space-y-4">
            {[
              { paso: "1", titulo: "Tus datos", desc: "Introduce tu nombre y fecha de nacimiento" },
              { paso: "2", titulo: "El cuestionario", desc: "6 preguntas sobre tu momento vital actual" },
              { paso: "3", titulo: "Pago seguro", desc: "Desbloquea tu lectura completa por solo 1€" },
              { paso: "4", titulo: "Tu horóscopo", desc: "Recibe tu guía personalizada al instante" },
            ].map((item) => (
              <div key={item.paso} className="card-cosmic flex items-center gap-4 p-4">
                <span
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: "rgba(201,168,76,0.2)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.4)" }}
                >
                  {item.paso}
                </span>
                <div>
                  <p className="font-semibold" style={{ color: "#F5F0FF" }}>{item.titulo}</p>
                  <p className="text-sm" style={{ color: "rgba(245,240,255,0.6)" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/inicio" className="btn-gold text-lg px-10 py-4">
              Comenzar ahora →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 px-4 border-t" style={{ borderColor: "rgba(201,168,76,0.1)" }}>
        <p className="text-xs" style={{ color: "rgba(245,240,255,0.3)" }}>
          © {ano} AstroLectura · Pago único de 1€ · Sin suscripciones automáticas
        </p>
      </footer>
    </main>
  );
}
