// Contenido central de ConsentPro — Plataforma de Administración de Consentimientos
// con verificación de identidad (Begroup EC). Copy orientado a conversión (neuroventa).

export const LINKS = {
  login: 'https://demos.begroupec.com/Plataformas/ConsentApp/consentimientos-angular/login',
  begroup: 'https://begroupec.com',
  whatsapp: 'https://wa.me/593990000000?text=Hola%2C%20quiero%20una%20demo%20de%20ConsentPro',
  email: 'mailto:contacto@begroupec.com',
  distribuidor: 'https://wa.me/593990000000?text=Quiero%20ser%20distribuidor%20de%20ConsentPro',
}

export const NAV = [
  { label: 'Plataforma', href: '#plataforma' },
  { label: 'Verificación', href: '#verificacion' },
  { label: 'Certificados', href: '#certificados' },
  { label: 'Cumplimiento', href: '#cumplimiento' },
  { label: 'Planes', href: '#planes' },
  { label: 'Contacto', href: '#contacto' },
]

// Barra de confianza / autoridad (Cialdini: autoridad)
export const TRUST = [
  'Verificación biométrica con DIDIT',
  'Conforme a la LOPDP del Ecuador',
  'Certificados con QR verificable',
  'Encriptación AES-256',
  'Validación de cédula y RUC',
  'Alineado con la SPDP',
  'Trazabilidad por titular',
]

// HERO — Atención (AIDA)
export const HERO = {
  badge: 'Consentimientos + verificación de identidad · LOPDP Ecuador',
  title: 'Consentimientos con identidad verificada y',
  titleAccent: 'valor probatorio',
  body: 'El titular confirma su identidad por biometría facial, SMS o email, acepta el consentimiento y recibe un certificado con QR verificable. Tú demuestras el cumplimiento de la LOPDP sin papeles, sin hojas de cálculo y sin dudas.',
  ctaPrimary: 'Solicitar una demo',
  ctaSecondary: 'Ingresar a la plataforma',
  stats: [
    { value: '4', label: 'Métodos de verificación de identidad' },
    { value: 'QR', label: 'Certificado verificable por cualquiera' },
    { value: '100%', label: 'Trazable y exportable por titular' },
  ],
}

// El problema / contexto de riesgo (neuroventa: aversión a la pérdida)
export const RISK = {
  eyebrow: 'Por qué importa ahora',
  title: 'Sin prueba de quién aceptó, el consentimiento no te protege',
  body: 'La LOPDP exige que cada tratamiento tenga una base legal válida y demostrable. Un "acepto" en un correo o un PDF firmado a distancia no prueba que la persona correcta dio su consentimiento. Si no puedes demostrarlo, la sanción la asumes tú.',
  stats: [
    { value: 'Hasta 1%', label: 'de la facturación anual por infracciones leves a la LOPDP' },
    { value: 'Hasta 0,7%', label: 'adicional acumulable por infracciones graves' },
    { value: '15 días', label: 'para atender los derechos del titular antes de incumplir' },
  ],
  points: [
    'No puedes probar que fue la persona real quien aceptó — solo un correo.',
    'Consentimientos dispersos en PDFs, WhatsApp y hojas de cálculo.',
    'Revocaciones que nunca se aplican a tiempo en tus sistemas.',
    'Sin evidencia lista cuando la SPDP solicita un descargo.',
  ],
}

