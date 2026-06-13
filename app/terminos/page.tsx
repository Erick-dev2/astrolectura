import Link from "next/link";

export const metadata = {
  title: "Términos y Condiciones — AstroLectura",
};

export default function TerminosPage() {
  const fechaActualizacion = "7 de junio de 2026";

  return (
    <main className="min-h-screen px-4 py-16">
      <div className="max-w-2xl mx-auto">

        <div className="text-center mb-10">
          <Link href="/" className="text-sm tracking-widest" style={{ color: "#C9A84C" }}>
            ✦ ASTROLECTURA ✦
          </Link>
          <h1 className="mt-4 text-3xl font-bold" style={{ color: "#F5F0FF" }}>
            Términos y Condiciones
          </h1>
          <p className="mt-2 text-sm" style={{ color: "rgba(245,240,255,0.45)" }}>
            Última actualización: {fechaActualizacion}
          </p>
        </div>

        <div className="space-y-8" style={{ color: "rgba(245,240,255,0.8)", lineHeight: "1.8" }}>

          <Section titulo="1. Identificación del titular">
            <p>
              El presente sitio web y servicio es operado por <strong style={{ color: "#F5F0FF" }}>AstroLectura</strong>,
              en adelante "la empresa" o "nosotros". Todos los derechos sobre el contenido,
              marca, textos y funcionalidades de este servicio están reservados a <strong style={{ color: "#F5F0FF" }}>AstroLectura</strong>.
            </p>
            <p>© {new Date().getFullYear()} AstroLectura. Todos los derechos reservados.</p>
          </Section>

          <Section titulo="2. Descripción del servicio">
            <p>
              AstroLectura es un servicio de contenido digital de entretenimiento y bienestar
              que ofrece lecturas astrológicas personalizadas basadas en la fecha de nacimiento
              del usuario y sus respuestas a un cuestionario sobre su situación vital actual.
            </p>
            <p>
              El contenido proporcionado tiene carácter exclusivamente orientativo y de
              entretenimiento. AstroLectura no garantiza la exactitud, veracidad ni cumplimiento
              de ninguna predicción o consejo incluido en las lecturas.
            </p>
          </Section>

          <Section titulo="3. Pago único — Acceso a la lectura mensual">
            <p>
              Para acceder a la lectura astrológica personalizada del mes en curso, el usuario
              realiza un <strong style={{ color: "#F5F0FF" }}>pago único de $20 MXN</strong> (impuestos incluidos). Este pago da acceso
              inmediato e irrevocable al contenido digital generado, incluyendo la opción de
              descarga en PDF.
            </p>
            <p>
              Dado que el contenido es digital y se entrega de forma instantánea tras el pago,
              el usuario renuncia expresamente a su derecho de desistimiento conforme al
              artículo 103.m) del Real Decreto Legislativo 1/2007.
            </p>
          </Section>

          <Section titulo="4. Suscripción mensual — Acceso ilimitado">
            <p>
              Al completar el pago, el usuario acepta también la contratación de una
              <strong style={{ color: "#F5F0FF" }}> suscripción mensual de $199 MXN/mes</strong> que incluye:
            </p>
            <ul className="list-none space-y-2 mt-3 ml-4">
              {[
                "Acceso ilimitado a lecturas astrológicas personalizadas cada mes",
                "Nuevas lecturas disponibles al inicio de cada mes natural",
                "Descarga en PDF de todas las lecturas incluidas",
                "Acceso prioritario a nuevas funcionalidades del servicio",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span style={{ color: "#C9A84C", flexShrink: 0 }}>✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4">
              La suscripción comienza con un <strong style={{ color: "#F5F0FF" }}>período de prueba gratuito de 1 día</strong>.
              Transcurrido ese período, se realizará el primer cobro de $199 MXN y, a partir de
              ahí, se renovará automáticamente cada mes en la misma fecha hasta que el usuario
              la cancele.
            </p>
            <p>
              Al aceptar estos términos y completar el proceso de pago, el usuario reconoce
              haber sido informado de la suscripción mensual y acepta expresamente su contratación.
            </p>
          </Section>

          <Section titulo="5. Cancelación de la suscripción">
            <p>
              El usuario puede cancelar la suscripción en cualquier momento desde el panel de
              gestión de pagos de Stripe, accesible a través del enlace enviado por correo
              electrónico tras la compra, o contactando con nosotros en el correo indicado en
              la sección de contacto.
            </p>
            <p>
              La cancelación tendrá efecto al final del período de facturación en curso. No se
              realizarán reembolsos por los períodos ya cobrados.
            </p>
          </Section>

          <Section titulo="6. Propiedad intelectual">
            <p>
              Todos los textos, diseños, imágenes, logotipos, nombres comerciales y demás
              contenidos presentes en AstroLectura son propiedad exclusiva de
              <strong style={{ color: "#F5F0FF" }}> AstroLectura</strong> y están protegidos por la legislación aplicable en materia
              de propiedad intelectual e industrial.
            </p>
            <p>
              Queda prohibida la reproducción, distribución, comunicación pública o
              transformación de cualquier contenido sin autorización expresa y por escrito de AstroLectura.
            </p>
          </Section>

          <Section titulo="7. Privacidad y datos personales">
            <p>
              Los datos personales proporcionados (nombre y fecha de nacimiento) se utilizan
              exclusivamente para generar la lectura astrológica personalizada y no son
              cedidos a terceros. El usuario puede solicitar la eliminación de sus datos en
              cualquier momento contactando con nosotros.
            </p>
            <p>
              Los datos de pago son gestionados íntegramente por <strong style={{ color: "#F5F0FF" }}>Stripe</strong> y nunca son
              almacenados en nuestros servidores. Stripe cumple con los más altos estándares
              de seguridad PCI-DSS.
            </p>
          </Section>

          <Section titulo="8. Limitación de responsabilidad">
            <p>
              AstroLectura no se hace responsable de ninguna decisión tomada por el usuario
              basándose en el contenido de las lecturas astrológicas. El servicio tiene
              carácter exclusivamente orientativo y de entretenimiento.
            </p>
          </Section>

          <Section titulo="9. Legislación aplicable">
            <p>
              Estos términos se rigen por la legislación española. Para cualquier controversia
              derivada del uso del servicio, las partes se someten a los juzgados y tribunales
              del domicilio del consumidor, salvo que la ley establezca otro fuero imperativo.
            </p>
          </Section>

          <Section titulo="10. Contacto">
            <p>
              Para cualquier consulta relacionada con estos términos, el servicio o la
              cancelación de la suscripción, puedes contactarnos en:
            </p>
            <p className="mt-2">
              <strong style={{ color: "#C9A84C" }}>AstroLectura</strong><br />
              Operado por DigitalEME
            </p>
          </Section>

        </div>

        <div className="mt-12 text-center">
          <Link
            href="/"
            className="text-sm"
            style={{ color: "rgba(245,240,255,0.4)" }}
          >
            ← Volver al inicio
          </Link>
        </div>

      </div>
    </main>
  );
}

function Section({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-3" style={{ color: "#C9A84C" }}>
        {titulo}
      </h2>
      <div className="space-y-3">
        {children}
      </div>
    </div>
  );
}
