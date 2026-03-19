export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string; // HTML content
  author: string;
  publishedAt: string;
  updatedAt?: string;
  coverImage: string;
  tags: string[];
  readingTime: number; // minutes
  metaTitle: string;
  metaDescription: string;
  faqs?: { question: string; answer: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "blog-001",
    slug: "guia-comprar-vivienda-tenerife-2026",
    title: "Guía completa para comprar una vivienda en Tenerife en 2026",
    excerpt:
      "Todo lo que necesitas saber antes de comprar una propiedad en Tenerife: desde los trámites legales hasta los mejores municipios para invertir.",
    author: "M.J. Gestión Inmobiliaria",
    publishedAt: "2026-03-10",
    coverImage: "/images/blog/guia-comprar-tenerife.svg",
    tags: ["compra", "Tenerife", "guía", "inversión"],
    readingTime: 12,
    metaTitle:
      "Guía para comprar vivienda en Tenerife 2026 | Precios, trámites y consejos",
    metaDescription:
      "Descubre cómo comprar una vivienda en Tenerife en 2026. Precios por municipio, trámites legales, impuestos (IGIC), hipotecas y los mejores consejos de una inmobiliaria local con más de 20 años de experiencia.",
    content: `
<p>Tenerife es mucho más que un destino turístico: es uno de los lugares con mayor calidad de vida de España y Europa. Con un clima privilegiado durante todo el año, conexiones aéreas internacionales y un mercado inmobiliario en constante crecimiento, cada vez más personas deciden establecerse en la isla o invertir en propiedades aquí.</p>

<p>En <strong>M.J. Gestión Inmobiliaria y Financiera</strong>, llevamos más de 20 años ayudando a familias y profesionales a encontrar su hogar ideal en Tenerife. Esta guía resume todo lo que necesitas saber antes de dar el paso.</p>

<h2>¿Por qué comprar en Tenerife?</h2>

<p>Tenerife combina ventajas fiscales únicas con una calidad de vida excepcional:</p>

<ul>
<li><strong>Ventaja fiscal:</strong> Canarias aplica el IGIC (7 %) en lugar del IVA peninsular (21 %), lo que reduce significativamente los costes de compra de vivienda nueva.</li>
<li><strong>Clima privilegiado:</strong> Temperaturas medias entre 18 °C y 26 °C todo el año, ideal para vivir y para la revalorización de la propiedad.</li>
<li><strong>Conectividad:</strong> Los aeropuertos Tenerife Norte y Tenerife Sur conectan la isla con las principales capitales europeas.</li>
<li><strong>Crecimiento sostenido:</strong> El precio medio de la vivienda en Tenerife ha experimentado un crecimiento estable y sostenido en los últimos años, consolidándose como un mercado seguro.</li>
</ul>

<h2>Precios por zona: ¿dónde comprar?</h2>

<p>El precio varía considerablemente según el municipio y la zona:</p>

<ul>
<li><strong>Santa Cruz de Tenerife:</strong> La capital ofrece servicios completos, universidades, hospitales y centros comerciales. Precios entre 1.500 y 2.800 €/m².</li>
<li><strong>La Laguna:</strong> Ciudad universitaria y Patrimonio de la Humanidad. Ideal para familias. Precios similares a Santa Cruz.</li>
<li><strong>Zona sur (Adeje, Arona, Costa del Silencio):</strong> Muy demandada por turismo residencial y compradores extranjeros. Precios entre 2.000 y 4.500 €/m².</li>
<li><strong>Zona este (Güímar, Candelaria, Arafo):</strong> Excelente relación calidad-precio, entorno tranquilo y buena comunicación con la capital. Precios entre 1.200 y 2.200 €/m².</li>
<li><strong>Zona norte (Puerto de la Cruz, La Orotava, Icod):</strong> Paisajes verdes, tradición y precios más accesibles. Entre 1.000 y 2.500 €/m².</li>
</ul>

<h2>Pasos para comprar una vivienda en Tenerife</h2>

<h3>1. Define tu presupuesto</h3>
<p>Además del precio de la vivienda, contempla estos gastos adicionales (aproximadamente un 10-12 % del precio de compra):</p>
<ul>
<li><strong>Impuesto de Transmisiones Patrimoniales (ITP):</strong> 6,5 % en vivienda de segunda mano en Canarias.</li>
<li><strong>IGIC:</strong> 7 % en vivienda nueva (frente al 10 % de IVA en la península).</li>
<li><strong>Notaría y Registro:</strong> Entre 600 € y 1.500 € según el precio de la propiedad.</li>
<li><strong>Gestoría:</strong> Aproximadamente 300-500 €.</li>
</ul>

<h3>2. Busca asesoramiento profesional</h3>
<p>Contar con una inmobiliaria local experta marca la diferencia. En M.J. Gestión te acompañamos en todo el proceso: búsqueda personalizada, negociación, tramitación legal y postventa.</p>

<h3>3. Visita las propiedades</h3>
<p>Organizamos visitas presenciales y virtuales adaptadas a tu disponibilidad. Evaluamos el estado de la vivienda, la orientación, la comunidad y el entorno.</p>

<h3>4. Firma el contrato de arras</h3>
<p>Una vez elegida la vivienda, se firma un contrato de arras (normalmente un 10 % del precio) que reserva la propiedad mientras se formalizan los trámites.</p>

<h3>5. Formaliza ante notario</h3>
<p>La compraventa se escritura ante notario. Si necesitas financiación, gestionamos la hipoteca con las mejores condiciones gracias a nuestros acuerdos con entidades bancarias.</p>

<h2>Hipotecas en Canarias: lo que debes saber</h2>

<p>Los bancos suelen financiar hasta el 80 % del valor de tasación para residentes y entre el 60-70 % para no residentes. Los tipos de interés actuales en 2026 se sitúan entre el 2,5 % y el 3,5 % en tipo fijo.</p>

<p>En M.J. Gestión contamos con un <strong>departamento financiero</strong> propio que negocia directamente con los bancos para conseguirte las mejores condiciones posibles.</p>

<h2>Errores comunes al comprar en Tenerife</h2>

<ul>
<li><strong>No verificar cargas registrales:</strong> Siempre pide una nota simple actualizada del Registro de la Propiedad.</li>
<li><strong>No comprobar licencias:</strong> Especialmente en viviendas antiguas o en zonas rurales, verifica que la construcción tiene licencia.</li>
<li><strong>Comprar sin asesoramiento local:</strong> El mercado canario tiene particularidades fiscales y legales que un profesional local conoce en profundidad.</li>
<li><strong>No considerar gastos de comunidad:</strong> En urbanizaciones con piscina, jardines o ascensor, las cuotas de comunidad pueden ser significativas.</li>
</ul>

<h2>¿Por qué elegir M.J. Gestión Inmobiliaria?</h2>

<p>Con oficinas en <strong>Güímar</strong> y <strong>Santa Cruz de Tenerife</strong>, ofrecemos un servicio integral y cercano:</p>

<ul>
<li>Más de 20 años de experiencia en el mercado tinerfeño.</li>
<li>Conocimiento profundo de cada municipio y cada barrio.</li>
<li>Gestión financiera incluida: hipotecas, seguros y trámites.</li>
<li>Acompañamiento personalizado de principio a fin.</li>
<li>Transparencia total en honorarios y procedimientos.</li>
</ul>
`,
    faqs: [
      {
        question:
          "¿Cuánto cuesta comprar una vivienda en Tenerife en 2026?",
        answer:
          "El precio medio oscila entre 1.200 €/m² en la zona este (Güímar, Candelaria) y 4.500 €/m² en zonas turísticas del sur (Adeje, Costa Adeje). Santa Cruz y La Laguna se sitúan entre 1.500 y 2.800 €/m².",
      },
      {
        question:
          "¿Qué impuestos se pagan al comprar una vivienda en Canarias?",
        answer:
          "En vivienda nueva se paga el IGIC (7 %, muy inferior al 10 % de IVA peninsular). En vivienda de segunda mano, el Impuesto de Transmisiones Patrimoniales (ITP) es del 6,5 %. Además hay gastos de notaría, registro y gestoría.",
      },
      {
        question:
          "¿Es buen momento para invertir en Tenerife?",
        answer:
          "Sí. Tenerife ofrece una demanda creciente tanto residencial como turística, ventajas fiscales canarias, un clima que garantiza ocupación todo el año y una revalorización estable. Es uno de los mercados más seguros de España.",
      },
      {
        question:
          "¿Puedo comprar una vivienda en Tenerife siendo extranjero?",
        answer:
          "Sí, cualquier persona puede comprar una propiedad en Tenerife. Los extranjeros necesitan un NIE (Número de Identidad de Extranjero) y los bancos pueden financiar entre el 60-70 % del valor para no residentes.",
      },
      {
        question:
          "¿M.J. Gestión ayuda con la hipoteca?",
        answer:
          "Sí. Contamos con un departamento financiero que gestiona la solicitud de hipoteca con diferentes entidades bancarias para conseguir las mejores condiciones posibles para cada cliente.",
      },
    ],
  },
  {
    id: "blog-002",
    slug: "vender-piso-tenerife-rapido-mejor-precio",
    title: "Cómo vender tu piso en Tenerife rápido y al mejor precio",
    excerpt:
      "Consejos profesionales para vender tu vivienda en Tenerife de forma eficaz: valoración, preparación, marketing inmobiliario y negociación.",
    author: "M.J. Gestión Inmobiliaria",
    publishedAt: "2026-03-15",
    coverImage: "/images/blog/vender-piso-tenerife.svg",
    tags: ["venta", "Tenerife", "consejos", "valoración"],
    readingTime: 10,
    metaTitle:
      "Cómo vender tu piso en Tenerife rápido | Guía profesional 2026",
    metaDescription:
      "Aprende cómo vender tu piso en Tenerife al mejor precio y en el menor tiempo. Valoración gratuita, home staging, fotografía profesional y estrategia de marketing inmobiliario.",
    content: `
<p>Vender una vivienda en Tenerife es una decisión importante que requiere planificación y estrategia. Con el mercado inmobiliario canario en un momento positivo, es el momento ideal para obtener el máximo valor por tu propiedad — siempre que lo hagas bien.</p>

<p>En <strong>M.J. Gestión Inmobiliaria y Financiera</strong> hemos gestionado cientos de ventas con éxito. Estos son los pasos que seguimos con cada cliente para vender rápido y al mejor precio.</p>

<h2>1. Valoración profesional: el precio justo</h2>

<p>El error más común al vender es fijar un precio incorrecto. Un precio demasiado alto ahuyenta compradores; uno demasiado bajo supone perder dinero.</p>

<p>Nuestra <strong>valoración gratuita</strong> tiene en cuenta:</p>
<ul>
<li>Precio de mercado de propiedades similares en la zona.</li>
<li>Estado de conservación y antigüedad del inmueble.</li>
<li>Ubicación exacta: orientación, planta, vistas, accesibilidad.</li>
<li>Extras: garaje, trastero, terraza, piscina comunitaria.</li>
<li>Tendencias del mercado local y demanda actual.</li>
</ul>

<h2>2. Preparación de la vivienda</h2>

<h3>Home staging: vende emociones</h3>
<p>Las viviendas preparadas con home staging se venden hasta un 30 % más rápido. No se trata de reformar, sino de presentar la propiedad de forma atractiva:</p>
<ul>
<li>Despersonaliza los espacios: retira fotos familiares y objetos muy personales.</li>
<li>Limpieza profunda y orden impecable.</li>
<li>Iluminación natural: abre cortinas, limpia cristales.</li>
<li>Pequeños detalles: plantas, textiles nuevos, aromas agradables.</li>
</ul>

<h3>Documentación en regla</h3>
<p>Antes de poner tu vivienda a la venta, asegúrate de tener:</p>
<ul>
<li>Nota simple actualizada del Registro de la Propiedad.</li>
<li>Certificado de eficiencia energética (obligatorio por ley).</li>
<li>Último recibo del IBI.</li>
<li>Certificado de estar al corriente de pagos de la comunidad.</li>
<li>Escritura de propiedad.</li>
</ul>

<h2>3. Marketing inmobiliario profesional</h2>

<p>La visibilidad es clave. En M.J. Gestión utilizamos una estrategia multicanal:</p>

<ul>
<li><strong>Fotografía profesional:</strong> Imágenes de alta calidad que destacan los mejores ángulos de tu vivienda.</li>
<li><strong>Publicación en portales:</strong> Tu propiedad aparece en Idealista, Fotocasa, pisos.com y nuestra propia web.</li>
<li><strong>Redes sociales:</strong> Campañas segmentadas en Facebook e Instagram para llegar a compradores potenciales.</li>
<li><strong>Base de datos propia:</strong> Contactamos directamente con compradores que buscan propiedades como la tuya.</li>
<li><strong>Cartelería y visibilidad local:</strong> Presencia en nuestras oficinas de Güímar y Santa Cruz.</li>
</ul>

<h2>4. Gestión de visitas</h2>

<p>Organizamos las visitas de forma profesional, filtrando previamente a los interesados para asegurarnos de que son compradores reales y cualificados. Cada visita se coordina contigo para minimizar molestias.</p>

<h2>5. Negociación y cierre</h2>

<p>Nuestro equipo negocia en tu nombre para proteger tus intereses:</p>
<ul>
<li>Evaluamos cada oferta y te asesoramos sobre su idoneidad.</li>
<li>Redactamos el contrato de arras con todas las garantías legales.</li>
<li>Coordinamos la firma ante notario.</li>
<li>Gestionamos la cancelación de hipoteca si la hubiera.</li>
</ul>

<h2>Gastos de vender una vivienda en Canarias</h2>

<p>Como vendedor, debes contemplar:</p>
<ul>
<li><strong>Plusvalía municipal:</strong> Impuesto sobre el incremento del valor del suelo. Varía según el municipio y los años de propiedad.</li>
<li><strong>IRPF por ganancia patrimonial:</strong> Entre el 19 % y el 26 % sobre la ganancia obtenida (precio de venta menos precio de compra y gastos).</li>
<li><strong>Certificado energético:</strong> Entre 80 € y 150 €.</li>
<li><strong>Cancelación registral de hipoteca:</strong> Si procede, entre 500 € y 1.000 €.</li>
</ul>

<h2>¿Cuánto tarda en venderse un piso en Tenerife?</h2>

<p>Con una estrategia profesional, una vivienda bien valorada y preparada se vende en un plazo medio de <strong>2 a 4 meses</strong>. Las propiedades en zonas de alta demanda (sur de Tenerife, Santa Cruz centro) pueden venderse incluso en semanas.</p>

<h2>Vende con M.J. Gestión: sin preocupaciones</h2>

<p>Nuestro compromiso es claro: gestionar la venta de tu propiedad de principio a fin, con transparencia, profesionalidad y la cercanía de una inmobiliaria local que conoce cada rincón de Tenerife.</p>

<p><strong>Solicita tu valoración gratuita</strong> y descubre cuánto vale tu vivienda en el mercado actual.</p>
`,
    faqs: [
      {
        question: "¿Cuánto tarda en venderse un piso en Tenerife?",
        answer:
          "Con una estrategia profesional de marketing y una valoración adecuada, el plazo medio es de 2 a 4 meses. Propiedades en zonas de alta demanda pueden venderse en semanas.",
      },
      {
        question:
          "¿Qué documentos necesito para vender mi vivienda en Canarias?",
        answer:
          "Necesitas la nota simple del Registro, certificado de eficiencia energética, último recibo del IBI, certificado de comunidad al corriente de pagos y la escritura de propiedad.",
      },
      {
        question: "¿Cuánto cuesta vender una vivienda en Tenerife?",
        answer:
          "Los principales gastos son la plusvalía municipal, el IRPF sobre la ganancia patrimonial (19-26 %), el certificado energético (80-150 €) y, si procede, la cancelación registral de la hipoteca.",
      },
      {
        question: "¿M.J. Gestión hace valoraciones gratuitas?",
        answer:
          "Sí, ofrecemos valoraciones completamente gratuitas y sin compromiso. Analizamos tu propiedad teniendo en cuenta el mercado actual, la ubicación, el estado de conservación y los extras.",
      },
    ],
  },
  {
    id: "blog-003",
    slug: "invertir-inmuebles-canarias-ventajas-fiscales",
    title:
      "Invertir en inmuebles en Canarias: ventajas fiscales y oportunidades en 2026",
    excerpt:
      "Canarias ofrece un régimen fiscal único en Europa. Descubre por qué invertir en propiedades en las islas es una de las mejores decisiones financieras.",
    author: "M.J. Gestión Inmobiliaria",
    publishedAt: "2026-03-18",
    coverImage: "/images/blog/invertir-canarias.svg",
    tags: ["inversión", "Canarias", "fiscalidad", "rentabilidad"],
    readingTime: 9,
    metaTitle:
      "Invertir en inmuebles en Canarias 2026 | Ventajas fiscales y rentabilidad",
    metaDescription:
      "Descubre las ventajas fiscales de invertir en inmuebles en Canarias: IGIC reducido, ZEC, RIC y una rentabilidad bruta del 5-8 %. Guía de inversión inmobiliaria en Tenerife.",
    content: `
<p>Canarias no es solo sol, playa y naturaleza. El archipiélago cuenta con un <strong>régimen fiscal especial</strong> único en la Unión Europea que convierte la inversión inmobiliaria en una oportunidad excepcional, tanto para residentes como para inversores internacionales.</p>

<p>En <strong>M.J. Gestión Inmobiliaria y Financiera</strong>, combinamos nuestro conocimiento del mercado local con un departamento financiero propio para asesorarte en cada paso de tu inversión.</p>

<h2>El Régimen Económico y Fiscal de Canarias (REF)</h2>

<p>El REF es el marco fiscal diferenciado que se aplica en Canarias. Estas son las ventajas más relevantes para la inversión inmobiliaria:</p>

<h3>IGIC: el IVA canario, mucho más bajo</h3>
<p>Canarias no aplica IVA sino <strong>IGIC (Impuesto General Indirecto Canario)</strong> al tipo general del 7 %, frente al 21 % del IVA peninsular. En vivienda nueva, esto supone un ahorro de miles de euros en la compra.</p>

<h3>Reserva para Inversiones en Canarias (RIC)</h3>
<p>Las empresas y autónomos pueden destinar hasta el 90 % de sus beneficios no distribuidos a la <strong>RIC</strong>, reduciéndose la base imponible del Impuesto sobre Sociedades o del IRPF. Estos fondos pueden invertirse en la adquisición de inmuebles para actividad económica.</p>

<h3>Zona Especial Canaria (ZEC)</h3>
<p>Las empresas inscritas en la ZEC tributan a un tipo reducido del <strong>4 % en el Impuesto sobre Sociedades</strong> (frente al 25 % general). Esto beneficia especialmente a empresas del sector inmobiliario y de servicios que operen desde las islas.</p>

<h3>Bonificación en el Impuesto sobre Transmisiones</h3>
<p>El ITP en Canarias es del 6,5 % (frente al 6-10 % de otras comunidades autónomas), lo que abarata la compra de vivienda de segunda mano.</p>

<h2>Rentabilidad de la inversión inmobiliaria en Tenerife</h2>

<p>Tenerife ofrece una de las mejores relaciones rentabilidad-riesgo del mercado español:</p>

<ul>
<li><strong>Alquiler residencial:</strong> Rentabilidad bruta media del 5-6 % anual.</li>
<li><strong>Alquiler vacacional:</strong> Rentabilidad bruta del 6-8 % en zonas turísticas, con ocupaciones medias superiores al 75 %.</li>
<li><strong>Revalorización:</strong> El precio de la vivienda en Tenerife ha crecido de forma sostenida, con incrementos medios del 4-6 % anual en los últimos años.</li>
</ul>

<h2>¿Dónde invertir en Tenerife?</h2>

<h3>Para alquiler vacacional</h3>
<p>Las zonas sur y suroeste son las más demandadas: <strong>Costa Adeje, Playa de las Américas, Los Cristianos, Golf del Sur</strong>. La demanda turística es constante todo el año gracias al clima.</p>

<h3>Para alquiler residencial</h3>
<p><strong>Santa Cruz de Tenerife y La Laguna</strong> concentran la mayor demanda de alquiler residencial. También están creciendo municipios como <strong>Güímar, Candelaria y El Rosario</strong>, donde la relación calidad-precio es excelente.</p>

<h3>Para revalorización a largo plazo</h3>
<p>Las zonas en desarrollo urbanístico o con proyectos de infraestructuras (nuevas carreteras, tranvía, centros comerciales) ofrecen mayor potencial de revalorización. Nuestro equipo te asesora sobre las oportunidades más prometedoras.</p>

<h2>Tipos de inversión inmobiliaria</h2>

<ul>
<li><strong>Vivienda para alquilar:</strong> La opción más clásica. Ingresos mensuales estables con posibilidad de revalorización.</li>
<li><strong>Local comercial:</strong> Mayor rentabilidad potencial (7-10 %) pero también mayor riesgo de desocupación.</li>
<li><strong>Terreno o solar:</strong> Inversión a largo plazo con potencial de desarrollo urbanístico.</li>
<li><strong>Edificio completo:</strong> Para inversores con mayor capital. Permite diversificar el riesgo con múltiples inquilinos.</li>
</ul>

<h2>Gestión integral de tu inversión</h2>

<p>En M.J. Gestión no solo te ayudamos a encontrar la propiedad ideal para invertir. Nuestros servicios incluyen:</p>

<ul>
<li><strong>Análisis de rentabilidad:</strong> Estudio detallado del retorno esperado según la zona y tipo de propiedad.</li>
<li><strong>Gestión financiera:</strong> Tramitación de hipotecas, optimización fiscal y asesoramiento sobre la RIC.</li>
<li><strong>Gestión de alquileres:</strong> Búsqueda de inquilinos, redacción de contratos y seguimiento de pagos.</li>
<li><strong>Mantenimiento:</strong> Coordinación de reparaciones y reformas necesarias.</li>
</ul>

<p>Si estás pensando en invertir en el mercado inmobiliario canario, <strong>contacta con nosotras</strong> y te preparamos un estudio personalizado sin compromiso.</p>
`,
    faqs: [
      {
        question:
          "¿Cuál es la rentabilidad de alquilar una vivienda en Tenerife?",
        answer:
          "La rentabilidad bruta media del alquiler residencial en Tenerife es del 5-6 % anual. En alquiler vacacional en zonas turísticas (sur de la isla), puede alcanzar el 6-8 % con ocupaciones superiores al 75 %.",
      },
      {
        question:
          "¿Qué ventajas fiscales tiene invertir en Canarias?",
        answer:
          "Canarias cuenta con el IGIC al 7 % (frente al 21 % de IVA), la Reserva para Inversiones en Canarias (RIC) que permite reducir la base imponible, la ZEC con un tipo del 4 % en Sociedades, y un ITP del 6,5 % en vivienda usada.",
      },
      {
        question:
          "¿Es mejor invertir en el sur o en el norte de Tenerife?",
        answer:
          "El sur es ideal para alquiler vacacional por la demanda turística constante. El norte y la zona metropolitana (Santa Cruz, La Laguna) son mejores para alquiler residencial. La zona este (Güímar, Candelaria) ofrece la mejor relación calidad-precio para inversión a largo plazo.",
      },
      {
        question: "¿Qué es la RIC y cómo me beneficia?",
        answer:
          "La Reserva para Inversiones en Canarias (RIC) permite a empresas y autónomos destinar hasta el 90 % de sus beneficios no distribuidos a inversiones, reduciéndose la base imponible. Los fondos pueden invertirse en la adquisición de inmuebles para actividad económica.",
      },
    ],
  },
];