// Casos reales registrados por la SPDP (neuroventa: prueba social + autoridad + urgencia)
// Fuente: Superintendencia de Protección de Datos Personales (SPDP), resoluciones del 1 dic 2025.
export const SPDP = {
  eyebrow: 'Esto ya está pasando en Ecuador',
  title: 'La SPDP ya sanciona el consentimiento que no se puede demostrar',
  body: 'El 1 de diciembre de 2025, la Superintendencia de Protección de Datos Personales emitió sus primeras sanciones por infracciones graves a la LOPDP. Las dos tienen la misma raíz: consentimiento mal gestionado. Y 2026 es el año en que inician los operativos de control efectivos.',
  quote: 'El tratamiento de datos exige rigor, transparencia y responsabilidad proactiva.',
  quoteAuthor: 'Superintendencia de Protección de Datos Personales',
  cases: [
    {
      org: 'LIGAPRO',
      sub: 'Liga Profesional de Fútbol · app “Fan ID”',
      fine: 'US$ 259.644',
      detail: 'Tuvo que notificar a 14.398 titulares que su consentimiento era inválido y eliminar sus datos personales.',
    },
    {
      org: 'FEF',
      sub: 'Federación Ecuatoriana de Fútbol · app “Fan FEF”',
      fine: 'US$ 194.856',
      detail: 'Obligada a actualizar su RAT, implementar su política de datos, notificar el consentimiento inválido y eliminar los datos.',
    },
  ],
  highlight: { figure: '≈ US$ 450.000', label: 'en multas combinadas, por no poder demostrar un consentimiento válido' },
  tiein: 'ConsentPro previene exactamente esto: identidad verificada, finalidad explícita y un certificado con QR desde el primer “acepto”. La evidencia que a estas organizaciones les faltó.',

  // Información útil: lo que la SPDP ya exige (neuroventa: crea la necesidad)
  obligacionesTitle: 'Lo que la SPDP ya te exige',
  obligacionesIntro: 'No es opcional ni a futuro: estas obligaciones ya están vigentes para toda empresa que trate datos en Ecuador. ConsentPro te ayuda a cumplir varias de ellas, no solo el consentimiento.',
  obligaciones: [
    { t: 'Registrar tu Delegado de Protección de Datos', d: 'El DPDP del sector privado debía registrarse ante la SPDP (Resolución SPDP-2025-0028-R).', cp: true },
    { t: 'Mantener el RAT actualizado', d: 'Un Registro de Actividades de Tratamiento con finalidades, base legal, categorías y plazos de conservación.', cp: true },
    { t: 'Obtener consentimiento válido', d: 'Libre, específico, informado e inequívoco. Sin casillas premarcadas, opt-out por omisión ni engaño.', cp: true },
    { t: 'Entregar el aviso de privacidad', d: 'Informar al titular la finalidad, la base legal y los destinatarios al momento de recolectar sus datos.', cp: true },
    { t: 'Notificar brechas en 5 días hábiles', d: 'Toda vulneración de seguridad debe reportarse a la SPDP dentro de 5 días, y al titular si hay alto riesgo.', cp: false },
    { t: 'Atender los derechos del titular', d: 'Acceso, rectificación, eliminación, oposición, portabilidad y revocación, dentro de los plazos de ley.', cp: true },
  ],

  // Multas exactas (sector privado)
  multas: [
    { nivel: 'Infracción leve', rango: '0,1 % – 0,7 %', base: 'de los ingresos anuales del responsable' },
    { nivel: 'Infracción grave', rango: '0,7 % – 1,0 %', base: 'de los ingresos anuales, más cese y supresión de datos' },
  ],

  // Línea de tiempo (neuroventa: urgencia)
  fechasTitle: 'La fiscalización ya empezó',
  fechas: [
    { fecha: '26 may 2023', hito: 'Entra en vigor el régimen sancionatorio de la LOPDP' },
    { fecha: 'Nov–Dic 2025', hito: 'Ventana de registro obligatorio del Delegado (sector privado)' },
    { fecha: '1 Dic 2025', hito: 'Primeras sanciones graves: LIGAPRO y FEF' },
    { fecha: '2026', hito: 'Inician los operativos de control efectivos en todo el país' },
  ],

  source: 'Fuentes: SPDP — primeras sanciones por infracción grave (Art. 68 LOPDP, 1 dic 2025); Resoluciones SPDP-2025-0022-R (cálculo de multas) y SPDP-2025-0028-R (registro de Delegados); régimen sancionatorio LOPDP, Arts. 68 y 71. spdp.gob.ec',
}

