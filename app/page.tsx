export const dynamic = "force-dynamic";

import Link from "next/link";
import { getMesActual, getAnoActual } from "@/lib/selector";
import { getPrecioActualMXN } from "@/lib/pricing";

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
  const mesCapital = mes.charAt(0).toUpperCase() + mes.slice(1);
  const precioMXN = getPrecioActualMXN();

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
        <div className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase"
          style={{ background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.3)", color: "#C9A84C" }}>
          🇲🇽 {mesCapital} {ano} · Lecturas disponibles
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight" style={{ color: "#F5F0FF" }}>
          El universo tiene algo<br />
          que decirte{" "}
          <span className="gold-gradient">este mes</span>
        </h1>

        <p className="text-lg md:text-xl mb-3 max-w-lg" style={{ color: "rgba(245,240,255,0.75)" }}>
          Tu horóscopo personalizado basado en tu fecha de nacimiento exacta
          y en lo que estás viviendo <strong style={{ color: "#F5F0FF" }}>ahorita</strong>.
          No el genérico que le llega a todos los {" "}
          <em>Escorpio de México</em>. El tuyo.
        </p>

        <p className="text-4xl font-bold mb-2" style={{ color: "#C9A84C" }}>
          ${precioMXN} MXN
        </p>
        <p className="text-sm mb-10" style={{ color: "rgba(245,240,255,0.4)" }}>
          Pago único · Resultado inmediato · Descarga en PDF incluida
        </p>

        <Link href="/inicio" className="btn-gold text-lg px-10 py-4">
          Descubrir mi horóscopo →
        </Link>

        <div className="mt-6 flex items-center gap-6 flex-wrap justify-center">
          {["🔒 Pago seguro", "⚡ Acceso inmediato", "📄 PDF incluido"].map((item) => (
            <span key={item} className="text-sm" style={{ color: "rgba(245,240,255,0.45)" }}>{item}</span>
          ))}
        </div>
      </section>

      {/* Qué incluye */}
      <section className="relative z-10 px-4 pb-12">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-center text-xl font-semibold mb-6" style={{ color: "rgba(245,240,255,0.5)", letterSpacing: "4px", fontSize: "11px", textTransform: "uppercase" }}>
            Tu lectura incluye
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { icon: "🌌", texto: "Visión general del mes" },
              { icon: "📅", texto: "Semana a semana" },
              { icon: "⭐", texto: "Tu área prioritaria" },
              { icon: "💎", texto: "Cristal recomendado" },
              { icon: "🃏", texto: "Carta del tarot" },
              { icon: "🔮", texto: "Consejo del universo" },
            ].map((item) => (
              <div key={item.texto} className="card-cosmic flex items-center gap-3 p-3">
                <span className="text-xl">{item.icon}</span>
                <span className="text-xs" style={{ color: "rgba(245,240,255,0.75)" }}>{item.texto}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signos */}
      <section className="relative z-10 px-4 pb-12">
        <div className="max-w-3xl mx-auto grid grid-cols-4 md:grid-cols-6 gap-3">
          {SIGNOS.map((s) => (
            <div key={s.nombre} className="card-cosmic flex flex-col items-center py-3 px-2">
              <span className="text-2xl mb-1">{s.emoji}</span>
              <span className="text-xs" style={{ color: "rgba(245,240,255,0.6)" }}>{s.nombre}</span>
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
              { paso: "1", titulo: "Tus datos", desc: "Tu nombre y fecha de nacimiento exacta" },
              { paso: "2", titulo: "El cuestionario", desc: "6 preguntas sobre tu vida ahorita" },
              { paso: "3", titulo: "Pago seguro", desc: `Desbloquea tu lectura completa por $${precioMXN} MXN` },
              { paso: "4", titulo: "Tu horóscopo", desc: "Lectura personalizada al instante + PDF" },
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
            <p className="mt-3 text-xs" style={{ color: "rgba(245,240,255,0.3)" }}>
              Al continuar aceptas los{" "}
              <Link href="/terminos" style={{ color: "#C9A84C", textDecoration: "underline" }}>
                términos y condiciones
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 px-4 border-t" style={{ borderColor: "rgba(201,168,76,0.1)" }}>
        <p className="text-xs" style={{ color: "rgba(245,240,255,0.3)" }}>
          © {ano} AstroLectura · Operado por DigitalEME ·{" "}
          <Link href="/terminos" style={{ color: "rgba(201,168,76,0.5)" }}>Términos y condiciones</Link>
        </p>
      </footer>
    </main>
  );
}
