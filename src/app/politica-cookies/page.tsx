import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description:
    "Política de cookies de M.J. Gestión Inmobiliaria y Financiera. Información sobre el uso de cookies en nuestro sitio web.",
};

export default function PoliticaCookiesPage() {
  return (
    <>
      {/* Hero Banner */}
      <div className="h-48 bg-dark-deep flex items-center justify-center">
        <h1 className="font-display text-3xl text-cream">Política de Cookies</h1>
      </div>

      {/* Content */}
      <section className="section-padding bg-cream">
        <div className="container-custom max-w-4xl">
          <p className="text-dark-text/70 leading-relaxed mb-8">
            En cumplimiento del artículo 22.2 de la Ley 34/2002, de 11 de julio, de Servicios de la
            Sociedad de la Información y de Comercio Electrónico (LSSI-CE), y de conformidad con la
            Directiva Europea 2009/136/CE, le informamos sobre la política de cookies de este sitio
            web.
          </p>

          {/* ¿Qué son las cookies? */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">¿Qué son las cookies?</h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                Las cookies son pequeños archivos de texto que los sitios web almacenan en su
                dispositivo (ordenador, tableta o teléfono móvil) cuando los visita. Se utilizan
                ampliamente para que los sitios web funcionen de manera más eficiente, así como para
                proporcionar información a los propietarios del sitio.
              </p>
              <p className="text-dark-text/70 leading-relaxed">
                Las cookies permiten, entre otras funciones, almacenar y recuperar información sobre
                las preferencias de navegación del usuario, personalizar la experiencia de uso y
                recopilar datos estadísticos sobre la actividad del sitio web.
              </p>
            </div>
          </div>

          {/* Tipos de cookies utilizadas */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">
              Tipos de cookies utilizadas
            </h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                Este sitio web utiliza los siguientes tipos de cookies:
              </p>

              <h3 className="font-display text-lg text-dark-text mt-6 mb-2">
                Cookies técnicas (necesarias)
              </h3>
              <p className="text-dark-text/70 leading-relaxed">
                Son aquellas que permiten al usuario la navegación a través del sitio web y la
                utilización de las diferentes opciones o servicios que en ella existen. Estas cookies
                son estrictamente necesarias para el funcionamiento del sitio y no requieren del
                consentimiento del usuario.
              </p>
              <ul className="list-disc list-inside text-dark-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  <strong>cookie_consent:</strong> almacena las preferencias de cookies del usuario.
                  Duración: 12 meses.
                </li>
              </ul>

              <h3 className="font-display text-lg text-dark-text mt-6 mb-2">
                Cookies analíticas
              </h3>
              <p className="text-dark-text/70 leading-relaxed">
                Permiten realizar el seguimiento y análisis del comportamiento de los usuarios en el
                sitio web. La información recogida se utiliza para medir la actividad del sitio y
                elaborar perfiles de navegación con el fin de mejorar la experiencia del usuario.
              </p>
              <ul className="list-disc list-inside text-dark-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  <strong>_ga, _ga_*:</strong> cookies de Google Analytics utilizadas para distinguir
                  usuarios y sesiones. Duración: 2 años.
                </li>
                <li>
                  <strong>_gid:</strong> cookie de Google Analytics que almacena y actualiza un valor
                  único para cada página visitada. Duración: 24 horas.
                </li>
              </ul>

              <h3 className="font-display text-lg text-dark-text mt-6 mb-2">
                Cookies de preferencias
              </h3>
              <p className="text-dark-text/70 leading-relaxed">
                Permiten recordar información que modifica la forma en que el sitio web se comporta o
                se muestra, como el idioma preferido o la región en la que se encuentra.
              </p>
            </div>
          </div>

          {/* Configuración de cookies */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">Configuración de cookies</h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                Al acceder a nuestro sitio web por primera vez, se le mostrará un aviso informándole
                sobre el uso de cookies y permitiéndole aceptar o rechazar las cookies no esenciales.
              </p>
              <p className="text-dark-text/70 leading-relaxed">
                Asimismo, puede configurar su navegador para aceptar, bloquear o eliminar las
                cookies instaladas en su equipo. A continuación, le facilitamos los enlaces de
                configuración de los navegadores más utilizados:
              </p>
              <ul className="list-disc list-inside text-dark-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  <a
                    href="https://support.google.com/chrome/answer/95647"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-dark-text transition-colors"
                  >
                    Google Chrome
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-dark-text transition-colors"
                  >
                    Mozilla Firefox
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.apple.com/es-es/guide/safari/sfri11471/mac"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-dark-text transition-colors"
                  >
                    Safari
                  </a>
                </li>
                <li>
                  <a
                    href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-dark-text transition-colors"
                  >
                    Microsoft Edge
                  </a>
                </li>
              </ul>
              <p className="text-dark-text/70 leading-relaxed">
                Tenga en cuenta que la desactivación de las cookies puede afectar al correcto
                funcionamiento de algunas funcionalidades del sitio web.
              </p>
            </div>
          </div>

          {/* Cookies de terceros */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">Cookies de terceros</h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                Este sitio web puede utilizar servicios de terceros que instalan cookies con fines
                analíticos y estadísticos. Los proveedores de estos servicios son:
              </p>
              <ul className="list-disc list-inside text-dark-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  <strong>Google Analytics</strong> (Google LLC): servicio de analítica web que
                  permite medir y analizar la navegación de los usuarios. Puede consultar la política
                  de privacidad de Google en{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-dark-text transition-colors"
                  >
                    policies.google.com/privacy
                  </a>
                  .
                </li>
                <li>
                  <strong>Google Maps</strong> (Google LLC): servicio de mapas integrado para mostrar
                  la ubicación de nuestras oficinas. Puede generar cookies propias de Google.
                </li>
              </ul>
              <p className="text-dark-text/70 leading-relaxed">
                Estas cookies de terceros se instalan únicamente cuando el usuario presta su
                consentimiento a través del panel de configuración de cookies mostrado al acceder al
                sitio web.
              </p>
              <p className="text-dark-text/70 leading-relaxed">
                M.J. Gestión Inmobiliaria y Financiera no tiene control sobre las cookies instaladas
                por terceros. Para obtener más información, le recomendamos consultar las políticas
                de privacidad de los respectivos proveedores.
              </p>
              <p className="text-dark-text/70 leading-relaxed text-sm mt-6">
                Última actualización: marzo de 2026.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
