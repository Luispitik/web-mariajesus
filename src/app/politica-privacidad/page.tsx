import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de privacidad de M.J. Gestión Inmobiliaria y Financiera. Información sobre el tratamiento de datos personales conforme al RGPD.",
};

export default function PoliticaPrivacidadPage() {
  return (
    <>
      {/* Hero Banner */}
      <div className="h-48 bg-dark-deep flex items-center justify-center">
        <h1 className="font-display text-3xl text-cream">Política de Privacidad</h1>
      </div>

      {/* Content */}
      <section className="section-padding bg-cream">
        <div className="container-custom max-w-4xl">
          <p className="text-dark-text/70 leading-relaxed mb-8">
            En cumplimiento del Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27
            de abril de 2016, relativo a la protección de las personas físicas en lo que respecta al
            tratamiento de datos personales (RGPD), y de la Ley Orgánica 3/2018, de 5 de diciembre,
            de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), le
            informamos sobre el tratamiento de sus datos personales.
          </p>

          {/* Responsable del tratamiento */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">
              Responsable del tratamiento
            </h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                El responsable del tratamiento de sus datos personales es:
              </p>
              <ul className="list-disc list-inside text-dark-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  <strong>Responsable:</strong> María Jesús Lorenzo Cruz — M.J. Gestión Inmobiliaria
                  y Financiera
                </li>
                <li>
                  <strong>Domicilio:</strong> C. Fragata Danmark, 1, local 5, 38005 Santa Cruz de
                  Tenerife
                </li>
                <li>
                  <strong>Correo electrónico:</strong> mjinmobiliaria@hotmail.com
                </li>
                <li>
                  <strong>Teléfono:</strong> +34 629 79 22 22
                </li>
              </ul>
            </div>
          </div>

          {/* Finalidad */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">
              Finalidad del tratamiento
            </h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                Los datos personales recabados a través de este sitio web serán tratados con las
                siguientes finalidades:
              </p>
              <ul className="list-disc list-inside text-dark-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  Gestionar las consultas y solicitudes de información realizadas a través de los
                  formularios de contacto del sitio web.
                </li>
                <li>
                  Gestionar la intermediación inmobiliaria, incluyendo la compraventa y el alquiler
                  de inmuebles.
                </li>
                <li>
                  Asesoramiento financiero e hipotecario relacionado con operaciones inmobiliarias.
                </li>
                <li>
                  Envío de comunicaciones comerciales relativas a inmuebles y servicios que puedan
                  resultar de su interés, siempre que el usuario haya prestado su consentimiento
                  expreso.
                </li>
                <li>
                  Cumplimiento de las obligaciones legales derivadas de la actividad inmobiliaria y
                  financiera.
                </li>
              </ul>
            </div>
          </div>

          {/* Legitimación */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">Legitimación</h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                La base legal para el tratamiento de sus datos personales es:
              </p>
              <ul className="list-disc list-inside text-dark-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  <strong>Consentimiento del interesado</strong> (art. 6.1.a RGPD): al cumplimentar
                  los formularios de contacto y aceptar la presente política de privacidad.
                </li>
                <li>
                  <strong>Ejecución de un contrato</strong> (art. 6.1.b RGPD): cuando el tratamiento
                  sea necesario para la ejecución de un contrato de intermediación inmobiliaria o la
                  prestación de servicios solicitados.
                </li>
                <li>
                  <strong>Interés legítimo</strong> (art. 6.1.f RGPD): para mantener y mejorar la
                  relación comercial con nuestros clientes.
                </li>
                <li>
                  <strong>Obligación legal</strong> (art. 6.1.c RGPD): para el cumplimiento de las
                  obligaciones legales aplicables, incluida la normativa de prevención de blanqueo de
                  capitales.
                </li>
              </ul>
            </div>
          </div>

          {/* Destinatarios */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">Destinatarios</h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                Sus datos personales no serán cedidos a terceros, salvo obligación legal. No
                obstante, podrán tener acceso a sus datos:
              </p>
              <ul className="list-disc list-inside text-dark-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  Entidades bancarias y financieras, en el marco de la gestión hipotecaria solicitada
                  por el cliente.
                </li>
                <li>
                  Notarías y registros de la propiedad, cuando sea necesario para la formalización de
                  operaciones de compraventa.
                </li>
                <li>
                  Administraciones públicas y organismos oficiales, cuando exista una obligación legal.
                </li>
                <li>
                  Proveedores de servicios tecnológicos que actúen como encargados del tratamiento,
                  con los que se han suscrito los correspondientes contratos de encargo de
                  tratamiento.
                </li>
              </ul>
            </div>
          </div>

          {/* Derechos ARCO */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">
              Derechos de los interesados (ARCO)
            </h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                El usuario puede ejercer en cualquier momento los siguientes derechos reconocidos por
                el RGPD:
              </p>
              <ul className="list-disc list-inside text-dark-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  <strong>Derecho de acceso:</strong> conocer qué datos personales estamos tratando.
                </li>
                <li>
                  <strong>Derecho de rectificación:</strong> solicitar la corrección de datos
                  inexactos o incompletos.
                </li>
                <li>
                  <strong>Derecho de supresión:</strong> solicitar la eliminación de sus datos cuando
                  ya no sean necesarios para la finalidad para la que fueron recogidos.
                </li>
                <li>
                  <strong>Derecho de oposición:</strong> oponerse al tratamiento de sus datos en
                  determinadas circunstancias.
                </li>
                <li>
                  <strong>Derecho de limitación del tratamiento:</strong> solicitar la limitación del
                  tratamiento de sus datos en los casos previstos por la ley.
                </li>
                <li>
                  <strong>Derecho a la portabilidad:</strong> recibir sus datos en un formato
                  estructurado y de uso común.
                </li>
              </ul>
              <p className="text-dark-text/70 leading-relaxed">
                Para ejercer cualquiera de estos derechos, puede dirigirse a{" "}
                <strong>mjinmobiliaria@hotmail.com</strong>, indicando en el asunto
                &quot;Protección de Datos&quot; y acompañando copia de su documento de identidad.
              </p>
              <p className="text-dark-text/70 leading-relaxed">
                Asimismo, le informamos de su derecho a presentar una reclamación ante la Agencia
                Española de Protección de Datos (
                <a
                  href="https://www.aepd.es"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-dark-text transition-colors"
                >
                  www.aepd.es
                </a>
                ) si considera que el tratamiento de sus datos no es conforme a la normativa vigente.
              </p>
            </div>
          </div>

          {/* Conservación de datos */}
          <div className="mb-8">
            <h2 className="font-display text-2xl text-dark-text mb-4">Conservación de datos</h2>
            <div className="space-y-4">
              <p className="text-dark-text/70 leading-relaxed">
                Los datos personales proporcionados se conservarán durante el tiempo necesario para
                cumplir con la finalidad para la que fueron recogidos y para determinar las posibles
                responsabilidades que se pudieran derivar de dicha finalidad.
              </p>
              <p className="text-dark-text/70 leading-relaxed">
                En particular, los datos derivados de operaciones inmobiliarias se conservarán
                durante los plazos legalmente establecidos, incluyendo:
              </p>
              <ul className="list-disc list-inside text-dark-text/70 leading-relaxed space-y-2 ml-4">
                <li>
                  Obligaciones fiscales: 4 años (Ley General Tributaria).
                </li>
                <li>
                  Prevención de blanqueo de capitales: 10 años desde la finalización de la relación
                  de negocio.
                </li>
                <li>
                  Datos de contacto comercial: hasta que el usuario revoque su consentimiento.
                </li>
              </ul>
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