// Métodos de verificación de identidad — diferenciador clave
export const VERIFICACION = {
  eyebrow: 'Verificación de identidad',
  title: 'No basta con un "acepto". Confirma quién está detrás',
  body: 'ConsentPro verifica la identidad del titular antes de registrar su consentimiento. Eliges el método según el nivel de riesgo de cada trámite.',
  methods: [
    {
      key: 'biometria',
      title: 'Biometría facial',
      badge: 'Máxima seguridad',
      desc: 'Verificación de rostro y prueba de vida con DIDIT. La identidad del titular queda confirmada de forma inequívoca.',
    },
    {
      key: 'sms',
      title: 'Código por SMS',
      badge: 'Rápido',
      desc: 'Código de un solo uso al celular del titular. Verificación ágil para trámites de bajo riesgo.',
    },
    {
      key: 'email',
      title: 'Código por email',
      badge: 'Universal',
      desc: 'Validación por correo con código de un solo uso. Ideal cuando no tienes el número del titular.',
    },
    {
      key: 'cedula',
      title: 'Validación de cédula y RUC',
      badge: 'Ecuador',
      desc: 'Cruce automático de cédula y RUC ecuatorianos para confirmar que los datos del titular son reales.',
    },
  ],
}

// Módulos / funciones principales (features reales del backend)
export const MODULOS = [
  {
    key: 'formularios',
    title: 'Formularios públicos por enlace',
    desc: 'Crea un formulario de consentimiento y compártelo por enlace, QR o WhatsApp. El titular firma desde su celular, sin instalar nada ni crear cuenta.',
    tag: 'Recolección',
  },
  {
    key: 'certificados',
    title: 'Certificados con valor legal',
    desc: 'Cada firma genera un certificado PDF con los datos, la fecha y hora, el logo de tu empresa y un código QR verificable. Evidencia lista para auditoría.',
    tag: 'Evidencia',
  },
  {
    key: 'titulares',
    title: 'Gestión de titulares por empresa',
    desc: 'Una ficha por persona con todos sus consentimientos activos, históricos y revocados. Búsqueda inmediata por cédula, correo o nombre.',
    tag: 'Personas',
  },
  {
    key: 'baja',
    title: 'Portal de revocación y baja',
    desc: 'El titular revoca su consentimiento o solicita su baja desde un portal propio. Queda registrado con sello de tiempo para que actúes a tiempo.',
    tag: 'Derechos',
  },
  {
    key: 'consulta',
    title: 'Consulta pública por cédula',
    desc: 'El titular consulta y descarga sus propios consentimientos firmados con solo ingresar su cédula. Transparencia que exige la ley, automática.',
    tag: 'Transparencia',
  },
  {
    key: 'estadisticas',
    title: 'Dashboard y estadísticas',
    desc: 'Mide consentimientos otorgados, revocados y pendientes por período. Reportes de verificación listos para tu DPDP o la autoridad.',
    tag: 'Control',
  },
]

// Certificado — sección dedicada
export const CERTIFICADO = {
  eyebrow: 'Prueba que resiste',
  title: 'El certificado que convierte un "acepto" en evidencia',
  body: 'Cada consentimiento genera un certificado PDF firmado, con marca de tiempo y un código QR que cualquiera puede escanear para verificar su autenticidad. Tu prueba de cumplimiento, en un solo documento.',
  features: [
    'Datos del titular y de tu empresa',
    'Fecha y hora exactas de la firma',
    'Método de verificación de identidad usado',
    'Código QR de verificación independiente',
    'Logo de tu empresa y página de autorización',
    'Almacenamiento seguro y exportable',
  ],
}

// Cómo funciona — pasos reales
export const PASOS = [
  {
    n: '01',
    title: 'Crea tu formulario',
    desc: 'Defines las finalidades, la base legal y el texto del consentimiento. Eliges el método de verificación de identidad.',
  },
  {
    n: '02',
    title: 'Compártelo',
    desc: 'Envías el enlace o el QR por WhatsApp, correo o lo incrustas en tu web. El titular accede desde su celular.',
  },
  {
    n: '03',
    title: 'El titular verifica y acepta',
    desc: 'Confirma su identidad por biometría, SMS o email, lee la finalidad y otorga su consentimiento de forma libre e informada.',
  },
  {
    n: '04',
    title: 'Recibes la evidencia',
    desc: 'Se genera el certificado con QR y queda en la ficha del titular. Listo para demostrar cumplimiento o atender una baja.',
  },
]

