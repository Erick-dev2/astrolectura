import Link from "next/link";

export const metadata = {
  title: "Términos y Condiciones — AstroLectura",
};

export default function TerminosPage() {
  const fechaActualizacion = "14 de junio de 2026";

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
              operado por <strong style={{ color: "#F5F0FF" }}>DigitalEME</strong>, en adelante "la empresa" o "nosotros".
              Todos los derechos sobre el contenido, marca, textos y funcionalidades de este
              servicio están reservados a AstroLectura.
            </p>
            <p>© {new Date().getFullYear()} AstroLectura · DigitalEME. Todos los derechos reservados.</p>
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
              de ninguna predicción o consejo incluido en las lecturas. Las lecturas no
              sustituyen asesoramiento profesional de ningún tipo.
            </p>
          </Section>

          <Section titulo="3. Acceso al contenido y enlace personal">
            <p>
              Tras completar el proceso de pago, el usuario recibe acceso inmediato a su lectura
              astrológica personalizada a través de un <strong style={{ color: "#F5F0FF" }}>enlace único e intransferible</strong>.
              Este enlace es el único medio de acceso al contenido adquirido.
            </p>
            <p>
              El usuario es responsable de guardar dicho enlace. AstroLectura no dispone
              actualmente de un sistema de cuentas o contraseñas, por lo que no es posible
              recuperar el acceso si el enlace se pierde. En caso de extravío, el usuario
              puede contactarnos para solicitar asistencia.
            </p>
            <p>
              El contenido es de uso personal y no puede ser compartido, revendido ni
              distribuido a terceros.
            </p>
          </Section>

          <Section titulo="4. Pago único — Lectura del mes en curso">
            <p>
              Para acceder a la lectura astrológica personalizada del mes en curso, el usuario
              realiza un <strong style={{ color: "#F5F0FF" }}>pago único</strong> (impuestos incluidos), cuyo importe
              corresponde al precio vigente mostrado en el momento de la compra. Durante el periodo de
              lanzamiento, este precio es de <strong style={{ color: "#F5F0FF" }}>$20 MXN</strong>, y pasará a ser de{" "}
              <strong style={{ color: "#F5F0FF" }}>$100 MXN</strong> una vez finalice dicha promoción. Este pago
              da acceso inmediato al contenido digital generado, incluyendo la opción de
              descarga en PDF.
            </p>
            <p>
              Dado que el contenido es digital y se entrega de forma instantánea tras el pago,
              no se realizarán reembolsos una vez que el usuario haya accedido a la lectura,
              conforme a lo establecido en la{" "}
              <strong style={{ color: "#F5F0FF" }}>Ley Federal de Protección al Consumidor (LFPC)</strong>{" "}
              aplicable en México para bienes digitales de entrega inmediata.
            </p>
          </Section>

          <Section titulo="5. Suscripción mensual">
            <p>
              Al completar el proceso de pago, el usuario acepta también la contratación de una
              <strong style={{ color: "#F5F0FF" }}> suscripción mensual de $199 MXN/mes</strong> que incluye:
            </p>
            <ul className="list-none space-y-2 mt-3 ml-4">
              {[
                "Acceso a una lectura astrológica personalizada cada mes",
                "Nuevas lecturas disponibles al inicio de cada mes natural",
                "Descarga en PDF de las lecturas del período activo",
                "Acceso prioritario a nuevas funcionalidades del servicio",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span style={{ color: "#C9A84C", flexShrink: 0 }}>✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4">
              La suscripción comienza con un{" "}
              <strong style={{ color: "#F5F0FF" }}>período de prueba gratuito de 1 día</strong>.
              Transcurrido ese período, se realizará el primer cobro de $200 MXN y la
              suscripción se renovará automáticamente cada mes hasta que el usuario la cancele.
            </p>
            <p>
              Al completar el pago, el usuario reconoce haber sido informado de la suscripción
              mensual y acepta expresamente su contratación.
            </p>
          </Section>

          <Section titulo="6. Cancelación de la suscripción">
            <p>
              El usuario puede cancelar la suscripción en cualquier momento a través de
              cualquiera de estas vías:
            </p>
            <ul className="list-none space-y-2 mt-3 ml-4">
              {[
                "Desde el enlace de gestión incluido en el correo electrónico de confirmación de pago enviado por Stripe",
                "Accediendo al portal de cliente de Stripe con el correo electrónico usado en la compra",
                "Contactando con nosotros directamente en el correo de la sección 10",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span style={{ color: "#C9A84C", flexShrink: 0 }}>✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4">
              La cancelación tendrá efecto al final del período de facturación en curso.
              No se realizarán reembolsos por los períodos ya cobrados.
            </p>
          </Section>

          <Section titulo="7. Propiedad intelectual">
            <p>
              Todos los textos, diseños, imágenes, logotipos, nombres comerciales y demás
              contenidos presentes en AstroLectura son propiedad exclusiva de DigitalEME
              y están protegidos por la legislación aplicable en materia de propiedad
              intelectual e industrial.
            </p>
            <p>
              Queda prohibida la reproducción, distribución, comunicación pública o
              transformación de cualquier contenido sin autorización expresa y por escrito.
            </p>
          </Section>

          <Section titulo="8. Privacidad y datos personales">
            <p>
              Los datos personales proporcionados (nombre y fecha de nacimiento) se utilizan
              exclusivamente para generar la lectura astrológica personalizada. No son cedidos
              a terceros ni utilizados con fines distintos al servicio contratado.
            </p>
            <p>
              El usuario puede solicitar la eliminación de sus datos en cualquier momento
              contactando con nosotros. Los datos de pago son gestionados íntegramente por{" "}
              <strong style={{ color: "#F5F0FF" }}>Stripe</strong> y nunca son almacenados en
              nuestros servidores. Stripe cumple con los estándares de seguridad PCI-DSS.
            </p>
            <p>
              El sitio utiliza el píxel de Meta (Facebook) para medir el rendimiento de
              campañas publicitarias. Este píxel puede recopilar datos de navegación de forma
              anónima conforme a la política de privacidad de Meta.
            </p>
          </Section>

          <Section titulo="9. Limitación de responsabilidad">
            <p>
              AstroLectura no se hace responsable de ninguna decisión tomada por el usuario
              basándose en el contenido de las lecturas astrológicas. El servicio tiene
              carácter exclusivamente orientativo y de entretenimiento.
            </p>
            <p>
              AstroLectura no garantiza la disponibilidad ininterrumpida del servicio y queda
              exenta de responsabilidad por interrupciones técnicas ajenas a su control.
            </p>
          </Section>

          <Section titulo="10. Legislación aplicable">
            <p>
              Estos términos se rigen por las leyes vigentes en los{" "}
              <strong style={{ color: "#F5F0FF" }}>Estados Unidos Mexicanos</strong>, en particular
              la Ley Federal de Protección al Consumidor (LFPC) y demás normativa aplicable.
              Para cualquier controversia, las partes se someten a la jurisdicción de los
              tribunales competentes conforme a la ley mexicana.
            </p>
          </Section>

          <Section titulo="11. Contacto">
            <p>
              Para cualquier consulta relacionada con estos términos, cancelación de la
              suscripción o solicitud de eliminación de datos:
            </p>
            <p className="mt-2">
              <strong style={{ color: "#C9A84C" }}>AstroLectura · DigitalEME</strong>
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
