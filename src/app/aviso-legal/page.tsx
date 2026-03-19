import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aviso Legal",
  description:
    "Aviso legal de M.J. Gestión Inmobiliaria y Financiera. Información sobre condiciones de uso, propiedad intelectual y legislación aplicable.",
};

export default function AvisoLegalPage() {
  return (
    <>
      {/* Hero Banner */}
      <div className="h-48 bg-dark-deep flex items-center justify-center">
        <h1 className="font-display text-3xl text-cream">Aviso Legal</h1>
      </div>

      {/* Content */}
      <section className="section-padding bg-cream">
        <div className="container-custom max-w-4xl">
          <p className="text-dark-text/70 leading-relaxed mb-8">
            En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la
            Información y de Comercio Electrónico (LSSI-CE), se facilitan a continuación los datos
            de información general de este sitio web.
          </p>

          {/* Datos identificativos */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">Datos identificativos</h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                El presente sitio web es propiedad de:
              </p>
              <ul className="list-disc list-inside text-dark-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  <strong>Denominación social:</strong> M.J. Gestión Inmobiliaria y Financiera
                </li>
                <li>
                  <strong>Titular:</strong> María Jesús Lorenzo Cruz
                </li>
                <li>
                  <strong>Domicilio social:</strong> C. Fragata Danmark, 1, local 5, 38005
                  Santa Cruz de Tenerife
                </li>
                <li>
                  <strong>Correo electrónico:</strong> mjinmobiliaria@hotmail.com
                </li>
                <li>
                  <strong>Teléfono:</strong> +34 629 79 22 22
                </li>
                <li>
                  <strong>Actividad:</strong> Intermediación y gestión inmobiliaria y financiera
                </li>
              </ul>
            </div>
          </div>

          {/* Condiciones de uso */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">Condiciones de uso</h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                El acceso y uso de este sitio web atribuye la condición de usuario y supone la
                aceptación plena y sin reservas de todas y cada una de las disposiciones incluidas en
                este aviso legal. El usuario se compromete a hacer un uso adecuado de los contenidos
                y servicios que se ofrecen a través de este sitio web.
              </p>
              <p className="text-dark-text/70 leading-relaxed">
                El usuario se obliga a no utilizar el sitio web con fines ilícitos o contrarios al
                orden público, ni a introducir o difundir virus informáticos o cualesquiera otros
                sistemas físicos o lógicos que sean susceptibles de provocar daños en los sistemas
                informáticos del titular del sitio web o de terceros.
              </p>
              <p className="text-dark-text/70 leading-relaxed">
                M.J. Gestión Inmobiliaria y Financiera se reserva el derecho de modificar, en
                cualquier momento y sin previo aviso, la presentación, configuración, información y
                condiciones de acceso del sitio web.
              </p>
            </div>
          </div>

          {/* Propiedad intelectual */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">Propiedad intelectual</h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                Todos los contenidos del sitio web, incluyendo, sin carácter limitativo, los textos,
                fotografías, gráficos, imágenes, iconos, tecnología, software, enlaces y demás
                contenidos audiovisuales o sonoros, así como su diseño gráfico y códigos fuente, son
                propiedad intelectual de M.J. Gestión Inmobiliaria y Financiera o de terceros, sin
                que puedan entenderse cedidos al usuario ninguno de los derechos de explotación
                reconocidos por la normativa vigente en materia de propiedad intelectual.
              </p>
              <p className="text-dark-text/70 leading-relaxed">
                Las marcas, nombres comerciales o signos distintivos publicados en este sitio web son
                titularidad de M.J. Gestión Inmobiliaria y Financiera o de terceros, sin que el
                acceso al sitio web atribuya al usuario derecho alguno sobre dichos elementos.
              </p>
              <p className="text-dark-text/70 leading-relaxed">
                Queda prohibida la reproducción total o parcial de los contenidos de este sitio web
                sin el consentimiento previo y por escrito de M.J. Gestión Inmobiliaria y Financiera.
              </p>
            </div>
          </div>

          {/* Responsabilidad */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">Responsabilidad</h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                M.J. Gestión Inmobiliaria y Financiera no se hace responsable de los posibles errores
                de seguridad que pudieran producirse por el uso de equipos informáticos infectados
                con virus, ni de las consecuencias que pudieran derivarse del mal uso del sitio web
                por parte de los usuarios.
              </p>
              <p className="text-dark-text/70 leading-relaxed">
                El titular no garantiza la ausencia de errores en el acceso al sitio web, en su
                contenido, ni que este se encuentre actualizado, aunque se esforzará por evitarlos,
                subsanarlos o actualizarlos en la medida de lo posible.
              </p>
              <p className="text-dark-text/70 leading-relaxed">
                La información proporcionada sobre los inmuebles publicados en este sitio web tiene
                carácter orientativo y en ningún caso constituye una oferta contractual vinculante.
                Los precios, características y disponibilidad de los inmuebles están sujetos a
                cambios sin previo aviso.
              </p>
            </div>
          </div>

          {/* Legislación aplicable */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">Legislación aplicable</h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                Para la resolución de todas las controversias o cuestiones relacionadas con el
                presente sitio web o de las actividades en él desarrolladas, será de aplicación la
                legislación española, a la que se someten expresamente las partes, siendo competentes
                para la resolución de todos los conflictos derivados o relacionados con su uso los
                Juzgados y Tribunales de Santa Cruz de Tenerife.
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