// Multi-empresa y modelo de canal (distribuidores)
export const ESCALA = {
  eyebrow: 'Diseñado para escalar',
  title: 'Una cuenta, varias empresas, roles claros',
  body: 'ConsentPro separa los datos por empresa y organiza el acceso por roles. Ideal para estudios jurídicos, grupos empresariales y distribuidores que gestionan el cumplimiento de varios clientes.',
  roles: [
    { name: 'Empresa', desc: 'Crea formularios, administra titulares y emite certificados de su propia operación.' },
    { name: 'Distribuidor', desc: 'Gestiona y da de alta varias empresas. Monetiza el cumplimiento como un servicio.' },
    { name: 'Administrador', desc: 'Supervisión global, estadísticas y control de toda la plataforma.' },
    { name: 'Titular', desc: 'Consulta sus consentimientos, descarga certificados y ejerce sus derechos.' },
  ],
}

// Beneficios
export const BENEFICIOS = [
  {
    title: 'Prueba quién aceptó, no solo que aceptó',
    desc: 'La verificación de identidad convierte un consentimiento ordinario en evidencia que distingue a la persona real.',
  },
  {
    title: 'De la dispersión al registro único',
    desc: 'Todos los consentimientos de tu organización en un solo lugar, buscables y exportables, en vez de carpetas y correos.',
  },
  {
    title: 'Respeta los plazos legales',
    desc: 'Revocaciones y derechos del titular gestionados dentro de los términos que exige la LOPDP, con alertas claras.',
  },
  {
    title: 'Cero papeleo para tu cliente',
    desc: 'El titular firma desde su celular en segundos. Más consentimientos completados, menos fricción.',
  },
]

// Cumplimiento — derechos del titular y marco legal
export const DERECHOS = [
  { code: 'Acceso', desc: 'Saber qué datos se tratan y con qué finalidad.' },
  { code: 'Rectificación', desc: 'Corregir datos inexactos o desactualizados.' },
  { code: 'Eliminación', desc: 'Solicitar la supresión cuando proceda.' },
  { code: 'Oposición', desc: 'Oponerse al tratamiento por motivos legítimos.' },
  { code: 'Portabilidad', desc: 'Recibir y transferir sus datos en formato estructurado.' },
  { code: 'Revocación', desc: 'Retirar el consentimiento otorgado en cualquier momento.' },
]

export const CUMPLIMIENTO = {
  eyebrow: 'Marco legal',
  title: 'Construido sobre la LOPDP del Ecuador',
  body: 'ConsentPro traduce los requisitos de la Ley Orgánica de Protección de Datos Personales y los lineamientos de la Superintendencia de Protección de Datos Personales (SPDP) en flujos concretos. El consentimiento que captura es libre, específico, informado e inequívoco — y siempre demostrable.',
  pillars: [
    { title: 'Consentimiento válido', desc: 'Libre, específico, informado e inequívoco, con finalidad y base legal explícitas.' },
    { title: 'Principio de responsabilidad', desc: 'Demuestras el cumplimiento con registros y certificados, no con promesas.' },
    { title: 'Seguridad de los datos', desc: 'Encriptación AES-256, autenticación y almacenamiento controlado de la evidencia.' },
  ],
}

// Testimonios (Cialdini: prueba social)
export const TESTIMONIOS = [
  {
    quote: 'La biometría lo cambió todo. Antes teníamos "aceptos" por correo que no probaban nada; ahora cada consentimiento tiene identidad verificada y un certificado con QR.',
    name: 'María Fernanda Cárdenas',
    role: 'Delegada de Protección de Datos',
    org: 'Grupo comercial · Guayaquil',
  },
  {
    quote: 'Cuando llegó una solicitud de un titular, la resolvimos el mismo día y exportamos la evidencia en segundos. Nos quitó el miedo a una inspección de la SPDP.',
    name: 'Andrés Villacís',
    role: 'Gerente de Cumplimiento',
    org: 'Clínica privada · Quito',
  },
  {
    quote: 'Gestionamos el cumplimiento de varios clientes desde una sola cuenta y lo facturamos como servicio. Para un estudio como el nuestro, es un nuevo ingreso.',
    name: 'Paola Iza',
    role: 'Socia · Consultora legal',
    org: 'Estudio jurídico · Cuenca',
  },
]

