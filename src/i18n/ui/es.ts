export const es = {
  /** El nombre de este idioma, en este idioma. */
  localeName: 'Español',

  /** Descripción breve del sitio, usada en datos estructurados y etiquetas meta. */
  tagline: 'Calculadoras financieras que muestran sus cuentas',
  description:
    'Calculadoras financieras gratuitas para el pago de hipotecas, para comparar alquiler y compra y para el interés compuesto. Se muestra cada fórmula, cada supuesto te corresponde a ti, y ninguna página te dice qué hacer con el resultado.',

  author: {
    role: 'Autor',
    bio: 'Trabaja en infraestructura de TI —nubes, CI/CD, infraestructura como código—, donde un cambio que no se puede verificar no llega a producción. Mantener las nubes en orden y los pipelines de entrega rápidos es el trabajo del día a día; el mismo criterio recorre todo este sitio. La aritmética vive en un solo sitio, las fórmulas están cubiertas por pruebas unitarias que las contrastan con cifras de préstamos publicadas, y toda cifra externa lleva su fuente y la fecha en que se consultó. Escribe las guías y mantiene el motor de cálculo.',
  },

  reviewer: {
    role: 'Revisora financiera',
    bio: 'Lee la parte financiera de una guía antes de publicarla: las cifras, las suposiciones que hay detrás y las fuentes de donde salen. El autor construye el motor de cálculo; la revisora mira el resultado desde el otro lado, el lado de alguien que trata con dinero y no con código. Su nombre aparece solo en las guías que revisó.',
  },

  nav: {
    tools: 'Herramientas',
    guides: 'Guías',
    sources: 'Fuentes',
    about: 'Acerca de',
  },

  footer: {
    taglineNote: 'Cada fórmula está escrita, cada supuesto te corresponde a ti.',
    calculatorsHeading: 'Calculadoras',
    siteHeading: 'Sitio',
    calculators: {
      'mortgage-payment': 'Pago de hipoteca',
      'amortization-calculator': 'Tabla de amortización',
      'rent-vs-buy': 'Alquiler o compra',
      'compound-interest': 'Interés compuesto',
      'net-pay': 'Salario neto',
      'income-tax': 'Impuesto federal sobre la renta',
      'debt-payoff': 'Amortización de deudas',
      'debt-snowball': 'Bola de nieve',
      'debt-avalanche': 'Avalancha',
    },
    links: {
      guides: 'Guías',
      sources: 'Fuentes',
      'editorial-team': 'Equipo editorial',
      about: 'Acerca de',
      contact: 'Contacto',
      privacy: 'Privacidad',
      terms: 'Términos',
    },
    cookieSettings: 'Configuración de cookies',
    note:
      '{name} publica cálculos y explicaciones, no asesoramiento financiero. Las herramientas muestran la aritmética que hay detrás de una cifra y los supuestos que hay detrás de la aritmética. No evalúan tu situación ni recomiendan una vía de acción. Toda cifra que produce una herramienta depende de los datos que introduces: lee los supuestos antes de basarte en algún resultado. © {founded}–{year} {name}.',
  },

  /** Cadenas que aparecen en más de una página. */
  ui: {
    skipToContent: 'Ir al contenido',
    home: 'Inicio',
    breadcrumb: 'Ruta de navegación',
    primaryNav: 'Principal',
    lastChecked: 'Última comprobación',
    by: 'Por',
    whereNumbersComeFrom: 'De dónde salen los números',
    minRead: '{n} min de lectura',
    guidesCount: (n: number) => `${n} ${n === 1 ? 'guía' : 'guías'}`,
    calculate: 'Calcular',
    open: 'Abrir',
    allGuides: 'Todas las guías →',
    readTheGuide: 'Leer la guía',
    guidesThatGoDeeper: 'Guías que profundizan',
    commonQuestions: 'Preguntas frecuentes',
    howThisIsCalculated: 'Cómo se calcula esto',
    whatThisCalculatorDoesNotDo: 'Qué no hace esta calculadora',
    sources: 'Fuentes',
    sourcesNote: 'Estas son las fuentes primarias detrás de las cifras y el método de esta guía.',
    calculatorsBehindThisGuide: 'Calculadoras detrás de esta guía',
    relatedGuides: 'Más guías sobre el tema',
    relatedCalculators: 'Otras calculadoras',
    published: 'Publicado',
    lastReviewed: 'Última revisión',
    reviewedBy: 'Revisado por',
    language: 'Idioma',
    languageSuggest: 'Esta página también está disponible en español.',
    languageSuggestSwitch: 'Ver en español',
    languageSuggestDismiss: 'Cerrar',
    switchTheme: 'Cambiar el tema',
    switchToLight: 'Cambiar al tema claro',
    switchToDark: 'Cambiar al tema oscuro',
    /*
      Se muestra bajo un campo que el sitio rellenó a partir de la región de
      la que procede la petición. El estado es un valor por defecto, no un
      hecho sobre quien lee, y la frase lo dice.
    */
    detectedFromIp:
      'El estado se detecta a partir de tu dirección IP y es aproximado: una VPN, un proxy o una red móvil pueden señalarlo al estado equivocado. El campo se puede seguir editando.',
  },

  newsletter: {
    emailAddress: 'Correo electrónico',
    note: 'Puedes darte de baja con un clic desde cualquier envío. La dirección solo se usa para esta carta.',
    placeholder: 'you@example.com',
    subscribe: 'Suscribirse',
  },

  home: {
    title: 'Calccents — calculadoras financieras con fórmulas',
    description:
      'Calculadoras financieras gratis: hipoteca, alquiler o compra, interés compuesto, salario neto, impuesto federal y deudas. Cada fórmula a la vista.',
    socialDescription:
      'Calculadoras gratis de hipoteca, alquiler, interés, salario, impuestos y deudas. Con cada fórmula.',
    eyebrow: 'Calculadoras financieras',
    heading: 'Conoce la cifra antes de decidir',
    lede: 'Calccents reúne nueve calculadoras financieras gratuitas —pago de hipoteca, tabla de amortización, alquilar o comprar, interés compuesto, salario neto, impuesto federal sobre la renta, pago de deudas, bola de nieve y avalancha— y guías que explican la aritmética que hay detrás. Cada fórmula está escrita, cada supuesto te corresponde a ti y ninguna página te dice qué hacer con el resultado.',
    cta: 'Ver las calculadoras',
    calculatorsEyebrow: 'Las calculadoras',
    calculatorsHeading: '¿Qué calculadoras hay en el sitio?',
    workHeading: '¿Cómo muestra cada cifra sus cuentas?',
    workPoints: [
      'La fórmula está junto a la respuesta, en lenguaje claro y en símbolos.',
      'Cada número que viene de algún sitio lleva su fuente y su fecha.',
      'Cada herramienta dice lo que no hace, con las mismas palabras, justo debajo del resultado.',
    ],
    workLink: 'Cómo está construido el sitio →',
    sampleMonthlyPayment: 'Pago mensual',
    samplePrincipalAndInterest: 'Capital e intereses',
    samplePropertyTax: 'Impuesto sobre la propiedad',
    sampleTotalInterest: 'Intereses totales',
    calcTitle: 'Pruébelo: la cuota mensual de una hipoteca',
    calcHomePrice: 'Precio de la vivienda',
    calcDown: 'Entrada',
    calcRate: 'Tipo de interés',
    calcTerm: 'Plazo',
    calcYears: '{n} años',
    calcMonthly: 'Capital e intereses al mes',
    calcLoan: 'Importe del préstamo',
    calcTotalInterest: 'Intereses totales',
    calcOpen: 'Abrir la calculadora completa',
    calcNote: 'Solo capital e intereses. El impuesto sobre la propiedad, el seguro y la HOA están en la calculadora completa.',
    statCalculators: 'calculadoras',
    statGuides: 'guías con los cálculos a la vista',
    statLanguages: 'idiomas',
    statSignups: 'registros para usar cualquiera',
    guidesEyebrow: 'Guías',
    guidesHeading: '¿Qué explican las guías?',
    newsletterHeading: '¿Quieres recibir los cálculos en tu correo?',
    newsletterLede:
      'Una carta corta cuando sale una calculadora nueva o cuando se revisa una existente.',
    tldrLabel: 'En resumen:',
    faqHeading: '¿Qué preguntan más los lectores?',
    faq: [
      {
        q: '¿Qué es Calccents?',
        a: 'Calccents es un sitio gratuito con nueve calculadoras financieras (pago de hipoteca, tabla de amortización, alquilar o comprar, interés compuesto, salario neto, impuesto federal sobre la renta, pago de deudas, bola de nieve y avalancha) y guías que explican la aritmética que hay detrás. Cada herramienta muestra su fórmula, sus supuestos y sus fuentes.',
      },
      {
        q: '¿Las calculadoras cuestan algo o piden una cuenta?',
        a: 'No. Todas las calculadoras y guías son gratuitas, sin registro y sin cuenta. El sitio se financia con publicidad, y los números que escribes en una calculadora se quedan en tu navegador.',
      },
      {
        q: '¿Calccents da asesoramiento financiero?',
        a: 'No. El sitio publica cálculos y explicaciones, no recomendaciones. Una herramienta muestra la aritmética detrás de una cifra y los supuestos detrás de la aritmética; no evalúa tu situación ni te dice qué opción elegir.',
      },
      {
        q: '¿De dónde salen los números?',
        a: 'Cada fórmula aparece escrita junto a su resultado, y cada cifra que viene de fuera del sitio, como un tramo de impuestos o un tipo de interés, lleva su fuente primaria y la fecha en que se comprobó. La página de fuentes las reúne todas.',
      },
      {
        q: '¿Quién escribe y revisa las guías?',
        a: 'Cada guía indica su autor, la fecha de publicación y la fecha de la última revisión; si la guía pasó por una revisión financiera, también figura quién la revisó. La página del equipo editorial explica quién hace qué.',
      },
    ],
  },

  illustration: {
    mortgagePayment:
      'Un saldo de hipoteca que baja con el tiempo, con los intereses pagados al lado',
    rentVsBuy:
      'Dos líneas que se cruzan: el coste de alquilar frente al coste de ser propietario',
    compoundInterest:
      'Un saldo que sube cada vez más rápido a medida que se capitalizan los intereses',
    netPay:
      'Una barra de salario bruto partida entre el salario neto y las deducciones que se le restan',
    incomeTax:
      'Una pila de tramos fiscales, cada uno más ancho que el de arriba',
    debtPayoff:
      'Dos juegos de barras, uno por cada orden en el que se pueden saldar las deudas',
    amortizationSchedule: 'Un saldo de préstamo que baja con el tiempo, con los intereses y el capital al lado',
    debtSnowball: 'Cuatro saldos en fila, con el más pequeño destacado primero',
    debtAvalanche: 'Cuatro saldos en fila, con el más caro destacado primero',
  },

  heroVisual: {
    label: 'Pago mensual',
    caption: 'Un ejemplo resuelto, dibujado tal como lo dibuja la calculadora.',
  },

  chart: {
    months: 'Meses',
    years: 'Años',
    start: 'Ahora',
    end: 'Fin',
    empty: 'El gráfico se rellena en cuanto hay una cifra que dibujar.',
  },

  toolsIndex: {
    title: 'Calculadoras financieras gratuitas',
    description:
      'Nueve calculadoras gratuitas: hipoteca, amortización, alquiler o compra, interés compuesto, sueldo neto, impuestos y deudas. Cada una muestra su fórmula.',
    heading: 'Calculadoras financieras gratuitas',
    lede: 'Cada calculadora muestra la fórmula que usa, enumera los supuestos que hay detrás del resultado y dice con claridad lo que no hace. Ningún resultado pide una dirección de correo ni una cuenta.',
    whatTheseAre: 'Qué son estas herramientas',
    whatTheseAreBody: [
      'Son herramientas aritméticas. Toman los números que introduces, aplican una fórmula publicada y devuelven el resultado con la cuenta adjunta. Una calculadora de hipotecas de este sitio no conoce tu historial crediticio, tus ingresos ni qué entidad ofrece qué esta semana, y no lo adivina.',
      'La razón es sencilla: una cifra que puedes comprobar vale más que una cifra que eligió otra persona por ti. Cada herramienta de aquí muestra la fórmula en símbolos, enlaza con las fuentes primarias que hay detrás del método e incluye una fecha de revisión para que veas cuándo se comprobó por última vez.',
    ],
  },

  guidesIndex: {
    title: 'Guías',
    description:
      '{guides} sobre hipotecas, alquilar o comprar, interés compuesto, sueldo, impuesto sobre la renta y deudas, cada una con su fórmula, sus supuestos y sus fuentes.',
    heading: 'Guías',
    lede: 'Explicaciones a fondo de la aritmética y de los supuestos que hay detrás de las calculadoras. Cada guía muestra la fórmula, enlaza con las fuentes primarias e incluye una fecha de revisión.',
    missingHeading: '¿Falta algo?',
    missingBody:
      'Las guías se escriben en torno a la aritmética que a los lectores les cuesta más seguir. Si aquí no se cubre un concepto financiero, dinos cuál es y qué parte te resulta confusa.',
    suggestTopic: 'Sugerir un tema',
    groups: {
      home: 'Vivienda e hipotecas',
      money: 'Sueldo, impuestos y deudas',
      renting: 'Alquiler y propiedad',
      investing: 'Inversión',
    },
  },

  guide: {
    sourcesTitle: 'Fuentes',
    sourcesNote: 'Estas son las fuentes primarias detrás de las cifras y el método de esta guía.',
  },

  about: {
    title: 'Acerca de',
    description:
      'Qué es este sitio, cómo está construido y las reglas que sigue para que cada cifra de aquí pueda comprobarse.',
    heading: 'Acerca de {name}',
    lede: '{name} publica calculadoras financieras y las explicaciones que hay detrás de ellas. Es un sitio pequeño con un propósito concreto: producir una cifra que puedas comprobar y mostrarte la cuenta que la produjo.',
    isHeading: 'Qué es este sitio',
    isBody: [
      'Nueve calculadoras, {guides} y las fuentes primarias en las que se basan. Las calculadoras toman los números que introduces y aplican una fórmula publicada: la fórmula de amortización de una hipoteca y de un préstamo, una comparación de efectivo mes a mes entre alquiler y compra, la fórmula del interés compuesto para un saldo de ahorro y los cálculos de pago de deudas en cualquiera de los dos órdenes, impuesto sobre la renta y salario neto.',
      'El sitio se financia con publicidad gráfica, y eso condiciona cómo está construido. Las páginas cargan rápido y llevan poco JavaScript, así que una calculadora responde igual de rápido en un teléfono viejo que en un ordenador. Ninguna calculadora pide una dirección de correo, y ningún resultado está bloqueado.',
    ],
    isNotHeading: 'Qué no es este sitio',
    isNotBody: [
      'No es un intermediario financiero, no acepta solicitudes y no cobra comisión a nadie por hacer clic en nada. No hay espacios patrocinados, ni enlaces de afiliado, ni formularios de captación. La publicidad es publicidad gráfica y nada más, lo que significa que lo único que paga la visita de un lector es su atención.',
      'Ninguna herramienta de aquí evalúa tus circunstancias. Una calculadora de hipotecas que devolviera «aporta el 20 %» estaría equivocada la mayoría de las veces, porque la respuesta correcta depende de cosas que la página no puede ver: tus otros ahorros, tu trabajo, tu tolerancia a un mal mes. Así que cada herramienta calcula y ahí se detiene.',
    ],
    rulesHeading: 'Las reglas que sigue el sitio',
    rules: [
      {
        label: 'Cada herramienta declara sus límites.',
        body: 'Bajo cada resultado hay un bloque que enumera lo que la herramienta no hace, con las mismas palabras en todas las páginas.',
      },
      {
        label: 'Cada cifra que viene de algún sitio tiene una fuente.',
        body: 'Las guías enlazan con la fuente primaria e incluyen la fecha en que se leyó el dato. La aritmética del propio sitio se muestra completa.',
      },
      {
        label: 'Cada página incluye una fecha de revisión.',
        body: 'Una guía que lleva mucho sin revisarse lo dice.',
      },
      {
        label: 'Borradores de IA, revisión humana.',
        body: 'Las herramientas de redacción ayudan con las palabras. Cada página publicada la ha leído una persona que ha comprobado la aritmética, las unidades y las afirmaciones.',
      },
    ],
    whoHeading: 'Quién lo lleva',
    whoBody:
      '{name}. {bio} {reviewerName} lee la parte financiera de las guías antes de publicarlas. La {whoEditorialLink} expone lo que comprueba la revisión antes de publicar una página, y {whoCodeLink}: las fórmulas, las pruebas unitarias y las comprobaciones que bloquean una publicación con una página rota.',
    whoEditorialLink: 'página editorial',
    whoCodeLink: 'el código es público',
    howHeading: 'Cómo funcionan las calculadoras',
    howBody:
      'La aritmética se ejecuta en tu navegador. No hay ningún servidor que reciba los números que escribes, y nada de un cálculo se envía a nadie. Las fórmulas se implementan una sola vez, en un solo sitio, y están cubiertas por pruebas unitarias que las contrastan con cifras de préstamos publicadas y conocidas y con los invariantes que exige la matemática: que un cuadro de amortización sume la cantidad prestada, que un préstamo cierre exactamente en cero, que un saldo sin intereses crezca solo con los depósitos.',
    correctionsHeading: 'Correcciones',
    correctionsBody:
      'Si una cifra está mal, un enlace de fuente está roto o una página se contradice, eso es un defecto y el sitio lo corrige. La {contactLink} explica cómo comunicarlo, y cada corrección se traduce en una fecha de revisión nueva y no en una edición silenciosa.',
    contactLink: 'página de contacto',
  },

  contact: {
    title: 'Contacto',
    emailLine: 'Correo {email}.',
    description:
      'Cómo ponerse en contacto con el sitio por una cifra incorrecta, un enlace roto, un tema que falta o un problema con la publicidad.',
    heading: 'Contacto',
    lede: 'Una sola dirección, leída por una persona. Las respuestas tardan unos días, normalmente más durante las primeras semanas tras la publicación de una página.',
    worthHeading: 'Motivos para escribir',
    worth: [
      {
        label: 'Una cifra incorrecta.',
        body: 'Si una cifra de una página no coincide con tu propio cálculo, envía los datos que usaste y la cifra que obtuviste. Eso es un defecto y se revisará.',
      },
      {
        label: 'Un enlace de fuente roto o muerto.',
        body: 'Las fuentes se comprueban con periodicidad, pero un enlace puede estropearse entre comprobaciones.',
      },
      {
        label: 'Un tema que falta.',
        body: 'Las guías se escriben en torno a la aritmética más difícil, así que un hueco suele ser un hueco en esa aritmética.',
      },
      {
        label: 'Un problema con la publicidad.',
        body: 'Un anuncio que engaña, rompe la página o tapa contenido merece ser comunicado. El sitio se financia con publicidad gráfica, así que este tipo de aviso se toma en serio.',
      },
    ],
    nextHeading: 'Qué pasa después',
    nextBody:
      'Una cifra comunicada se contrasta con la fuente, y la página cambia si la cifra estaba mal. La fecha de revisión de la página se mueve cuando se comprueba el contenido, haya cambiado algo o no, de modo que la fecha indica cuándo leyó la página una persona por última vez.',
  },

  /**
   * El formulario de contacto.
   *
   * Los estados se identifican por clave y no por orden: el script elige
   * uno por clave, y la página lleva todos.
   */
  contactForm: {
    heading: 'Escribir un mensaje',
    lede: 'El formulario envía el mensaje a quien lee este sitio, y la respuesta va a la dirección que escribas.',
    nameLabel: 'Tu nombre',
    emailLabel: 'Tu correo electrónico',
    subjectLabel: 'De qué trata',
    messageLabel: 'Tu mensaje',
    submit: 'Enviar el mensaje',
    note: 'El mensaje se envía por correo y lo lee una persona.',
    statuses: [
      { key: 'sent', text: 'El mensaje está enviado. La respuesta llega a la dirección que escribiste.' },
      { key: 'email', text: 'Esa dirección de correo no parece completa. Revísala y envía el mensaje otra vez.' },
      { key: 'fields', text: 'Todos los campos necesitan algo escrito.' },
      { key: 'rate', text: 'Desde esa dirección se han enviado varios mensajes en poco tiempo. Espera un minuto y envíalo de nuevo.' },
      { key: 'failed', text: 'El mensaje no ha salido. Escribe a la dirección de arriba.' },
    ],
  },

  sourcesPage: {
    title: 'Fuentes',
    description:
      'Todas las fuentes primarias en las que se apoya este sitio para sus cifras y sus métodos, y el motivo de que cada una esté aquí.',
    heading: 'Fuentes',
    lede: 'Cada cifra de este sitio procede de una de las organizaciones siguientes o de una aritmética que el sitio muestra completa. No se cita nada de una entrada de blog, de un resumen o de una reformulación secundaria.',
    whyHeading: 'Por qué existe una lista de fuentes',
    whyBody: [
      'Una cifra sin fuente es una afirmación. Estas páginas están escritas para quienes quieren comprobar la aritmética por su cuenta, y eso solo funciona si los datos originales están a un clic. Por eso cada guía lleva su propia lista de fuentes, y esta página es el índice de todas ellas.',
      'La regla que sigue el sitio es estrecha a propósito: organismos públicos, el regulador de valores, el banco central y las empresas de hipotecas patrocinadas por el gobierno (GSE). Cuando una cifra procede de una encuesta comercial, la página lo dice y nombra la encuesta.',
    ],
    howHeading: 'Cómo se usan las fuentes',
    how: [
      {
        label: 'Métodos y fórmulas',
        body: 'provienen del organismo que publica el método. La fórmula de amortización está expuesta en la guía propia del CFPB; las reglas de frecuencia de capitalización proceden del glosario de la SEC; los umbrales fiscales proceden del ajuste anual por inflación del IRS.',
      },
      {
        label: 'Estadísticas publicadas',
        body: 'provienen del organismo estadístico que las elaboró, junto con la fecha en que se leyó la cifra.',
      },
      {
        label: 'Tipos de mercado',
        body: 'provienen de la encuesta que los publica, y la página lleva su fecha, porque un tipo de otro mes es otra cifra.',
      },
      {
        label: 'Cifras por estado',
        body: 'provienen de la Tax Foundation, que compila los brackets del impuesto sobre la renta a partir de las leyes y los formularios de cada estado, y los tipos del impuesto sobre la propiedad a partir de la American Community Survey que publica. Las tablas de head of household, la deducción del impuesto federal pagado y los créditos estatales vienen de las declaraciones y las instrucciones de los propios estados.',
      },
    ],
    sources: [
      {
        label: 'Consumer Financial Protection Bureau (CFPB) — hipotecas, crédito al consumo',
        url: 'https://www.consumerfinance.gov/',
      },
      {
        label: 'Internal Revenue Service (IRS) — brackets fiscales, ajustes por inflación, reglas de jubilación',
        url: 'https://www.irs.gov/',
      },
      {
        label: 'Social Security Administration (SSA) — tipos de las cargas sociales, base imponible, límite anual',
        url: 'https://www.ssa.gov/',
      },
      {
        label: 'Freddie Mac — Encuesta sobre el mercado hipotecario primario',
        url: 'https://www.freddiemac.com/pmms',
      },
      {
        label: 'Fannie Mae — investigación y comentarios de mercado',
        url: 'https://www.fanniemae.com/research-and-insights',
      },
      {
        label: 'Department of Housing and Urban Development (HUD) — FHA, HECM, vivienda justa',
        url: 'https://www.hud.gov/',
      },
      {
        label: 'Bureau of Labor Statistics (BLS) — Índice de precios al consumidor',
        url: 'https://www.bls.gov/cpi/',
      },
      {
        label: 'Federal Reserve Board — datos de tipos de interés (H.15)',
        url: 'https://www.federalreserve.gov/releases/h15/',
      },
      {
        label: 'Securities and Exchange Commission (SEC) — Investor.gov',
        url: 'https://www.investor.gov/',
      },
      {
        label: 'Federal Reserve Bank of St. Louis (FRED) — series de datos económicos',
        url: 'https://fred.stlouisfed.org/',
      },
      {
        label: 'Bureau of Labor Statistics — calculadora del IPC y tablas de datos',
        url: 'https://www.bls.gov/data/',
      },
      {
        label: 'Tax Foundation — tipos del impuesto sobre la renta por estado, 2026',
        url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
      },
      {
        label: 'Tax Foundation — impuestos sobre la propiedad por estado y condado, 2026',
        url: 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/',
      },
      {
        label: 'National Conference of State Legislatures (NCSL) — créditos estatales por ingresos ganados y por hijos',
        url: 'https://www.ncsl.org/human-services/',
      },
      {
        label: 'Tax Policy Center — tipos del impuesto sobre la renta y créditos por estado',
        url: 'https://taxpolicycenter.org/',
      },
      {
        label: 'Prenatal-to-3 Policy Impact Center — políticas de crédito fiscal por hijos en los estados',
        url: 'https://pn3policy.org/',
      },
    ],
  },

  editorial: {
    title: 'Equipo editorial',
    description:
      'Quién escribe las guías, quién las revisa y qué comprueba realmente la revisión antes de publicar una página.',
    heading: 'Equipo editorial',
    lede: 'Una persona escribe las guías. Otra lee la parte financiera de cada guía antes de publicarla. Esta página dice quiénes son, qué comprueba la revisión y qué puedes comprobar tú.',
    authorEyebrow: 'Autor',
    reviewerEyebrow: 'Revisora financiera',
    checkEyebrow: 'Lo que puedes comprobar',
    checkHeading: 'La aritmética es pública',
    checkBody:
      'El código que hay detrás de cada calculadora está en un repositorio público, con las fórmulas que implementa, las pruebas unitarias que las contrastan con cifras publicadas conocidas y las comprobaciones que bloquean una publicación con una página rota. No hace falta que te fíes de los números, ni que tengas que pedir nada.',
    openRepository: 'Abrir el repositorio',
    twoNamesHeading: 'Dos nombres, dos funciones',
    twoNamesBody: [
      'Un nombre escribe las guías y mantiene el motor de cálculo. Otro lee la parte financiera de una guía antes de publicarla: las cifras, las suposiciones que hay detrás y las fuentes de donde salen. Las dos funciones están separadas a propósito: quien escribe una guía no es quien le hace la última lectura.',
      'Cuando una guía nombra a quien la revisó, esa es la persona que la revisó, y el nombre aparece en esa guía y en ninguna otra. Una revisión es una afirmación sobre una página concreta, así que se aplica a la página y no al sitio entero.',
      'Todo lo demás en esta página describe qué comprueba la revisión y qué puede verificar un lector sin preguntar a nadie.',
    ],
    reviewHeading: 'Qué comprueba la revisión',
    reviewIntro:
      'Antes de publicar una guía, quien revisa recorre la misma lista cada vez:',
    review: [
      {
        label: 'La aritmética.',
        body: 'Cada fórmula se contrasta con la fuente de la que procede, y el ejemplo resuelto del texto se recalcula desde cero. Cuando una cifra aparece también en el código, se comparan las dos.',
      },
      {
        label: 'Las unidades.',
        body: 'Porcentajes contra decimales, meses contra años, dólares contra miles. La mayoría de los errores en un documento financiero son errores de unidad.',
      },
      {
        label: 'Los casos límite.',
        body: 'Un tipo cero, un plazo cero, un valor negativo. Cada uno se comprueba para que produzca una respuesta razonable y no un mensaje de error.',
      },
      {
        label: 'La redacción.',
        body: 'La página no puede decirle al lector qué hacer. Explica qué significa una cifra y de qué depende, y ahí se detiene. Una guía que recomienda una acción se reescribe.',
      },
      {
        label: 'Las fuentes.',
        body: 'Cada enlace se abre, se comprueba con la afirmación que acompaña y se fecha.',
      },
    ],
    toolsHeading: 'Cómo se usan las herramientas de redacción',
    toolsBody: [
      'Las herramientas de redacción ayudan con la prosa. No deciden lo que dice una página. Cada cifra, cada fórmula y cada afirmación las escribe o las comprueba una persona, y ninguna página se publica sin la revisión de arriba. Una herramienta que haya producido una cifra verosímil es justo el tipo de cosa que este proceso existe para detectar.',
      'La comprobación que lo detecta no es solo humana. El motor de cálculo tiene pruebas unitarias que se ejecutan en cada cambio y bloquean una publicación si una cifra se mueve: el cuadro tiene que sumar la cantidad prestada, el préstamo tiene que cerrar exactamente en cero, y la proyección periodo a periodo tiene que coincidir con la fórmula cerrada en cada frecuencia de capitalización. Un párrafo de prosa no puede fallar así. Una fórmula sí, y cuando lo hace, la compilación se detiene.',
    ],
    datesHeading: 'Fechas de revisión',
    datesBody:
      'Cada guía lleva la fecha de su última revisión. Una guía cuyo contenido depende de datos externos se revisa al menos dos veces al año; una guía que explica aritmética se revisa cuando cambia la fórmula que hay detrás y, en cualquier caso, una vez al año. Cuando se revisa una página, la fecha se mueve, haya cambiado el texto o no, de modo que la fecha indica cuándo leyó la página una persona por última vez.',
    correctionsHeading: 'Correcciones',
    correctionsBody:
      'Las correcciones se hacen a la vista. Una página corregida mantiene su fecha de revisión actualizada y la corrección se describe en el hilo de contacto del que salió. Una guía con una cifra equivocada es un defecto de la revisión, no de la redacción, y lo que cambia es el proceso de revisión.',
    contactLink: 'contacto',
  },

  privacy: {
    title: 'Privacidad',
    description:
      'Qué recoge este sitio, qué no recoge y qué proveedores de publicidad y analítica aparecen en las páginas.',
    heading: 'Privacidad',
    lede: 'La versión corta: los números que escribes en una calculadora se quedan en tu navegador, y el sitio no guarda por su cuenta ninguna cookie de seguimiento.',
    calculatorsHeading: 'Qué hacen las calculadoras con los datos que introduces',
    calculatorsBody:
      'Nada. La aritmética se ejecuta en tu navegador con JavaScript que se descarga junto con la página. Los valores que introduces no se transmiten a ninguna parte, no se almacenan y no son visibles ni para el sitio ni para nadie más. Al cerrar la pestaña se descartan.',
    stateHeading: 'Tu estado',
    stateBody:
      'Dos de las calculadoras necesitan una cifra por estado: la calculadora del impuesto federal sobre la renta, que suma un impuesto estatal al federal, y la calculadora de alquiler frente a compra, que lleva un impuesto sobre la propiedad dentro del coste de ser propietario de una vivienda. Cuando se abre una de esas páginas, le pregunta a este sitio de qué estado procede la petición. La respuesta viene de la red que sirve el sitio, que lee el estado a partir de la dirección de la petición, y se usa para rellenar un campo. No ocurre nada más con ella: la respuesta no se almacena, no se escribe en una cookie y no se envía a Google ni a las analíticas del proveedor de alojamiento. El estado es aproximado: una VPN, un proxy o una red móvil pueden señalarlo al estado equivocado, y el campo que rellena se puede cambiar o vaciar, en cuyo caso la página conserva la cifra que escribiste.',
    cookiesHeading: 'Cookies',
    cookiesBody:
      '{name} no instala cookies propias. La analítica del propio sitio funciona con Google Analytics 4, que Google sirve desde sus propios dominios y que guarda en tu navegador un identificador de primera parte para distinguir una visita de otra. Ese identificador no se usa para publicidad ni se comparte con otros sitios. La analítica del proveedor de alojamiento no guarda nada en tu navegador: ni cookies, ni almacenamiento local, ni identificador de ningún tipo.',
    advertisingHeading: 'Publicidad',
    advertisingBody:
      'El sitio se financia con publicidad gráfica servida por Google AdSense. Google y sus socios pueden instalar cookies o usar tecnologías similares para servir y medir la publicidad, y pueden usarlas para mostrar anuncios según tus visitas anteriores a este u otros sitios web. Puedes revisar y cambiar tus preferencias en {adsSettingsLink}, y la explicación de Google sobre cómo usa los datos de los sitios y las aplicaciones que usan sus servicios está en {policiesLink}.',
    adsSettingsLink: 'Google Ads Settings',
    policiesLink: 'policies.google.com',
    analyticsPoliciesLink: 'policies.google.com',
    analyticsHeading: 'Analítica',
    analyticsBody:
      'Las vistas de página se registran con Google Analytics 4, que Google sirve desde googletagmanager.com. Los datos usados se limitan a la página, la fuente de referencia y una ubicación aproximada a nivel de país o ciudad; la dirección IP se trunca en lugar de guardarse entera. Sirven para contar visitas y para saber qué páginas se leen. La explicación de Google sobre cómo usa los datos de los sitios y las aplicaciones que usan sus servicios está en {analyticsPoliciesLink}. El script funciona en todas las páginas en modo de consentimiento (Consent Mode). Para un lector del Espacio Económico Europeo, el Reino Unido o Suiza arranca con las cookies apagadas: hasta que aceptes en el mensaje de consentimiento de Google, o si lo rechazas, no pone ni lee ninguna cookie y solo envía a Google una señal sin cookies de que se vio una página, sin un identificador que enlace una visita con la siguiente; Google usa esas señales para estimar las visitas que no puede contar. Al aceptar, la analítica activa su cookie. En los demás países la cookie de analítica está activa desde la primera página.',
    hostingAnalyticsHeading: 'Alojamiento y velocidad de las páginas',
    hostingAnalyticsBody:
      'El sitio está alojado en Cloudflare, y la propia analítica de Cloudflare, Web Analytics, funciona en cada página. Un script pequeño que se sirve desde static.cloudflareinsights.com mide la vista de página: qué página se abrió, de dónde llegó la visita, qué navegador y sistema operativo se usaron, de qué país llegó la petición y cuánto tardó la página en cargar. La dirección IP se usa en el borde de Cloudflare para saber el país y allí se descarta, no se guarda. El script no pone cookies, no escribe nada en el almacenamiento local y no crea ningún identificador que pueda seguirte de una página a otra. Lo que sale de él es un recuento de vistas y visitas y una medida de lo rápido que cargan las páginas. Como no guarda nada, no espera a ninguna pregunta sobre cookies. A un lector de la Unión Europea no se le cuenta de ninguna manera: el script no se le carga.',
    newsletterHeading: 'Boletín',
    newsletterBody:
      'Si te suscribes al boletín, la dirección que introduces se envía a Buttondown, el servicio que manda el correo, y se guarda allí para poder enviar el boletín. Esa dirección se usa para el boletín y para nada más, y cada número incluye un enlace para cancelar la suscripción.',
    appHeading: 'La aplicación móvil',
    appBody:
      '{name} también existe como aplicación para Android y iPhone, con las mismas calculadoras y guías dentro. Los cálculos se hacen en el teléfono, sin conexión, y los valores que introduces no se envían a ninguna parte ni se almacenan. La aplicación no lleva publicidad ni analítica, no pide una cuenta, no solicita tu ubicación y no averigua tu estado. Guarda dos ajustes en el teléfono, el idioma y el tema claro u oscuro que elegiste; no se nos envían. Un enlace a una página que no está en la aplicación, como el formulario de contacto o esta política, abre este sitio web en tu navegador, y allí se aplica el resto de esta página. Las secciones sobre tu estado, las cookies, la publicidad, la analítica y el alojamiento describen el sitio web, no la aplicación.',
    contactHeading: 'El formulario de contacto',
    contactBody:
      'Si escribes un mensaje a través del formulario de contacto, el nombre, la dirección de correo, el asunto y el mensaje se envían por correo a quien lleva el sitio, y quedan en ese buzón. El formulario se sirve desde este sitio y la respuesta va a la dirección que escribiste, para que puedas seguir la conversación. El formulario no envía nada a Google ni pone cookies propias; la publicidad y la analítica descritas arriba pertenecen a la página en su conjunto y siguen la elección que se explica más abajo. Nada de lo que escribes queda guardado en el sitio, y el mensaje no se entrega a nadie más.',
    thirdPartyHeading: 'Enlaces de terceros',
    thirdPartyBody:
      'Las guías enlazan con fuentes primarias: organismos públicos, la SEC, la Reserva Federal. Esos sitios tienen sus propias políticas de privacidad, que este sitio no controla ni ha leído en tu nombre.',
    changesHeading: 'Cambios',
    changesBody:
      'Si los proveedores de arriba cambian, esta página cambia con ellos. La fecha al pie de la página es la fecha en que se revisó este texto por última vez.',
    consentHeading: 'Tu elección',
    consentBody:
      'La pregunta sobre cookies la hace el mensaje de consentimiento de Google, una plataforma certificada en el marco IAB Transparency and Consent Framework, y solo donde la ley lo exige: en el Espacio Económico Europeo, el Reino Unido y Suiza. Allí, hasta que respondas, Google Analytics no pone ninguna cookie y Google sirve la publicidad según tu respuesta; el mensaje de Google guarda la respuesta en tu navegador, y el enlace «Configuración de cookies» del pie de página lo vuelve a abrir. En los demás países no se hace ninguna pregunta: la publicidad y la cookie de analítica funcionan desde la primera página, y puedes cambiar cómo Google personaliza los anuncios en la configuración de anuncios de Google. Las analíticas de página del proveedor de alojamiento no se cargan para un lector de la Unión Europea en ningún caso. El estado descrito arriba se lee en dos páginas de calculadoras y no forma parte de esta elección: no se le pone ninguna cookie y nada sobre él llega a un proveedor de analítica.',
    lastReviewed: 'Última revisión: {date}.',
  },

  terms: {
    title: 'Términos',
    description:
      'Los términos en los que se publica este sitio, qué cubren y qué no cubren sus calculadoras, y los límites de lo que puede prometer.',
    heading: 'Términos de uso',
    lede: 'Términos claros para un sitio que publica cálculos en lugar de recomendaciones.',
    providesHeading: 'Qué ofrece este sitio',
    providesBody:
      '{name} publica calculadoras y explicaciones escritas de la aritmética que hay detrás. Las calculadoras aplican fórmulas publicadas a los valores que introduces y devuelven el resultado junto con la cuenta. Ese es todo el servicio.',
    notProvidesHeading: 'Qué no ofrece este sitio',
    notProvidesBody: [
      'Nada de lo que hay aquí es asesoramiento financiero, fiscal, legal o de inversión, y nada de lo que hay aquí es una recomendación de comprar, vender, mantener, alquilar, ser propietario, refinanciar o firmar nada. Un resultado refleja los datos que introdujiste y la fórmula de la página. Cambia un dato y el resultado cambia; eso es lo que lo convierte en un cálculo y no en una conclusión.',
      'Una calculadora no puede ver tus finanzas, tus ingresos, tu crédito, tu horizonte temporal ni tu tolerancia al riesgo, y no intenta adivinarlos. Dos personas con los mismos datos y circunstancias distintas llegarán a conclusiones distintas, y la calculadora no está en condiciones de decir cuál de ellas es la correcta.',
    ],
    figuresHeading: 'Cifras, fuentes y fechas',
    figuresBody:
      'Cuando una cifra procede de una fuente externa, la página enlaza con esa fuente e indica la fecha en que se leyó. Los datos externos cambian: los umbrales fiscales, los tipos publicados y las estadísticas oficiales se revisan. Una cifra en una página es exacta en la fecha de revisión de esa página y deja de serlo después, y la fecha de revisión está ahí para que veas su antigüedad.',
    errorsHeading: 'Errores',
    errorsBody:
      'Los cálculos se implementan una sola vez, en un solo sitio, y se prueban. Aun así, es posible que haya un error. Si encuentras uno, la página de contacto explica cómo comunicarlo, y los defectos comunicados se corrigen y se actualiza la fecha de revisión.',
    advertisingHeading: 'Publicidad',
    advertisingBody:
      'El sitio se financia con publicidad gráfica. Los anuncios los sirve un tercero y no están bajo el control del sitio. Los anuncios se etiquetan y se separan del contenido propio del sitio. Ningún anunciante paga por una página, por una ubicación, por una posición en un resultado de búsqueda ni por una mención de un producto en una guía.',
    useHeading: 'Uso del sitio',
    useBody:
      'El sitio se publica para uso personal. Puedes leerlo, imprimirlo y enlazarlo. No puedes republicar partes sustanciales de las guías como trabajo propio, ni usar las calculadoras para crear un producto que compita con el sitio.',
    changesHeading: 'Cambios',
    changesBody:
      'Estos términos pueden cambiar a medida que cambia el sitio. La fecha de revisión que figura abajo es la fecha en que se leyó este texto por última vez.',
    lastReviewed: 'Última revisión: {date}.',
    contactLink: 'página de contacto',
  },

  notFound: {
    title: 'Página no encontrada',
    description: 'Esa página no existe en este sitio. Esto es donde vive realmente todo.',
    heading: 'Página no encontrada',
    lede: 'Esa URL no existe aquí. Todo lo que publica el sitio es una de las nueve calculadoras, las guías que hay detrás o las páginas que explican de dónde salen los números.',
    calculators: {
      title: 'Calculadoras',
      text: 'Pago de hipoteca, alquiler frente a compra, interés compuesto.',
    },
    guides: {
      title: 'Guías',
      text: 'La aritmética de cada calculadora, en detalle.',
    },
    sources: {
      title: 'Fuentes',
      text: 'Todas las fuentes primarias en las que se apoya el sitio.',
    },
    contact: {
      title: 'Contacto',
      text: 'Dinos qué falta o qué está mal.',
    },
  },

  /**
   * Las tres calculadoras.
   *
   * La clave `tools` de `src/config/tools.ts` guarda las partes que no
   * cambian (el slug, la categoría). Todo lo que ve el lector sale de aquí.
   */
  tool: {
    'mortgage-payment': {
      name: 'Calculadora de pago de hipoteca',
      title: 'Calculadora de pago de hipoteca con amortización',
      description:
        'Calcula tu pago mensual de hipoteca, el coste PITI y el cuadro de amortización. Mira cada dólar de intereses y cuánto adelantan los pagos extra.',
      short: 'Capital e intereses mensuales, el pago completo con impuestos y seguro (PITI), cuadro de amortización y el efecto de los pagos adicionales.',
      category: 'Vivienda',
      methodNote:
        'La fórmula del pago, el cuadro de amortización y el modo en que se aplican los pagos adicionales se describen más abajo. Nada de esta página es una cotización de mercado en vivo.',
      fields: {
        homePrice: 'Precio de la vivienda',
        downPayment: 'Entrada',
        percentOfPrice: 'porcentaje del precio',
        interestRate: 'Tipo de interés',
        annualFixed: 'anual, fijo',
        loanTerm: 'Plazo del préstamo',
        propertyTax: 'Impuesto sobre la propiedad',
        percentOfPricePerYear: '% del precio al año',
        homeInsurance: 'Seguro del hogar',
        perYear: 'al año',
        hoaFee: 'Cuota de HOA o del condominio',
        perMonth: 'al mes',
        extraPrincipal: 'Capital adicional',
        firstPayment: 'Primer pago',
        month: 'mes',
        seeAmortization: 'Ver la amortización año a año',
      },
      terms: {
        years: (n: number) => `${n} ${n === 1 ? 'año' : 'años'}`,
      },
      table: {
        year: 'Año',
        principal: 'Capital',
        interest: 'Intereses',
        balance: 'Saldo',
      },
      result: {
        headlineLabel: 'Pago mensual total (PITI)',
        principalAndInterest: 'Capital e intereses',
        propertyTax: 'Impuesto sobre la propiedad',
        insurance: 'Seguro',
        hoa: 'HOA',
        totalInterest: 'Intereses totales',
        paidOff: 'Último pago',
        note: 'Capital, intereses, impuesto sobre la propiedad, seguro y HOA, con los números que introdujiste.',
      },
      resultNote:
        'Cambia cualquier campo y las cifras se actualizan mientras escribes. No se envía nada a ninguna parte: la aritmética se ejecuta en esta página.',
      chart: {
        title: 'El saldo y los intereses, año a año',
        note: 'El saldo baja a medida que se amortiza el préstamo, y los intereses pagados cada año bajan con él.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Saldo' },
          { key: 'interest', label: 'Intereses pagados' },
        ],
      },
      formula: 'M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1)',
      method: [
        'El pago mensual programado sale de la fórmula estándar de amortización:',
        'P es la cantidad prestada, que esta página calcula como el precio de la vivienda menos la entrada. r es el tipo anual que introdujiste dividido entre doce, y n es el plazo en meses. A partir de esa cifra la calculadora construye un cuadro mes a mes: los intereses se cobran sobre el saldo pendiente al inicio del mes, y lo que queda del pago después de esos intereses reduce el saldo.',
        'El pago mensual completo es la cifra de capital e intereses más el impuesto sobre la propiedad dividido entre doce, el seguro dividido entre doce y cualquier cuota de HOA. Esos tres los pones tú: la calculadora no sabe cuánto cobra tu comunidad de vecinos ni tu aseguradora, y no lo adivina por ti.',
        'Un pago mensual adicional se aplica al capital, así que reduce el saldo sobre el que se cobran los intereses del mes siguiente. El pago programado no cambia, el préstamo termina antes y los intereses totales bajan.',
      ],
      limits: [
        'No comprueba si cumples los requisitos para un préstamo, ni mira tu historial crediticio, tus ingresos, tu ratio de deuda sobre ingresos ni las reglas de clasificación de ninguna entidad prestamista.',
        'No cotiza los tipos de mercado actuales de tu código postal. El tipo de interés que introduces es el tipo que usas, y nada de esta página está en vivo.',
        'No modela el seguro privado de la hipoteca, los puntos, las comisiones de apertura, los gastos de cierre ni la calendarización de las cuentas en depósito que decide en qué mes cae una factura de impuestos.',
        'No te dice si conviene comprar una vivienda. Produce una cifra y la cuenta que hay detrás.',
      ],
      faq: [
        {
          q: '¿Qué significa PITI?',
          a: 'Capital, Intereses, Impuestos y Seguros. Es el pago mensual de vivienda en cuatro partes: la parte que amortiza el préstamo, la parte que paga al prestamista por prestar, el impuesto sobre la propiedad y el seguro del hogar. Esta calculadora muestra cada parte por separado para que veas qué determina el total.',
        },
        {
          q: '¿Cómo se calcula el pago mensual de capital e intereses?',
          a: 'Es la fórmula estándar de amortización: M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1), donde P es la cantidad prestada, r es el tipo de interés mensual y n es el número de pagos mensuales. El cuadro que la acompaña baja los intereses y sube el capital cada mes, así que los primeros pagos son casi todo intereses.',
        },
        {
          q: '¿Qué ocurre con el último pago?',
          a: 'El pago programado se redondea al céntimo más cercano, lo que deja unos céntimos pendientes al final del plazo. El último pago programado se ajusta para que el préstamo cierre exactamente en cero, igual que hace un prestamista con el pago final.',
        },
        {
          q: '¿Los pagos adicionales acortan el préstamo o el pago?',
          a: 'Acortan el préstamo. Un pago adicional se aplica al capital, lo que reduce el saldo sobre el que se cobran los intereses del mes siguiente. El pago programado se mantiene igual, y el préstamo termina antes y con menos intereses totales.',
        },
        {
          q: '¿Afecta la cifra de intereses totales a los datos de impuestos y seguro?',
          a: 'No. Los intereses totales cubren solo el préstamo. El impuesto sobre la propiedad, el seguro y la HOA son costes de vivienda que continúan después de cancelar el préstamo, y por eso la calculadora informa del coste total de vivienda por separado.',
        },
        {
          q: '¿La calculadora tiene en cuenta la inflación?',
          a: 'No. Todas las cifras están en los dólares que introdujiste. Un pago de hipoteca dentro de 30 años es una parte mucho menor de los ingresos que el mismo pago de hoy, y ninguno de los números de esta página se ajusta por eso.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Cómo calcular el pago de una hipoteca',
          url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-calculate-my-mortgage-payment-en-144/',
        },
        {
          label: 'Freddie Mac — Encuesta sobre el mercado hipotecario primario (metodología de los tipos)',
          url: 'https://www.freddiemac.com/pmms',
        },
        {
          label: 'HUD — Requisitos de los préstamos FHA y seguro hipotecario',
          url: 'https://www.hud.gov/helping_american_homeowners',
        },
        {
          label: 'BLS — Índice de precios al consumidor (inflación, para la nota sobre valor real)',
          url: 'https://www.bls.gov/cpi/',
        },
      ],
      relatedGuides: [
        { slug: 'mortgage-payment-calculator-explained', title: 'Calculadora de pago de hipoteca explicada' },
        { slug: 'how-mortgage-amortization-works', title: 'Cómo funciona la amortización de una hipoteca' },
        { slug: 'monthly-payment-vs-total-cost-mortgage', title: 'Pago mensual frente a coste total de una hipoteca' },
        { slug: 'extra-mortgage-payments-math', title: 'La aritmética de los pagos adicionales de hipoteca' },
        { slug: 'how-to-read-an-amortization-schedule', title: 'Cómo leer un cuadro de amortización' },
      ],
    },

    'rent-vs-buy': {
      name: 'Calculadora de alquiler o compra',
      title: 'Calculadora de alquiler o compra: compara el coste real',
      description:
        'Compara alquilar y comprar con números: coste mensual, desembolso inicial, patrimonio y el mes en que se cruzan los dos caminos. Sin veredicto.',
      short: 'Coste mensual, desembolso inicial, acumulación de patrimonio y mes de equilibrio.',
      category: 'Vivienda',
      methodNote:
        'La comparación es de salida de efectivo y de patrimonio. No produce ningún veredicto a propósito: el mes de equilibrio es un dato sobre los números que introdujiste, no una recomendación.',
      sections: {
        theHome: 'La vivienda',
        theRent: 'El alquiler',
        runningCosts: 'Costes de mantenimiento',
        assumptions: 'Supuestos',
      },
      fields: {
        purchasePrice: 'Precio de compra',
        downPayment: 'Entrada',
        percentOfPrice: 'porcentaje del precio',
        mortgageRate: 'Tipo de interés de la hipoteca',
        annualFixed: 'anual, fijo',
        loanTerm: 'Plazo del préstamo',
        monthlyRent: 'Alquiler mensual',
        rentersInsurance: 'Seguro del inquilino',
        perMonth: 'al mes',
        propertyTax: 'Impuesto sobre la propiedad',
        percentOfPricePerYear: '% del precio al año',
        homeInsurance: 'Seguro del hogar',
        perYear: 'al año',
        hoaFee: 'Cuota de HOA o del condominio',
        maintenance: 'Mantenimiento',
        annualChangeInValue: 'Variación anual del valor',
        negativeModelsAFall: 'un negativo modela una caída',
        compareOver: 'Comparar durante',
        closingCosts: 'Gastos de cierre',
        percentOfPriceOnce: '% del precio, una vez',
        sellingCosts: 'Gastos de venta',
        percentOfFinalValue: '% del valor final',
      },
      terms: {
        years: (n: number) => `${n} ${n === 1 ? 'año' : 'años'}`,
      },
      result: {
        headlineLabel: 'Diferencia mensual (propiedad menos alquiler)',
        monthlyRent: 'Alquiler mensual',
        monthlyOwnership: 'Coste mensual de la propiedad',
        monthlyOwnershipAfterLoan: 'Coste mensual una vez pagado el préstamo',
        upfrontOutlay: 'Desembolso inicial',
        equityBuilt: 'Patrimonio acumulado',
        homeValueAtHorizon: 'Valor de la vivienda en el horizonte',
        sellingCostsAtHorizon: 'Gastos de venta en el horizonte',
        netCostAtHorizon: 'Coste neto de ser propietario en el horizonte',
        crossover: 'Mes de equilibrio',
        note: 'La propiedad es el pago de la hipoteca mientras el préstamo sigue vivo, y el impuesto, el seguro, la HOA y el mantenimiento después. El patrimonio es el valor de la vivienda menos el saldo pendiente, menos los gastos de venta que costaría esa venta en ese momento.',
      },
      resultNote:
        'El mes de equilibrio es el primer mes en que el coste neto de ser propietario —el efectivo pagado menos el patrimonio que dejaría una venta— baja del coste en efectivo de alquilar. Es un dato sobre estos números, no una recomendación.',
      chart: {
        title: 'El coste de alquilar frente al coste de ser propietario',
        note: 'Las dos líneas son efectivo acumulado: el alquiler pagado y el dinero gastado en la casa una vez descontado el patrimonio que genera, menos los gastos de venta de esa venta en ese momento.',
        xAxis: 'years',
        series: [
          { key: 'rent', label: 'Alquiler pagado' },
          { key: 'ownership', label: 'Coste neto de ser propietario' },
        ],
      },
      method: [
        'Cada mes la calculadora lleva dos libros en paralelo. El libro del alquiler suma tu alquiler y el seguro del inquilino. El libro de la propiedad suma el pago de la hipoteca de la fórmula estándar de amortización, el impuesto sobre la propiedad, el seguro, la HOA y la reserva de mantenimiento, más la entrada y los gastos de cierre en el primer mes. El pago de la hipoteca termina con el préstamo, y el resto de costes sigue mientras la vivienda sea tuya.',
        'Junto al segundo libro, la calculadora sigue el valor de la vivienda, que crece o mengua cada mes al tipo anual que introdujiste, y el saldo pendiente del préstamo. La diferencia entre ambos es tu patrimonio:',
        'El coste neto de ser propietario es el efectivo que has pagado, menos el patrimonio que has acumulado, más los gastos de venta que costaría esa venta en ese momento. El mes de equilibrio es el primer mes en que esa cifra es menor que el alquiler que habrías pagado en el mismo periodo. Los gastos de venta no forman parte del pago mensual, porque no se pagan hasta que vendes; van junto al patrimonio, que es donde ocurre la venta.',
      ],
      formula: 'patrimonio = valor de la vivienda − saldo pendiente del préstamo',
      limits: [
        'No dice qué opción es mejor para ti. Los dos caminos se comparan con los números que introduces y se informa del mes de equilibrio, nada más.',
        'No modela el tratamiento fiscal de una venta, la deducción de los intereses de la hipoteca ni la depreciación de un inmueble con el tiempo.',
        'No cotiza un préstamo concreto. El tipo de interés que introduces es el tipo que se usa; la página no lleva cotizaciones en vivo ni información de entidades prestamistas.',
        'No pronostica los precios de la vivienda. La variación anual del valor que introduces se aplica mes a mes durante todo el horizonte, en ambos sentidos si introduces un número negativo.',
        'No modela el coste de salir de una vivienda alquilada. La fianza, la comisión de la agencia y la mudanza quedan fuera de la comparación en el lado del alquiler.',
        'No usa el tipo de un condado o una ciudad concretos. El tipo del impuesto sobre la propiedad que la página puede rellenar es la media del estado, y el impuesto sobre la propiedad se fija localmente, así que el tipo en una jurisdicción suele ser distinto del tipo en la siguiente.',
      ],
      faq: [
        {
          q: '¿Qué significa el mes de equilibrio?',
          a: 'Es el primer mes en que el coste neto de ser propietario —el efectivo que has pagado, menos el patrimonio que has acumulado, más los gastos de venta de ese momento— es menor que el efectivo que habrías pagado en alquiler durante el mismo periodo. Antes de ese punto, alquilar ha costado menos en efectivo. Después, ser propietario ha costado menos una vez que se cuenta el patrimonio.',
        },
        {
          q: '¿Por qué el cálculo incluye una reserva de mantenimiento?',
          a: 'Una vivienda cuesta dinero mantenerla en buen estado haya hipoteca o no, y ese coste no aparece en ningún acta de cierre. La calculadora lo aplica como un porcentaje del precio de compra cada año, y ese porcentaje es un dato que introduces.',
        },
        {
          q: '¿Qué ocurre con el valor de la vivienda en el cálculo?',
          a: 'Crece o mengua cada mes al tipo anual que introduces, y luego se compara con el saldo pendiente del préstamo para dar la cifra de patrimonio. Un tipo negativo modela un mercado a la baja; un tipo cero mantiene el precio constante.',
        },
        {
          q: '¿Se incluyen los gastos de venta?',
          a: 'Sí. Los gastos de venta se cobran sobre el precio de la vivienda en el momento de la venta, así que no forman parte del pago mensual. Reducen el patrimonio que dejaría una venta, y por eso forman parte del coste neto de ser propietario y del mes de equilibrio. La cifra se informa por separado en el horizonte.',
        },
        {
          q: '¿Qué ocurre con el pago de la hipoteca cuando el préstamo está pagado?',
          a: 'Termina. El principal y los intereses se acaban con el préstamo, mientras que el impuesto, el seguro, la HOA y el mantenimiento siguen mientras la vivienda sea tuya. Cuando la comparación va más allá del plazo, los meses posteriores llevan solo los costes de mantenimiento.',
        },
        {
          q: '¿Cuál es la diferencia entre el alquiler total y el coste neto de la propiedad?',
          a: 'El alquiler total es simplemente lo que pagas de alquiler cada mes multiplicado por el número de meses. El coste neto de la propiedad es lo que pagas en hipoteca, impuestos, seguro, HOA y mantenimiento, más el desembolso inicial, menos el patrimonio que has acumulado, más los gastos de venta. La segunda cifra puede ser negativa, lo que significa que has acumulado más patrimonio del que has pagado.',
        },
        {
          q: '¿Esto incluye las consecuencias fiscales de vender una vivienda?',
          a: 'No. Cualquier ganancia por la venta, y cualquier exclusión que le aplique, queda fuera del alcance de esta herramienta. La comparación de aquí es de efectivo y patrimonio, no fiscal.',
        },
        {
          q: '¿De dónde sale el tipo del impuesto sobre la propiedad?',
          a: 'Es un dato de entrada. Cuando la red puede averiguar de qué estado procede la petición, la página rellena el campo con el tipo medio efectivo del impuesto sobre la propiedad de ese estado, tomado de la American Community Survey de 2024 y publicado por la Tax Foundation en 2026. El impuesto sobre la propiedad lo fijan las administraciones locales, así que el tipo en un condado o una ciudad concretos suele ser distinto de la media del estado, y el campo se puede seguir editando.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Costes de vivienda, alquiler y propiedad',
          url: 'https://www.consumerfinance.gov/consumer-tools/mortgages/',
        },
        {
          label: 'HUD — Guía sobre costes de vivienda, impuestos sobre la propiedad y seguros',
          url: 'https://www.hud.gov/helping_american_homeowners',
        },
        {
          label: 'BLS — Índice de precios al consumidor (inflación, para la nota sobre la apreciación)',
          url: 'https://www.bls.gov/cpi/',
        },
        {
          label: 'FRED — Series del índice de precios de la vivienda usadas para el movimiento de precios a largo plazo',
          url: 'https://fred.stlouisfed.org/series/HPINUS',
        },
        {
          label: 'Tax Foundation — impuestos sobre la propiedad por estado y condado, 2026',
          url: 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/',
        },
      ],
      relatedGuides: [
        { slug: 'rent-vs-buy-calculator-explained', title: 'Calculadora de alquiler o compra explicada' },
        { slug: 'rent-vs-buy-common-mistakes', title: 'Errores comunes en las comparaciones entre alquiler y compra' },
        { slug: 'estimating-property-tax-and-home-insurance', title: 'Cómo estimar el impuesto sobre la propiedad y el seguro del hogar' },
        { slug: 'down-payment-and-closing-costs-explained', title: 'Entrada y gastos de cierre explicados' },
        { slug: 'monthly-payment-vs-total-cost-mortgage', title: 'Pago mensual frente a coste total de una hipoteca' },
      ],
      script: {
        notWithinHorizon: 'Fuera del horizonte',
        month: 'Mes {n}',
        propertyTaxDetected: 'Relleno con {state}: el tipo medio efectivo del impuesto sobre la propiedad del estado.',
      },
    },

    'compound-interest': {
      name: 'Calculadora de interés compuesto',
      title: 'Calculadora de interés compuesto con aportes mensuales',
      description:
        'Proyecta un saldo con aportaciones periódicas, elige la capitalización y mira el resultado en dólares de hoy tras la inflación. Fórmulas a la vista.',
      short: 'Saldo, aportaciones, intereses ganados y valor ajustado por la inflación.',
      category: 'Inversión',
      methodNote:
        'La proyección avanza un periodo cada vez, así que la tabla anual la produce la misma aritmética que produce la cifra final.',
      fields: {
        startingBalance: 'Saldo inicial',
        today: 'hoy',
        monthlyContribution: 'Aportación mensual',
        addedEachMonth: 'añadido cada mes',
        interestRate: 'Tipo de interés',
        annualNominal: 'anual, nominal',
        time: 'Plazo',
        years: 'años',
        compounding: 'Capitalización',
        contributionTiming: 'Momento de la aportación',
        inflation: 'Inflación',
        annualForRealValue: 'anual, para la cifra de valor real',
        seeBalance: 'Ver el saldo año a año',
      },
      frequencies: {
        monthly: 'Mensual',
        quarterly: 'Trimestral',
        twiceAYear: 'Dos veces al año',
        annually: 'Anual',
        everyTwoMonths: 'Cada dos meses',
        everyFourMonths: 'Cada cuatro meses',
      },
      timing: {
        endOfMonth: 'Final del mes',
        startOfMonth: 'Principio del mes',
      },
      table: {
        year: 'Año',
        balance: 'Saldo',
        contributed: 'Aportado',
        interest: 'Intereses',
        inTodaysDollars: 'En dólares de hoy',
      },
      result: {
        headlineLabel: 'Saldo al final del periodo',
        totalContributions: 'Aportaciones totales',
        interestEarned: 'Intereses ganados',
        inTodaysDollars: 'En dólares de hoy',
        effectiveAnnualRate: 'Tipo anual efectivo',
        realAnnualRate: 'Tipo anual real',
        horizon: 'Horizonte',
        note: 'El saldo está en los dólares que introdujiste. La cifra ajustada por la inflación lo convierte al poder adquisitivo del año de partida.',
      },
      resultNote:
        'El tipo que introduces se usa tal cual durante todo el periodo. Esta página no busca un tipo de mercado.',
      chart: {
        title: 'De qué está hecho el saldo',
        note: 'La línea es el saldo. La banda que hay debajo es la parte que vino de los intereses y no de las aportaciones.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Saldo' },
          { key: 'contributed', label: 'Aportado' },
        ],
      },
      method: [
        'La proyección avanza un periodo de capitalización cada vez. En cada periodo el saldo genera intereses al tipo del periodo, y luego se suma la aportación de ese periodo, al final del periodo o al principio, según el ajuste. Recorrer los periodos en secuencia en lugar de usar una sola expresión cerrada es lo que produce la tabla año a año, y el saldo final es el mismo en ambos casos.',
        'En forma cerrada, el mismo resultado es:',
        'donde P es el saldo inicial, r es el tipo anual dividido por el número de periodos de capitalización al año, n es el número de periodos y PMT es la aportación hecha en cada periodo. Una aportación hecha al principio del periodo genera intereses durante todo ese periodo, así que en ese caso el término de la aportación se multiplica por (1 + r).',
        'Las cifras reales salen de dos ajustes. El tipo anual efectivo es (1 + r) elevado al número de periodos al año, que es lo que un tipo nominal del 7 % se convierte realmente en cuanto se aplica un año de capitalización mensual. El tipo real toma ese tipo efectivo y lo divide por el factor de inflación, y el saldo en dólares de hoy es el saldo nominal dividido por la inflación capitalizada en el mismo periodo.',
      ],
      formula: 'FV = P(1 + r)ⁿ + PMT · ((1 + r)ⁿ − 1) / r',
      limits: [
        'No predice una rentabilidad. El tipo que introduces se usa tal cual durante todo el periodo; ninguna media histórica, ninguna previsión ni datos de mercado alimentan esta página.',
        'No modela impuestos, comisiones ni cargos de la cuenta. El saldo de una cuenta real cambiará en lo que la entidad cobre.',
        'No modela la volatilidad del mercado. Los saldos reales caen en los años en que caen los mercados reales, y ningún tipo fijo recoge eso.',
        'No te dice cómo invertir ni si conviene ahorrar. Proyecta una cifra con los supuestos que introduces.',
      ],
      faq: [
        {
          q: '¿Por qué la frecuencia de capitalización solo puede ser 1, 2, 3, 4, 6 o 12?',
          a: 'Porque aquí las aportaciones son mensuales, y la calculadora mantiene iguales el periodo de capitalización y el periodo de aportación. Cualquier frecuencia que divida a doce mantiene esa aritmética exacta en lugar de aproximada. En la práctica, esas seis cubren la capitalización de diaria a anual frente a depósitos mensuales.',
        },
        {
          q: '¿Cuál es la diferencia entre el tipo nominal y el tipo anual efectivo?',
          a: 'El tipo nominal es el número de la cuenta: 7 %. El tipo efectivo es lo que el saldo gana realmente en cuanto se aplica un año de capitalización, así que un 7 % capitalizado mensualmente es 7.229 %. La página muestra los dos, porque la diferencia importa en periodos largos.',
        },
        {
          q: '¿Qué significa el valor real?',
          a: 'Es el saldo final expresado en el poder adquisitivo del año de partida. El cálculo divide el saldo nominal por el tipo de inflación capitalizado en el mismo periodo, lo que muestra cuánto del saldo es crecimiento real y cuánto son los mismos dólares llegando más lejos.',
        },
        {
          q: '¿El momento de la aportación cambia el resultado?',
          a: 'Sí, y la página muestra los dos. Una aportación hecha al principio de cada periodo genera intereses durante todo ese periodo, así que termina con más que la misma aportación hecha al final. La diferencia es pequeña en cada pago, pero se capitaliza durante décadas.',
        },
        {
          q: '¿Qué ocurre con un tipo de interés cero?',
          a: 'El saldo crece solo con las aportaciones, sin intereses. La calculadora maneja este caso de forma explícita en lugar de dividir entre cero, y por eso la cifra es exactamente lo aportado.',
        },
        {
          q: '¿Hace falta una aportación periódica?',
          a: 'No. Poner la aportación mensual a cero convierte el cálculo en una proyección de interés compuesto simple sobre el saldo inicial, que es el modelo adecuado para un pago único ya invertido.',
        },
      ],
      sources: [
        {
          label: 'SEC — Investor.gov: interés compuesto y el coste de las comisiones',
          url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest',
        },
        {
          label: 'BLS — Índice de precios al consumidor (para las cifras ajustadas por la inflación)',
          url: 'https://www.bls.gov/cpi/',
        },
        {
          label: 'Federal Reserve — Datos de tipos de depósitos a plazo y de ahorro',
          url: 'https://www.federalreserve.gov/releases/h15/',
        },
        {
          label: 'IRS — Interés compuesto y el crecimiento de un IRA tradicional',
          url: 'https://www.irs.gov/retirement-plans/traditional-iras',
        },
      ],
      relatedGuides: [
        { slug: 'compound-interest-calculator-explained', title: 'Calculadora de interés compuesto explicada' },
        { slug: 'compound-vs-simple-interest', title: 'Interés compuesto frente a interés simple' },
        { slug: 'how-compounding-frequency-changes-results', title: 'Cómo la frecuencia de capitalización cambia el resultado' },
        { slug: 'inflation-and-real-returns-explained', title: 'Inflación y rentabilidad real explicadas' },
        { slug: 'understanding-apr', title: 'Cómo entender el APR y el tipo de interés anual efectivo' },
      ],
      script: {
        yearsOne: '1 año',
        yearsOther: '{n} años',
      },
    },

    'net-pay': {
      name: 'Calculadora de salario neto',
      title: 'Calculadora de salario neto para el ejercicio fiscal 2026',
      description:
        'Calcula cuánto queda del sueldo tras el impuesto federal, Social Security, Medicare y el impuesto estatal, para cualquier periodo de pago.',
      short: 'Lo que queda de un salario tras el impuesto federal, las cargas sociales y el impuesto estatal.',
      category: 'Nómina',
      methodNote:
        'Las cifras son las del ejercicio fiscal 2026: Rev. Proc. 2025-32 para los tramos federales y la deducción estándar, y la Social Security Administration para los límites de las cargas sociales. Nada de esta página es una cotización de un proveedor de nóminas.',
      fields: {
        grossPay: 'Salario bruto',
        payPeriod: 'Periodo de pago',
        filingStatus: 'Situación fiscal',
        stateRate: 'Tipo de impuesto estatal sobre la renta',
        stateRateHint: 'el tipo de tu tramo',
        retirementContribution: 'Aportación a un 401(k) o 403(b)',
        retirementHint: 'al año — las cargas sociales siguen aplicando',
        healthContribution: 'Aportación a una HSA o FSA',
        healthHint: 'al año — las cargas sociales no aplican',
        perYear: 'al año',
        debtName: 'Deuda',
        balance: 'Saldo',
        rate: 'Tipo',
        minimum: 'Pago mínimo',
      },
      terms: {
        payPeriods: {
          year: 'Anualmente',
          month: 'Mensual',
          week: 'Semanal',
          day: 'Por día',
          hour: 'Por hora',
        },
        filingStatuses: {
          single: 'Soltero',
          married: 'Casado, declaración conjunta',
          head: 'Cabeza de familia',
        },
      },
      result: {
        headlineLabel: 'Salario neto',
        annualGross: 'Salario bruto del año',
        federalTax: 'Impuesto federal sobre la renta',
        socialSecurity: 'Social Security',
        medicare: 'Medicare',
        additionalMedicare: 'Impuesto adicional de Medicare',
        stateTax: 'Impuesto estatal sobre la renta',
        totalTax: 'Impuesto total',
        netPerMonth: 'Neto al mes',
        effectiveRate: 'Tipo efectivo de impuesto',
        note:
          'El importe neto es el salario bruto menos las deducciones anteriores, dividido por el número de periodos de pago del año.',
        negativeNote:
          'Las deducciones son iguales al salario bruto, y los impuestos sobre la nómina siguen aplicándose a ellas, así que el salario neto queda por debajo de cero. Los límites anuales de las aportaciones no se comprueban aquí.',
      },
      resultNote:
        'Un sistema de nóminas aplica las elecciones de retención del W-4 y los importes ya retenidos durante el año, así que la cifra de una nómina real se mueve un poco de un mes a otro.',
      chart: {
        title: 'Adónde va el salario bruto',
        note: 'Una barra para el año, partida entre la parte que llega al salario y las partes que se le retiran.',
        xAxis: 'none',
        series: [
          { key: 'net', label: 'Salario neto' },
          { key: 'federal', label: 'Impuesto federal sobre la renta' },
          { key: 'socialSecurity', label: 'Social Security' },
          { key: 'medicare', label: 'Medicare' },
          { key: 'state', label: 'Impuesto estatal sobre la renta' },
        ],
      },
      formula:
        'salario neto = salario bruto − deducciones antes de impuestos − impuesto federal sobre la renta − Social Security − Medicare − impuesto estatal sobre la renta',
      method: [
        'El cálculo parte del salario bruto y retrocede por las deducciones, en el mismo orden en que las aplica un sistema de nóminas. Las deducciones antes de impuestos salen primero, porque una aportación a un 401(k) o a una cuenta de salud se resta del salario antes de que este se grave. Lo que queda es el salario gravable.',
        'Las dos deducciones no se tratan igual. Una aportación a un 401(k) o a un 403(b) queda fuera del ingreso, pero sigue siendo wages para el Social Security y el Medicare, así que baja solo el impuesto federal. Una aportación a una HSA o a una FSA que sale de la nómina queda fuera del ingreso y de los wages del Social Security, así que baja los dos.',
        'El impuesto federal sobre la renta se calcula sobre ese salario gravable. Se resta la deducción estándar de la situación fiscal y el resultado pasa por la tabla de tramos de 2026. Cada tramo es un importe fijo de impuesto más un porcentaje de los ingresos por encima del suelo de ese tramo, que es como el IRS publica la tabla.',
        'Después vienen las cargas sociales. Se calculan sobre el salario menos la aportación a una HSA o FSA, porque una aportación a un 401(k) sigue dentro del salario a estos efectos. El Social Security es el 6.2% del salario hasta el máximo imponible de $184,500 para 2026. El Medicare es el 1.45% de todo el salario sin techo, y el impuesto adicional de Medicare es el 0.9% de la parte por encima de $200,000 para un declarante soltero, o por encima de $250,000 para una declaración conjunta de casados.',
        'El impuesto estatal sobre la renta es el tipo que introduces, aplicado a los ingresos gravables. Es una estimación: la mayoría de los estados grava por tramos, así que un único tipo aplicado a todos los ingresos sobreestima lo que paga la mayoría de la gente. La cifra final es lo que queda, dividido por el número de periodos de pago del año.',
      ],
      limits: [
        'No modela los créditos fiscales. El crédito fiscal por hijos, el crédito fiscal por ingresos del trabajo y los créditos educativos cambian la cifra final y no están en el cálculo.',
        'No modela las plusvalías, los ingresos por trabajo autónomo ni el tratamiento de los ingresos por encima de la base imponible del Social Security, donde el Medicare se sigue aplicando y el Social Security no.',
        'No modela los impuestos locales. Los impuestos sobre la renta de ciudad y de condado son distintos del tipo estatal.',
        'Los recuentos de periodos de pago son convencionales: 12 meses, 52 semanas, 260 días laborables o 2,080 horas para una semana de 40 horas a lo largo de 52 semanas. Quien cobra con otro calendario puede introducir la cifra anual.',
        'La aportación a una HSA o FSA se trata como una reducción del salario bajo la sección 125, que es lo que la libera del Social Security y del Medicare. Una aportación a una HSA hecha directamente desde una cuenta corriente cuenta como wages para el Social Security, y ese caso no está en el cálculo.',
        'Una aportación a un 401(k) por encima del límite anual de 2026 vuelve a estar parcialmente sujeta a las cargas sociales, y este cálculo las aplica sobre toda la aportación.',
        'No comprueba los límites anuales de las aportaciones. Una aportación a un 401(k) o a una HSA igual al sueldo entero deja el salario neto por debajo de cero, porque las cargas sociales siguen aplicándose.',
      ],
      faq: [
        {
          q: '¿Por qué mi salario neto es menor que el bruto menos el impuesto sobre la renta?',
          a: 'Porque el salario se reduce por el Social Security y el Medicare antes de calcular el impuesto sobre la renta. Esas son cargas sociales sobre el empleo, distintas del impuesto sobre la renta de la nómina.',
        },
        {
          q: '¿Una aportación a un 401(k) baja mi Social Security y mi Medicare?',
          a: 'No. Sale del salario antes de calcular el impuesto federal sobre la renta, pero para las cargas sociales sigue contando como wages, así que el Social Security y el Medicare se aplican sobre ella. Una aportación a una HSA o FSA que sale de la nómina es distinta: también sale de la base de esas cargas. Por eso se introducen por separado.',
        },
        {
          q: '¿Esto usa mi tramo de impuestos real?',
          a: 'Usa la tabla de tramos de 2026 y la deducción estándar de la situación fiscal, así que la cifra se acerca a lo que calcula un sistema de nóminas para quien cobra un salario y no tiene otros ingresos. No sabe nada de créditos, otras deducciones ni otros ingresos.',
        },
        {
          q: '¿Cuál es la diferencia entre el tipo efectivo y el marginal?',
          a: 'El tipo marginal es el tipo al que se grava el siguiente dólar de ingresos gravables, y es el tramo más alto al que llega el ingreso. El tipo efectivo es el impuesto total dividido por todos los ingresos, y es menor, porque los tramos más altos solo se aplican a la parte de los ingresos que los supera.',
        },
        {
          q: '¿Qué tipo estatal corresponde?',
          a: 'El que se aplica a tu propio tramo en tu estado. La mayoría de los estados grava por tramos, así que el tipo efectivo es menor que el tipo máximo. Ese único número es exacto en un estado con tipo plano y en un estado sin impuesto sobre la renta.',
        },
        {
          q: '¿Por qué el Social Security tiene tope y el Medicare no?',
          a: 'El Social Security tiene un máximo imponible que se fija cada año, $184,500 para 2026, y las ganancias por encima de él no tributan por Social Security. El Medicare no tiene techo, así que se aplica a cada dólar del salario.',
        },
        {
          q: '¿Sirve esto para calcular mi factura de impuestos?',
          a: 'No. Calcula el impuesto retenido de un salario. Una declaración de impuestos es otro cálculo: incluye otros ingresos, deducciones, créditos y los pagos ya realizados, y se presenta una vez al año en lugar de en cada periodo de pago.',
        },
      ],
      sources: [
        {
          label: 'IRS — Rev. Proc. 2025-32, ajustes por inflación para el ejercicio fiscal 2026',
          url: 'https://www.irs.gov/irb/2025-45_IRB',
        },
        {
          label: 'Social Security Administration — base imponible y COLA de 2026',
          url: 'https://www.ssa.gov/cola/',
        },
        {
          label: 'Social Security Administration — Publicación 15, Guía de impuestos del empleador',
          url: 'https://www.ssa.gov/pubs/EN-05-10035.pdf',
        },
        {
          label: 'IRS — Tax Topic 401, Salarios y wages',
          url: 'https://www.irs.gov/taxtopics/tc401',
        },
        {
          label: 'Social Security Administration — POMS RS 01402.038, Planes de salud con beneficios fiscales',
          url: 'https://secure.ssa.gov/poms.nsf/lnx/0301402038',
        },
        {
          label: 'IRS — Tax Topic 511, Retenciones',
          url: 'https://www.irs.gov/taxtopics/tc511',
        },
      ],
      relatedGuides: [
        { slug: 'net-pay-calculator-explained', title: 'Cómo se calcula el salario neto' },
      ],
    },

    'income-tax': {
      name: 'Calculadora del impuesto federal sobre la renta',
      title: 'Calculadora del impuesto federal sobre la renta 2026',
      description:
        'Calcula el impuesto federal sobre la renta de 2026 con el impuesto de tu estado, el estado civil y la deducción, y ve las tasas efectiva y marginal juntas.',
      short:
        'Impuesto federal y estatal sobre la renta de un año de ingresos, con ambas tasas a la vista.',
      category: 'Impuestos',
      methodNote:
        'Los brackets y la deducción estándar federales son las cifras de 2026 de la Rev. Proc. 2025-32, publicada el 3 de noviembre de 2025. El impuesto estatal se calcula a partir de los brackets de 2026, la deducción estándar, la exención personal y los créditos del estado que elijas, tomados de las tablas de Tax Foundation del 28 de abril de 2026. Las tablas de head of household, la deducción del impuesto federal y los créditos estatales vienen de los formularios de los propios estados. Los impuestos sobre la nómina que salen de un sueldo no forman parte de este cálculo; están en la calculadora de sueldo neto.',
      script: {
        stateDetected: 'Relleno con {state}: el estado del que viene la petición.',
        childrenTotal: 'Total de hijos que cumplen los requisitos: {count}',
      },
      fields: {
        grossIncome: 'Ingresos brutos del año',
        filingStatus: 'Situación fiscal',
        itemisedDeduction: 'Deducciones detalladas',
        standardDeduction: 'Deducción estándar',
        useStandard: 'Usar la deducción estándar',
        state: 'Estado',
        stateHint: 'para el impuesto estatal',
        stateNone: 'Sin estado',
        children: 'Hijos que cumplen los requisitos',
        childrenHint: 'por edad al final del año fiscal',
        childBand: 'Hijos de {range} años',
        stateTaxOverride: 'Tu propio impuesto estatal',
        stateTaxOverrideHint: 'déjalo vacío para usar el cálculo',
        preTax: 'Deducciones antes de impuestos',
        preTaxHint: '401(k), HSA, FSA al año',
        perYear: 'al año',
      },
      terms: {
        filingStatuses: {
          single: 'Soltero',
          married: 'Casado, declaración conjunta',
          head: 'Cabeza de familia',
        },
      },
      result: {
        headlineLabel: 'Impuesto federal sobre la renta',
        taxableIncome: 'Ingresos gravables',
        deductionApplied: 'Deducción aplicada',
        standardDeduction: 'Deducción estándar',
        itemisedDeduction: 'Deducción detallada',
        federalTax: 'Impuesto federal sobre la renta',
        stateTaxableIncome: 'Renta imponible estatal',
        stateCredits: 'Créditos estatales',
        stateChildCredit: 'Crédito estatal por hijos',
        federalTaxDeducted: 'Impuesto federal deducido',
        stateTax: 'Impuesto estatal sobre la renta',
        totalTax: 'Impuesto total',
        effectiveRate: 'Tipo efectivo',
        marginalRate: 'Tipo marginal',
        afterTax: 'Ingresos después de impuestos',
        note:
          'La deducción que se aplica es la mayor de las dos: la deducción estándar o la deducción detallada que se introduce a la izquierda. El impuesto estatal se calcula a partir del estado que eliges.',
      },
      resultNote:
        'La cifra es una obligación tributaria, no la cantidad retenida en una nómina. La cifra federal no incluye los créditos federales ni los pagos ya hechos durante el año; la cifra estatal incluye los créditos estatales que lleva el modelo.',
      chart: {
        title: 'Qué queda del ingreso',
        note: 'Una barra para el año, partida entre la parte que se queda con quien lee y la parte que va a impuestos.',
        xAxis: 'none',
        series: [
          { key: 'afterTax', label: 'Ingresos después de impuestos' },
          { key: 'federal', label: 'Impuesto federal sobre la renta' },
          { key: 'state', label: 'Impuesto estatal sobre la renta' },
        ],
      },
      formula:
        'renta imponible = ingresos brutos − deducciones antes de impuestos − deducción; impuesto = tabla de brackets aplicada a la renta imponible; impuesto estatal = los brackets del estado aplicados a los ingresos brutos ajustados menos la deducción estándar y la exención estatales, menos el impuesto federal pagado donde el estado lo permite, menos los créditos estatales',
      method: [
        'El cálculo parte de los ingresos brutos del año y resta las deducciones antes de impuestos, porque una aportación a un 401(k) o a una cuenta de salud no tributa como ingreso.',
        'Después viene la deducción. Se usa la deducción estándar de la situación fiscal salvo que se introduzcan deducciones detalladas, y se aplica la mayor de las dos. La deducción estándar de 2026 es $16,100 para un declarante soltero, $32,200 para una declaración conjunta de casados y $24,150 para cabeza de familia.',
        'Lo que queda son los ingresos gravables, y el impuesto es la tabla de tramos de 2026 aplicada a esa cifra. Cada tramo es un importe fijo de impuesto más un porcentaje de los ingresos por encima del suelo de ese tramo, tal como lo publica el IRS.',
        'Los dos tipos responden a preguntas distintas. El tipo marginal es el tipo al que se grava el siguiente dólar de ingresos gravables, que es el tramo más alto al que llega el ingreso. El tipo efectivo es el impuesto total dividido por todos los ingresos, y es menor porque los tramos más altos solo alcanzan a la parte de los ingresos que los supera.',
        'El impuesto estatal se calcula por su cuenta. El estado parte de los ingresos brutos ajustados, resta su propia deducción estándar y su exención personal cuando las concede como exclusiones, aplica sus brackets tramo a tramo y resta sus créditos. Los estados que conceden la exención o la deducción estándar como crédito en lugar de exclusión lo reciben sobre el impuesto, que es donde se cuentan esos créditos.',
        'Se usa la tabla de la situación fiscal elegida. Los estados que publican su propia tabla de head of household la usan, tomada de sus propios formularios, y los demás se calculan con la tabla de un solo declarante.',
        'Tres estados permiten deducir el impuesto federal sobre la renta pagado: Alabama, Misuri y Oregón. Allí la deducción sale del ingreso antes de aplicar los brackets del estado, con el límite y la parte que fija cada estado.',
        'Los créditos estatales se calculan con la edad de los hijos, porque es justo lo que determina. Nueva York paga $1,000 por un hijo menor de cuatro años y $500 por uno de cuatro a dieciséis, Minnesota paga $1,800 por un hijo menor de dieciocho y algunos estados no pagan nada por un hijo que pasa de cierta edad.',
      ],
      limits: [
        'No modela los créditos fiscales federales. El crédito federal por hijos, el crédito federal por ingresos del trabajo y los créditos educativos reducen el impuesto y no están en el cálculo.',
        'No modela la diferencia entre las plusvalías y los ingresos ordinarios, así que un año con ingresos de inversión se calcula con los tipos ordinarios.',
        'No modela la deducción por edad ni ninguna deducción fuera de los importes estándar y detallado que se introducen a la izquierda.',
        'No modela el impuesto por trabajo autónomo, que se cobra sobre los ingresos netos de quien trabaja por cuenta propia y tiene su propia base y su propio tipo.',
        'No modela la deducción de los impuestos estatales y locales pagados que muchos estados permiten dentro de sus deducciones detalladas.',
        'No modela los tipos de las ganancias de capital, los recargos que algunos estados aplican a los contribuyentes con ingresos altos ni los impuestos de ciudades y condados.',
        'No usa la tabla de head of household de Vermont, cuyos tipos de 2026 se publicaron como cifras preliminares, así que un head of household de Vermont se calcula con la tabla de un solo declarante.',
        'No lleva todos los créditos estatales. El crédito por ingresos ganados estatal está disponible para los estados que lo fijan como un porcentaje del crédito federal y para los tres que lo calculan con su propia escala, y el crédito por hijo está disponible para los estados cuyo crédito depende de la edad del hijo. Los créditos de los demás estados no están en el modelo.',
      ],
      faq: [
        {
          q: '¿Qué deducción se aplica?',
          a: 'La estándar, salvo que las deducciones detalladas sumen más. La calculadora muestra la deducción estándar de la situación fiscal y la cifra detallada una al lado de la otra, así que la comparación es de un vistazo.',
        },
        {
          q: '¿Cuál es la diferencia entre el tipo efectivo y el marginal?',
          a: 'El tipo marginal es el tipo al que se grava el siguiente dólar de ingresos gravables. El tipo efectivo es el impuesto total dividido por todos los ingresos, y es menor, porque los tramos por encima del primero solo se aplican a la parte de los ingresos que los supera.',
        },
        {
          q: '¿Por qué el impuesto da un salto en ciertos ingresos?',
          a: 'Ese es el límite de un tramo. Por encima de él, otro dólar se grava al tipo siguiente, así que el impuesto sube más deprisa que los ingresos. El tipo marginal indica en qué tramo está el ingreso.',
        },
        {
          q: '¿Esto incluye el Social Security y el Medicare?',
          a: 'No. Esas son cargas sociales que se cobran sobre un salario, con sus propios topes, y se calculan en la calculadora de salario neto.',
        },
        {
          q: '¿Qué es la cifra del impuesto estatal?',
          a: 'El impuesto que cobra el propio estado, calculado a partir de sus brackets de 2026, su deducción estándar, su exención personal y sus créditos. El estado se elige en la lista y la página lo rellena con el estado del que viene la petición cuando la red puede averiguarlo. Cambia el estado y toda la cifra cambia con él.',
        },
        {
          q: '¿Es esta la cantidad final?',
          a: 'Es el impuesto antes de los créditos y antes de los pagos ya realizados durante el año. Una declaración suma los créditos, suma todo lo demás que no se gravó por nómina y resta lo ya pagado.',
        },
        {
          q: '¿Puedo poner mi propio impuesto estatal?',
          a: 'Sí. El campo que hay bajo el estado acepta una cifra y sustituye el cálculo por ella. Por defecto está vacío y, mientras esté vacío, la página muestra el cálculo.',
        },
        {
          q: '¿Por qué la página pide la edad de cada hijo?',
          a: 'Porque los créditos fiscales estatales por hijos dependen de la edad del hijo. Nueva York paga $1,000 por un hijo menor de cuatro años y $500 por uno de cuatro a dieciséis, Minnesota paga $1,800 por un hijo menor de dieciocho y algunos estados no pagan nada por un hijo que pasa de cierta edad. Las bandas son las edades en las que los estados cortan, y el número de hijos en ellas cuenta también para el crédito por ingresos ganados.',
        },
      ],
      sources: [
        {
          label: 'IRS — Rev. Proc. 2025-32, ajustes por inflación para el ejercicio fiscal 2026',
          url: 'https://www.irs.gov/irb/2025-45_IRB',
        },
        {
          label: 'IRS — Tax Topic 505, Retenciones y pagos estimados de impuestos',
          url: 'https://www.irs.gov/taxtopics/tc505',
        },
        {
          label: 'IRS — Tax Topic 611, Impuesto sobre la renta',
          url: 'https://www.irs.gov/taxtopics/tc611',
        },
        {
          label: 'Tax Foundation — tipos del impuesto sobre la renta por estado, 2026',
          url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
        },
        {
          label: 'Tax Foundation — Facts & Figures 2026, tipos del impuesto sobre la renta por estado a 28 de abril de 2026',
          url: 'https://taxfoundation.org/data/all/state/2026-state-tax-data/',
        },
      ],
      relatedGuides: [
        { slug: 'income-tax-calculator-explained', title: 'Cómo se calcula el impuesto federal sobre la renta' },
      ],
    },

    'debt-payoff': {
      name: 'Calculadora de amortización de deudas',
      title: 'Calculadora de pago de deudas: avalancha y bola de nieve',
      description:
        'Compara cómo pagar varias deudas a la vez: solo mínimos, avalancha o bola de nieve, con los meses hasta quedar libre de deudas y el interés ahorrado.',
      short: 'Amortiza varias deudas a la vez y compara el orden.',
      category: 'Deuda',
      methodNote:
        'El modelo es una simulación mes a mes: los intereses se acumulan sobre el saldo al inicio del mes, cada deuda que sigue abierta toma su propio pago mínimo, y el dinero que sobra va a la deuda que has elegido.',
      fields: {
        debtName: 'Deuda',
        balance: 'Saldo',
        rate: 'Tipo de interés',
        minimum: 'Pago mínimo',
        addDebt: 'Añadir una deuda',
        removeDebt: 'Quitar esta deuda',
        extraPayment: 'Pago mensual extra',
        extraPaymentHint: 'además de cada pago mínimo',
      },
      terms: {
        strategies: {
          minimum: 'Solo mínimos',
          avalanche: 'Avalancha',
          snowball: 'Bola de nieve',
        },
        orderHints: {
          avalanche: 'el tipo de interés más alto primero',
          snowball: 'el saldo más pequeño primero',
        },
      },
      result: {
        headlineLabel: 'Interés ahorrado',
        interestSaved: 'Interés ahorrado frente a los pagos mínimos',
        monthsToFree: 'Meses hasta quedar libre de deudas',
        totalInterest: 'Interés total',
        totalPaid: 'Total pagado',
        minimumOnly: 'Solo mínimos',
        avalanche: 'Avalancha',
        snowball: 'Bola de nieve',
        minimumsNeverCover: 'Nunca se salda',
        minimumsNeverCoverNote:
          'A al menos una de estas deudas se le cobran más intereses en un mes de los que cubren los pagos, así que ese saldo crece en lugar de bajar. Una simulación que nunca salda las deudas no tiene un calendario terminado, así que no informa de meses ni de intereses: esas cifras describirían el final de la simulación, no las deudas.',
        note:
          'Avalancha paga primero la deuda con el tipo más alto y cuesta menos intereses. Bola de nieve salda antes el saldo más pequeño y termina esa deuda antes. La diferencia entre las dos es el precio del orden.',
      },
      resultNote:
        'Las tres simulaciones usan las mismas deudas y el mismo pago extra. Lo único que cambia es el orden en el que va el dinero extra.',
      chart: {
        title: 'El saldo con cada orden',
        note: 'Una simulación que nunca salda las deudas no aparece en el gráfico: su saldo crece, y esa línea describiría el final de la simulación, no un calendario. La línea del pago extra llega a cero.',
        xAxis: 'years',
        series: [
          { key: 'avalanche', label: 'Avalancha' },
          { key: 'snowball', label: 'Bola de nieve' },
          { key: 'minimumOnly', label: 'Solo mínimos' },
        ],
      },
      formula:
        'interés del mes = saldo al inicio del mes × tipo anual ÷ 12; cada deuda abierta toma su propio pago mínimo, primero los intereses y después el capital; el dinero que sobra va a la deuda que marca el orden',
      method: [
        'El cálculo es una simulación mes a mes. Al inicio de cada mes los intereses se cobran sobre el saldo y se suman a este. El dinero disponible ese mes es la suma de todos los pagos mínimos más el pago extra que introduces a la izquierda. Cada deuda que todavía tiene saldo toma su propio pago mínimo, y ese pago cubre primero sus intereses y después su capital.',
        'Una deuda saldada deja de recibir su pago mínimo, y ese mínimo se suma al dinero que va a la siguiente deuda. Ese es el mecanismo detrás de la diferencia entre los órdenes: la misma cantidad mensual, gastada en una deuda u otra, termina antes saldos diferentes.',
        'El orden avalanche envía el dinero extra primero a la deuda con el tipo de interés más alto. Es el orden que menos cuesta en dólares, porque los intereses que deja de generar son los más caros de los que se pagan.',
        'El orden bola de nieve envía el dinero extra primero al saldo más pequeño. Cuesta más intereses en total y salda antes una cuenta, que es otro tipo de resultado. La calculadora muestra los dos y el interés ahorrado en cada caso, de modo que se pueden comparar con las mismas cifras.',
      ],
      limits: [
        'No modela los tipos variables. Una tarjeta de crédito con tipo variable cambia los intereses según se mueva el índice, y el calendario de aquí supone que el tipo se mantiene donde se escribió.',
        'No modela las comisiones: los recargos por pago tardío, las comisiones por traspaso de saldo y las cuotas anuales de las tarjetas no están en el total.',
        'Carga los intereses una vez al mes. Una tarjeta de crédito que capitaliza a diario cobra algo más a lo largo del año, así que la cifra real de un saldo de tarjeta suele ser algo mayor que esta.',
        'No modela el tratamiento fiscal de los intereses, que en algunas deudas se pueden deducir y en otras no.',
        'No modela un cambio en los pagos mínimos, que los prestamistas a veces bajan por dificultad y a veces suben conforme baja el saldo.',
      ],
      faq: [
        {
          q: '¿Cuál es la diferencia entre avalanche y bola de nieve?',
          a: 'Solo el orden. Avalancha envía el dinero extra primero a la deuda con el tipo de interés más alto, y bola de nieve primero al saldo más pequeño. Las deudas, los pagos mínimos y el pago extra son los mismos en las dos simulaciones.',
        },
        {
          q: '¿Cuál de las dos ahorra más dinero?',
          a: 'Avalancha, en intereses. El dinero extra frena primero la deuda más cara, así que se acumulan menos intereses a lo largo de la vida de las deudas. La calculadora imprime la diferencia del interés ahorrado para cada orden.',
        },
        {
          q: '¿Por qué existe la bola de nieve si cuesta más?',
          a: 'Salda primero el saldo más pequeño, así que una deuda llega a cero antes. Ese es un resultado distinto del que miden los intereses, y la calculadora muestra los dos para compararlos con las mismas cifras.',
        },
        {
          q: '¿Cómo se calculan los intereses?',
          a: 'Sobre el saldo al inicio de cada mes, al tipo anual dividido entre doce, y se suman al saldo. Los pagos van después primero a esos intereses y después al capital.',
        },
        {
          q: '¿Qué pasa con el pago mínimo de una deuda saldada?',
          a: 'Se suma al dinero que va a la siguiente deuda, así que la cantidad mensual que va a las deudas nunca baja. Eso es lo que hace que las fechas de cancelación sean más cortas que la suma de los calendarios por separado.',
        },
        {
          q: '¿Esto tiene en cuenta una tarjeta de crédito que capitaliza a diario?',
          a: 'No. El modelo carga los intereses una vez al mes. Una tarjeta que capitaliza cada día cobra algo más a lo largo de un año, así que la cifra real de un saldo de tarjeta suele ser algo mayor que la de aquí.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Ask CFPB, preguntas y respuestas de consumo',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Herramientas para tarjetas de crédito y orientación al consumidor',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        { slug: 'debt-payoff-calculator-explained', title: 'Cómo funciona amortizar varias deudas' },
      ],
    },

    'debt-snowball': {
      name: 'Calculadora de bola de nieve',
      title: 'Calculadora de bola de nieve: primero el saldo menor',
      description:
        'Calculadora de bola de nieve: cada dólar libre va al saldo más pequeño primero, con los meses hasta quedar libre de deudas y los intereses que cuesta.',
      short: 'Primero se liquida el saldo más pequeño, con los meses hasta quedar sin deudas.',
      category: 'Deuda',
      methodNote:
        'El modelo es la simulación mes a mes que el sitio usa para cada orden de pago. La bola de nieve es uno de los órdenes; la calculadora de pago de deudas pasa las mismas deudas por los dos.',
      fields: {
        debtName: 'Deuda',
        balance: 'Saldo',
        rate: 'Tipo de interés',
        minimum: 'Pago mínimo',
        addDebt: 'Añadir una deuda',
        removeDebt: 'Quitar esta deuda',
        extraPayment: 'Pago mensual extra',
        extraPaymentHint: 'además de cada pago mínimo',
      },
      result: {
        headlineLabel: 'Interés ahorrado frente a los mínimos',
        monthsToFree: 'Meses hasta quedar libre de deudas',
        totalInterest: 'Interés total',
        totalPaid: 'Total pagado',
        minimumOnly: 'Solo mínimos',
        minimumsNeverCover: 'Nunca se salda',
        minimumsNeverCoverNote:
          'A al menos una de estas deudas se le cobran más intereses en un mes de los que cubren los pagos, así que ese saldo crece en lugar de bajar. Una simulación que nunca salda las deudas no tiene un calendario terminado, así que no informa de meses ni de intereses: esas cifras describirían el final de la simulación, no las deudas.',
        note: 'El orden de bola de nieve, con las deudas y el pago extra que introdujiste.',
      },
      resultNote:
        'Las dos líneas usan las mismas deudas y el mismo pago extra. Lo único que cambia es a dónde va el dinero extra.',
      chart: {
        title: 'El saldo con el orden de bola de nieve',
        note: 'Una simulación que nunca salda las deudas queda fuera: su saldo crece en lugar de bajar. La línea del pago extra llega a cero.',
        xAxis: 'years',
        series: [
          { key: 'order', label: 'Bola de nieve' },
          { key: 'minimumOnly', label: 'Solo mínimos' },
        ],
      },
      formula:
        'interés del mes = saldo al inicio del mes × tasa anual ÷ 12; cada deuda abierta recibe su pago mínimo; lo que queda va al saldo más pequeño y, una vez saldado, al siguiente',
      method: [
        'El cálculo es una simulación mes a mes. Al inicio de cada mes se cobran los intereses sobre el saldo y se suman a él. El dinero disponible ese mes es la suma de todos los pagos mínimos más el pago extra introducido a la izquierda.',
        'Con la bola de nieve el dinero extra va a la deuda con el saldo más pequeño. El pago cubre primero los intereses de ese mes y reduce el saldo con lo que sobra. Cuando la deuda queda saldada, su pago mínimo se suma al dinero que va al siguiente saldo más pequeño, así que la cantidad que sale de la cuenta cada mes no baja.',
        'Esa es toda la diferencia con el orden de avalancha: el mismo total mensual, dirigido a otra deuda. El saldo más pequeño llega a cero antes, y los intereses del plan completo son mayores que los que cobra la avalancha con las mismas cifras.',
      ],
      limits: [
        'No modela los tipos variables. Una tarjeta de crédito con tipo variable cambia los intereses según se mueva el índice, y el calendario de aquí supone que el tipo se mantiene donde se escribió.',
        'No modela las comisiones: los recargos por pago tardío, las comisiones por traspaso de saldo y las cuotas anuales de las tarjetas no están en el total.',
        'Carga los intereses una vez al mes. Una tarjeta de crédito que capitaliza a diario cobra algo más a lo largo del año, así que la cifra real de un saldo de tarjeta suele ser algo mayor que esta.',
        'No modela un cambio en los pagos mínimos, que los prestamistas a veces bajan por dificultades y a veces suben según baja el saldo.',
      ],
      faq: [
        {
          q: '¿Qué es el orden de bola de nieve?',
          a: 'Cada deuda recibe su pago mínimo y el dinero extra va a la deuda con el saldo más pequeño hasta saldarla. Después su pago mínimo se suma al dinero que va al siguiente saldo más pequeño, y así sucesivamente.',
        },
        {
          q: '¿Por qué la bola de nieve salda una deuda antes?',
          a: 'Porque el dinero extra apunta al saldo que necesita menos dólares para desaparecer. La deuda más pequeña llega a cero en los primeros meses y el pago que iba a ella queda libre para la siguiente.',
        },
        {
          q: '¿Cuánto cuesta la bola de nieve frente a la avalancha?',
          a: 'Más intereses en total, con las mismas deudas y el mismo pago extra. El dinero extra detiene primero el saldo más pequeño y no el más caro, así que los intereses caros se siguen cobrando por el camino. La calculadora de pago de deudas muestra la diferencia entre las dos simulaciones en dólares.',
        },
        {
          q: '¿Cómo se calculan aquí los intereses?',
          a: 'Sobre el saldo al inicio de cada mes, al tipo anual dividido por doce, y se suman al saldo. Los pagos van primero a esos intereses y después al capital.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Ask CFPB, preguntas y respuestas de consumo',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Herramientas para tarjetas de crédito y orientación al consumidor',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: 'Cómo funciona amortizar varias deudas',
        },
      ],
    },

    'debt-avalanche': {
      name: 'Calculadora de avalancha',
      title: 'Calculadora de avalancha: primero el interés más alto',
      description:
        'Calculadora de avalancha: cada dólar libre va al interés más alto primero, con los meses hasta quedar libre de deudas y los intereses que ahorra el orden.',
      short: 'Primero se liquida la deuda más cara, con el interés que ahorra el orden.',
      category: 'Deuda',
      methodNote:
        'El modelo es la simulación mes a mes que el sitio usa para cada orden de pago. La avalancha es uno de los órdenes; la calculadora de pago de deudas pasa las mismas deudas por los dos.',
      fields: {
        debtName: 'Deuda',
        balance: 'Saldo',
        rate: 'Tipo de interés',
        minimum: 'Pago mínimo',
        addDebt: 'Añadir una deuda',
        removeDebt: 'Quitar esta deuda',
        extraPayment: 'Pago mensual extra',
        extraPaymentHint: 'además de cada pago mínimo',
      },
      result: {
        headlineLabel: 'Interés ahorrado frente a los mínimos',
        monthsToFree: 'Meses hasta quedar libre de deudas',
        totalInterest: 'Interés total',
        totalPaid: 'Total pagado',
        minimumOnly: 'Solo mínimos',
        minimumsNeverCover: 'Nunca se salda',
        minimumsNeverCoverNote:
          'A al menos una de estas deudas se le cobran más intereses en un mes de los que cubren los pagos, así que ese saldo crece en lugar de bajar. Una simulación que nunca salda las deudas no tiene un calendario terminado, así que no informa de meses ni de intereses: esas cifras describirían el final de la simulación, no las deudas.',
        note: 'El orden de avalancha, con las deudas y el pago extra que introdujiste.',
      },
      resultNote:
        'Las dos líneas usan las mismas deudas y el mismo pago extra. Lo único que cambia es a dónde va el dinero extra.',
      chart: {
        title: 'El saldo con el orden de avalancha',
        note: 'Una simulación que nunca salda las deudas queda fuera: su saldo crece en lugar de bajar. La línea del pago extra llega a cero.',
        xAxis: 'years',
        series: [
          { key: 'order', label: 'Avalancha' },
          { key: 'minimumOnly', label: 'Solo mínimos' },
        ],
      },
      formula:
        'interés del mes = saldo al inicio del mes × tasa anual ÷ 12; cada deuda abierta recibe su pago mínimo; lo que queda va al interés más alto y, una vez saldado, al siguiente',
      method: [
        'El cálculo es una simulación mes a mes. Al inicio de cada mes se cobran los intereses sobre el saldo y se suman a él. El dinero disponible ese mes es la suma de todos los pagos mínimos más el pago extra introducido a la izquierda.',
        'Con la avalancha el dinero extra va a la deuda con el tipo de interés más alto. El pago cubre primero los intereses de ese mes y reduce el saldo con lo que sobra. Cuando la deuda queda saldada, su pago mínimo se suma al dinero que va al siguiente tipo más alto, así que la cantidad que sale de la cuenta cada mes no baja.',
        'El orden está elegido para detener primero los intereses más caros, así que con las mismas deudas y el mismo pago extra la avalancha cobra menos intereses de los dos órdenes. No salda un saldo tan pronto como la bola de nieve, y la calculadora muestra los meses en ambos casos.',
      ],
      limits: [
        'No modela los tipos variables. Una tarjeta de crédito con tipo variable cambia los intereses según se mueva el índice, y el calendario de aquí supone que el tipo se mantiene donde se escribió.',
        'No modela las comisiones: los recargos por pago tardío, las comisiones por traspaso de saldo y las cuotas anuales de las tarjetas no están en el total.',
        'Carga los intereses una vez al mes. Una tarjeta de crédito que capitaliza a diario cobra algo más a lo largo del año, así que la cifra real de un saldo de tarjeta suele ser algo mayor que esta.',
        'No modela un cambio en los pagos mínimos, que los prestamistas a veces bajan por dificultades y a veces suben según baja el saldo.',
      ],
      faq: [
        {
          q: '¿Qué es el orden de avalancha?',
          a: 'Cada deuda recibe su pago mínimo y el dinero extra va a la deuda con el tipo de interés más alto hasta saldarla. Después su pago mínimo se suma al dinero que va al siguiente tipo más alto, y así sucesivamente.',
        },
        {
          q: '¿Por qué la avalancha cuesta menos en intereses?',
          a: 'Porque el dinero extra cae sobre el saldo que se cobra más caro cada mes. Cada dólar de capital que sale de ese saldo detiene el tipo más alto del plan, así que se acumulan menos intereses durante la vida de las deudas.',
        },
        {
          q: '¿Cuánto ahorra la avalancha frente a los mínimos?',
          a: 'La calculadora muestra la diferencia entre la simulación de avalancha y esas mismas deudas pagadas solo con los mínimos. Es una cifra en dólares para los números que introdujiste, y queda vacía cuando los mínimos no saldan las deudas.',
        },
        {
          q: '¿Cómo se calculan aquí los intereses?',
          a: 'Sobre el saldo al inicio de cada mes, al tipo anual dividido por doce, y se suman al saldo. Los pagos van primero a esos intereses y después al capital.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Ask CFPB, preguntas y respuestas de consumo',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Herramientas para tarjetas de crédito y orientación al consumidor',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: 'Cómo funciona amortizar varias deudas',
        },
      ],
    },

    'amortization-calculator': {
      name: 'Calculadora de amortización',
      title: 'Calculadora de amortización: tabla del préstamo por años',
      description:
        'Calculadora de amortización: la cuota mensual de un préstamo a tipo fijo, los intereses totales y el capital, los intereses y el saldo de cada año.',
      short: 'La cuota mensual, los intereses totales y la tabla año a año de un solo préstamo.',
      category: 'Vivienda',
      methodNote:
        'La cuota, la tabla y el efecto de un pago extra de capital se explican abajo. La página modela el préstamo por sí solo: el impuesto sobre la propiedad, el seguro y la cuota de HOA no forman parte de ella.',
      fields: {
        loanAmount: 'Importe del préstamo',
        interestRate: 'Tipo de interés',
        annualFixed: 'anual, fijo',
        loanTerm: 'Plazo del préstamo',
        extraPrincipal: 'Capital adicional',
        perMonth: 'al mes',
        firstPayment: 'Primer pago',
        month: 'mes',
      },
      terms: {
        years: (n: number) => `${n} ${n === 1 ? 'año' : 'años'}`,
      },
      table: {
        heading: 'La tabla, año a año',
        year: 'Año',
        principal: 'Capital',
        interest: 'Intereses',
        balance: 'Saldo',
      },
      result: {
        headlineLabel: 'Cuota mensual (capital e intereses)',
        totalInterest: 'Intereses totales',
        totalPaid: 'Total pagado',
        paidOff: 'Último pago',
        note: 'La cuota, los intereses y el saldo, con los números que introdujiste.',
      },
      resultNote:
        'Cambia cualquier campo y la tabla se reconstruye mientras escribes. La aritmética se ejecuta en esta página; nada se envía a ninguna parte.',
      chart: {
        title: 'El saldo y los intereses, año a año',
        note: 'El saldo baja a medida que se paga el préstamo, y los intereses de cada año bajan con él.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Saldo' },
          { key: 'interest', label: 'Intereses pagados' },
        ],
      },
      formula: 'M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1)',
      method: [
        'La cuota mensual sale de la fórmula estándar de amortización, la misma que usa un prestamista:',
        'P es el importe prestado, r es el tipo anual dividido por doce y n es el plazo en meses. A partir de esa cifra la tabla se construye mes a mes: los intereses se cobran sobre el saldo pendiente al inicio del mes, y lo que queda de la cuota después de esos intereses reduce el saldo.',
        'La tabla agrupa los meses en años. Cada fila es un año de pagos: el capital que fue al saldo, los intereses cobrados y el saldo pendiente al cierre del año.',
        'Un pago mensual extra va al capital, así que reduce el saldo sobre el que se cobran los intereses del mes siguiente. La cuota sigue igual, el préstamo termina antes y los intereses totales bajan.',
      ],
      limits: [
        'Solo modela un tipo fijo. Un préstamo a tipo variable o una línea de crédito cambia sus intereses según se mueva el índice, y esta tabla supone que el tipo permanece donde se escribió.',
        'Cubre el préstamo solo. El impuesto sobre la propiedad, el seguro de vivienda y la cuota de HOA son gastos al lado del préstamo y no entran en estas cifras.',
        'No incluye comisiones: los gastos de apertura, los puntos, los costes de cierre y los recargos por pago tardío no están en el total.',
        'Supone un pago cada mes sin ninguno vencido ni atrasado, y un tipo que no cambia antes de que el préstamo quede saldado.',
      ],
      faq: [
        {
          q: '¿Qué es una tabla de amortización?',
          a: 'Es el préstamo escrito pago a pago: cuánto de cada pago son intereses, cuánto reduce el saldo y qué queda después. La tabla de esta página es esa misma, agrupada por años.',
        },
        {
          q: '¿Cómo se calcula la cuota mensual?',
          a: 'Con la fórmula estándar de amortización: M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1), donde P es el importe prestado, r es el tipo mensual y n es el número de pagos. La cuota es constante; solo cambia su reparto entre intereses y capital.',
        },
        {
          q: '¿Por qué los primeros pagos son casi todo intereses?',
          a: 'Porque los intereses se cobran sobre el saldo pendiente al inicio del mes, y en el primer año ese saldo está cerca de todo el préstamo. Así que los intereses se llevan la mayor parte de la cuota y la porción de capital es pequeña; a lo largo del plazo las dos se intercambian.',
        },
        {
          q: '¿Cuál es la cuota de un préstamo de $320,000 al 6.5% a 30 años?',
          a: 'Es $2,022.62 al mes, y los intereses durante toda la vida del préstamo son $408,140.64. En total se devuelven $728,140.64 por los $320,000 prestados.',
        },
        {
          q: '¿Qué pasa con el último pago?',
          a: 'Una cuota redondeada deja unos céntimos pendientes al final del plazo, así que el último pago se ajusta para cerrar el préstamo exactamente en cero. Los prestamistas ajustan el último pago de la misma forma.',
        },
        {
          q: '¿Un pago extra acorta el plazo o baja la cuota?',
          a: 'Acorta el plazo. El extra va al capital, así que el saldo sobre el que se cobran los intereses del mes siguiente es menor mientras la cuota sigue igual. El préstamo termina antes y los intereses totales bajan.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Cómo calcular el pago de una hipoteca',
          url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-calculate-my-mortgage-payment-en-144/',
        },
      ],
      relatedGuides: [
        {
          slug: 'how-to-read-an-amortization-schedule',
          title: 'Cómo leer un cuadro de amortización',
        },
        {
          slug: 'how-mortgage-amortization-works',
          title: 'Cómo funciona la amortización de una hipoteca',
        },
      ],
    },

  },
};