// Planes (modelo real: por método de verificación)
export const PLANES = [
  {
    name: 'Esencial',
    price: 'Para empezar',
    desc: 'Para PYMES que necesitan ordenar y demostrar sus consentimientos.',
    features: [
      'Formularios públicos por enlace y QR',
      'Verificación por SMS y email',
      'Certificados PDF con QR',
      'Ficha de titular y bitácora',
      'Consulta pública por cédula',
    ],
    cta: 'Solicitar demo',
    featured: false,
  },
  {
    name: 'Profesional',
    price: 'El más elegido',
    desc: 'Para organizaciones con un DPDP y procesos de cumplimiento activos.',
    features: [
      'Todo lo de Esencial',
      'Verificación biométrica facial (DIDIT)',
      'Validación de cédula y RUC',
      'Portal de revocación y baja',
      'Dashboard y estadísticas',
      'Múltiples usuarios y soporte prioritario',
    ],
    cta: 'Solicitar demo',
    featured: true,
  },
  {
    name: 'Multiempresa',
    price: 'A medida',
    desc: 'Para estudios, grupos y distribuidores que gestionan varias empresas.',
    features: [
      'Varias empresas en una cuenta',
      'Datos separados por organización',
      'Roles y permisos por distribuidor',
      'Reportes por empresa',
      'Acompañamiento de implementación',
      'API de verificación para integraciones',
    ],
    cta: 'Hablar con ventas',
    featured: false,
  },
]

export const FAQ = [
  {
    q: '¿Qué hace diferente a ConsentPro de un formulario común?',
    a: 'ConsentPro verifica la identidad del titular antes de registrar el consentimiento — por biometría facial, SMS o email — y genera un certificado con código QR verificable. No solo guardas que alguien aceptó: pruebas quién lo hizo, cuándo y para qué finalidad.',
  },
  {
    q: '¿La verificación biométrica es confiable?',
    a: 'Sí. Usamos DIDIT, un proveedor especializado en verificación de identidad con reconocimiento facial y prueba de vida. El titular confirma su identidad en segundos desde su celular y la evidencia queda asociada a su consentimiento.',
  },
  {
    q: '¿Los certificados tienen validez legal?',
    a: 'Cada certificado guarda el titular, la finalidad, la base legal, el método de verificación, la fecha y hora, y un QR de verificación independiente. Eso es precisamente la evidencia que exige el principio de responsabilidad de la LOPDP.',
  },
  {
    q: '¿El titular necesita instalar una app o crear cuenta?',
    a: 'No. El titular accede por un enlace o QR, verifica su identidad y firma desde el navegador de su celular. También puede consultar y descargar sus consentimientos después con solo su cédula.',
  },
  {
    q: '¿Sirve para gestionar varias empresas o clientes?',
    a: 'Sí. El plan Multiempresa permite administrar el cumplimiento de varias razones sociales desde una sola cuenta, con datos separados y roles. Es ideal para estudios jurídicos y para distribuidores que ofrecen el cumplimiento como servicio.',
  },
  {
    q: '¿Cómo se protegen los datos?',
    a: 'Con encriptación AES-256, autenticación segura y almacenamiento controlado. Tú decides quién accede mediante roles y permisos, y toda operación queda registrada.',
  },
]

// Programa de distribuidores (oportunidad comercial — neuroventa B2B)
export const DISTRIBUIDOR = {
  eyebrow: 'Programa de distribuidores',
  title: 'Convierte el cumplimiento LOPDP en tu próximo ingreso recurrente',
  body: 'Toda empresa en Ecuador debe cumplir la LOPDP, y pocas saben cómo. Como distribuidor de ConsentPro das de alta y administras a tus propias empresas-cliente desde una sola cuenta, con tu marca y tu margen.',
  perks: [
    'Gestiona varias empresas-cliente bajo tu cuenta',
    'Precios preferenciales sin pago anticipado',
    'Capacitación y soporte de Begroup',
    'Un servicio que tus clientes necesitan por ley',
  ],
  cta: 'Quiero ser distribuidor',
}
