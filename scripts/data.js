/* ============================================
   PORTFOLIO - Arturo Cid Ruiz
   Contenido del sitio (fuente única de datos)

   Para agregar un proyecto, certificado o experiencia
   basta con añadir un objeto a la lista correspondiente.
   Las rutas de archivos son relativas a la raíz del sitio.
   ============================================ */

var PORTFOLIO_DATA = {

  // ---------- Proyectos ----------
  // Los proyectos con el mismo nombre/marca se agrupan con `group`.
  //
  // Campos de cada proyecto:
  //   title, url, group, kind (tipo de sitio)
  //   description  → qué es (1–2 frases)
  //   features     → lista "Qué hace" (opcional; si está vacía no se muestra)
  //   howItWorks   → pasos "Cómo funciona" (opcional; si está vacía no se muestra)
  //   tags         → tecnologías o tipo de proyecto
  //   image        → captura propia en assets/img/proyectos/ (opcional).
  //                  Si no hay, se genera una captura automática del sitio.
  //   repo         → enlace al código fuente (opcional)
  //   private      → true si el sitio requiere inicio de sesión
  //   featured     → true para mostrarlo en la página principal
  //   demo         → true si el sitio usa datos de prueba
  //   status       → 'en desarrollo' | 'prototipo' (vacío = en producción)
  //   url: null    → app, bot o automatización sin sitio público (se muestra un ícono)
  //
  //   pending      → true mientras falte completar la información (no se destaca)
  projectGroups: [
    {
      id: 'cuyox3',
      name: 'CuyoX3',
      icon: 'bi-stars',
      summary: 'Mi emprendimiento de software a la medida: sistemas de gestión, bots de WhatsApp, plataformas con IA, tiendas y sitios. Cada producto vive en su propio subdominio de cuyox3.com.',
      // Redes de la marca: se muestran en el encabezado del grupo y en la sección de Instagram
      instagram: { handle: '@cuyo_x3', url: 'https://www.instagram.com/cuyo_x3/' },
      reels: [
        'https://www.instagram.com/reel/DeS6wXkEqUk/',
        'https://www.instagram.com/reel/DeC_4PJjvhg/'
      ]
    },
    { id: 'corporativo-juridico', name: 'Corporativo Jurídico', icon: 'bi-bank', summary: 'Presencia web del corporativo jurídico y fiscal, en dos dominios.' },
    { id: 'maf', name: 'MAF / Mafrinsa', icon: 'bi-gear-wide-connected', summary: 'Sitios corporativos para empresas de automatización industrial e ingeniería.' },
    { id: 'clientes', name: 'Otros clientes', icon: 'bi-briefcase', summary: 'Sitios web desarrollados para negocios de distintos sectores.' },
    { id: 'apps', name: 'Apps y punto de venta', icon: 'bi-phone', summary: 'Apps nativas para iPhone y Android y software de escritorio: productividad, control de asistencia y punto de venta.' },
    { id: 'python', name: 'Automatización con Python', icon: 'bi-filetype-py', summary: 'Scrapers de novedades legales, avisos por WhatsApp, procesamiento de audio e IA.' }
  ],

  projects: [
    {
      "title": "Orcofi",
      "url": "https://orcofi.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Oficina virtual",
      "description": "Oficina virtual para despachos de derecho fiscal mexicano con un equipo de agentes de IA que estudia cada asunto junto con el abogado. Requiere inicio de sesión.",
      "features": [
        "Expedientes (asuntos) y clientes con plazos, tareas en tablero, faltantes por pedir y línea de tiempo de actos",
        "Agentes de IA configurables: profesión, modelo y proveedor, criticidad, skills y leyes que pueden consultar",
        "Biblioteca de leyes (CFF, LFPCA y más) dividida por artículo, con búsqueda, subrayados y citas verificadas",
        "Sala de juntas donde varios agentes opinan, se critican y un moderador sintetiza; dictámenes e informes descargables",
        "Simulación de juicio ante el Tribunal con magistrado, partes y perito para preparar el caso",
        "Calendario de vencimientos con cálculo de plazos del CFF y avisos por correo",
        "Portal público para que el cliente vea el avance de su asunto sin usuario ni contraseña"
      ],
      "howItWorks": [
        "Aplicación de una sola página en React, compilada con Vite y con rutas de React Router.",
        "Una API REST protegida con sesión y token CSRF guarda despachos, miembros, asuntos, clientes y documentos.",
        "Los documentos se indexan por fragmentos para que los agentes citen solo lo que está en la biblioteca y cada cita se pueda abrir.",
        "La oficina se actualiza en vivo por WebSockets: las respuestas de los agentes llegan mientras se generan.",
        "Cada despacho elige su proveedor y modelo de IA con su propia llave y ve el consumo de tokens y su costo."
      ],
      "tags": [
        "React",
        "Vite",
        "IA multiagente",
        "WebSockets",
        "API REST",
        "Derecho fiscal"
      ],
      "private": true,
      "featured": true
    },
    {
      "title": "ITS Seguridad",
      "url": "https://its.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Sistema de gestión",
      "description": "Sistema integral para una empresa de seguridad electrónica: reúne en una sola plataforma la captación de clientes, la tienda, las cotizaciones, el servicio técnico en campo, la facturación, los fraccionamientos y el control de acceso, con consultas por WhatsApp. Requiere inicio de sesión.",
      "features": [
        "Portal público con tienda en línea, carrito, blog, registro de clientes y encuesta de satisfacción por enlace",
        "Cotizaciones con partidas, contratos y bolsas de horas de soporte",
        "Órdenes de servicio en campo con folio, llegada y salida con GPS, evidencia fotográfica, firma del cliente, rutas del día y encuesta",
        "Facturas preparadas para CFDI 4.0, pagos, gastos, garantías y pólizas de mantenimiento",
        "Fraccionamientos: viviendas, residentes, cuotas de mantenimiento, reserva de zonas comunes y avisos",
        "Control de acceso de visitantes con pase QR validado a la entrada y a la salida, lectores QR y cámaras lectoras de placas",
        "Asistente con IA en la app, en el chat del sitio y en WhatsApp, que responde con datos reales según el rol del usuario"
      ],
      "howItWorks": [
        "Una sola API REST en Django con JWT atiende la web, iOS, Android y el bot de WhatsApp; el contrato OpenAPI genera los tipos del frontend.",
        "La app está hecha con Expo y React Native: el mismo código funciona en web, iOS y Android, con diseño adaptable.",
        "PostgreSQL con pgvector para la búsqueda semántica; folios consecutivos sin huecos y reglas que la propia base de datos hace cumplir.",
        "Los permisos por rol (admin, operador, técnico, cliente, residente) se aplican antes de consultar; el técnico nunca ve el teléfono ni el correo del cliente.",
        "Los correos y mensajes de WhatsApp salen por una cola con tareas programadas, y los archivos se entregan con enlaces firmados que caducan."
      ],
      "tags": [
        "Django",
        "Expo / React Native",
        "PostgreSQL + pgvector",
        "IA (Claude)",
        "WhatsApp",
        "OpenAPI"
      ],
      "private": true,
      "featured": true
    },
    {
      "title": "Gymnasio",
      "url": "https://gymasio.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Sistema de gestión",
      "description": "Sistema para operar uno o varios gimnasios: socios, membresías, cobros, clases, punto de venta, CRM y control de acceso con biométricos, tarjetas y QR. Incluye una app web para los socios. Requiere inicio de sesión.",
      "features": [
        "Membresías: venta, renovación, congelamiento, cambio de plan con prorrateo y cobro recurrente con reintentos y avisos",
        "Recepción en vivo y control de acceso con QR dinámico de 30 segundos, tarjetas NFC/RFID, huella o rostro con consentimiento, y torniquetes",
        "Servicio local por sucursal que sigue abriendo la puerta aunque se caiga el internet (lectores ZKTeco)",
        "Caja y punto de venta con turnos, arqueo, reembolsos, inventario y órdenes de compra a proveedores",
        "Clases con reservas, lista de espera y kiosco de autoservicio; entrenamiento personal con paquetes, evaluaciones e IMC",
        "CRM con prospectos y pases de prueba, campañas por segmento, puntos de lealtad, encuestas NPS y alerta de riesgo de baja",
        "App del socio (PWA) con QR de acceso, clases, entrenamiento, puntos, pagos y recibos"
      ],
      "howItWorks": [
        "API en FastAPI asíncrona con SQLAlchemy 2 y PostgreSQL, organizada como monolito modular con migraciones Alembic.",
        "Cada gimnasio queda aislado en la base de datos con Row-Level Security.",
        "Backoffice y app del socio en React 19 con TypeScript, Vite y TanStack Query, con un cliente tipado generado del OpenAPI.",
        "La nube y el servicio local de cada sucursal comparten el mismo motor de decisión de acceso.",
        "Tareas periódicas para cobros, recordatorios y campañas; webhooks salientes firmados y API pública con llaves y permisos."
      ],
      "tags": [
        "FastAPI",
        "React 19 + TypeScript",
        "PostgreSQL (RLS)",
        "Control de acceso",
        "Biometría",
        "PWA"
      ],
      "private": true,
      "featured": true
    },
    {
      "title": "CuiBot",
      "url": "https://bots.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Bot de WhatsApp",
      "description": "Plataforma para que tu WhatsApp conteste solo: cada cuenta vincula su número con un QR y desde un panel decide qué responde el bot, qué contesta la IA y a quién escribirle. Sin API oficial ni cobro por mensaje.",
      "features": [
        "Vinculación de uno o varios WhatsApp por cuenta escaneando un QR desde el panel, sin tocar el servidor",
        "Preguntas frecuentes con coincidencia exacta, parcial o por expresión regular, y respuestas con IA de Gemini acotadas por un contexto propio de cada pregunta",
        "Editor de flujos en diagrama: se arrastran pasos (mensaje, pregunta con captura, respuesta con IA, salto a otro flujo o cierre) y se unen con flechas",
        "Bandeja de conversaciones para leer y contestar a mano, con contactos, etiquetas, silenciado de chats y galería de los archivos recibidos",
        "Envíos programados y masivos a contactos, etiquetas o grupos, con pausas y topes para cuidar el número; boletines de noticias armados a partir de feeds",
        "Bitácora y métricas: qué se preguntó, qué contestó el bot, las preguntas más usadas y cuándo falló la IA",
        "API externa con claves por conexión para que un CRM, una tienda u otro sistema mande WhatsApp por tu número, con planes de suscripción pagados con tarjeta"
      ],
      "howItWorks": [
        "El bot está hecho con BuilderBot y Baileys (Node + TypeScript) y mantiene una sesión de WhatsApp por cada número vinculado.",
        "El panel en Django + DRF es la fuente de verdad. El bot lee su configuración por HTTP y sigue funcionando con la última que leyó si el panel no responde.",
        "La interfaz es una SPA en React con rutas por pantalla y un editor de diagramas propio.",
        "Los cobros de suscripción pasan por Mercado Pago, Stripe o Conekta, detrás de una interfaz común.",
        "La app móvil para Android e iOS está hecha en Kotlin Multiplatform y Compose; es cliente de la misma API, guarda el token JWT en el almacén seguro del teléfono y está en fase MVP."
      ],
      "tags": [
        "WhatsApp",
        "BuilderBot",
        "Baileys",
        "Gemini",
        "Django REST",
        "React",
        "Kotlin Multiplatform"
      ],
      "private": true,
      "featured": true
    },
    {
      "title": "Crítico Fiscal",
      "url": "https://fiscal.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Buscador jurídico",
      "description": "Buscador de legislación y jurisprudencia fiscal de México que reúne en un solo lugar las leyes fiscales federales, las sentencias favorables al contribuyente y los listados oficiales del SAT y del DOF, para encontrar precedentes ganadores sin recorrer cada portal de gobierno.",
      "features": [
        "Leyes fiscales vigentes (CFF, ISR, IVA, IEPS, Ley Aduanera y Ley Federal de los Derechos del Contribuyente) artículo por artículo, con jurisprudencia y artículos correlacionados",
        "Sentencias y tesis del TFJA, la SCJN y PRODECON clasificadas automáticamente como favorables o desfavorables, con la síntesis del argumento ganador",
        "Búsqueda unificada que ignora acentos y orden de las palabras, con filtros por fuente, autoridad, año y sentido de la resolución",
        "Asistente en lenguaje natural que responde solo sobre las resoluciones indexadas, en general o sobre una sentencia concreta",
        "Listado 69-B del SAT (EFOS) y publicaciones de interés fiscal del Diario Oficial de la Federación",
        "Enlaces verificados que abren el documento exacto en la fuente oficial, no la portada del sitio",
        "Panel de estadísticas y actualización de fuentes por palabras clave y rango de fechas, manual o programada"
      ],
      "howItWorks": [
        "Un scraper por fuente (TFJA, SCJN, PRODECON, DOF y SAT) con reintentos, deduplicación y aislamiento de fallos: si un portal cae, los demás siguen.",
        "Un clasificador léxico transparente, sin caja negra, puntúa cada resolución y extrae los pasajes que ganaron el juicio.",
        "El asistente interpreta la pregunta con reglas auditables y la IA (Gemini) redacta solo sobre las sentencias recuperadas (RAG); sin IA responde con una plantilla.",
        "API REST con Django REST Framework y frontend en React + Vite con diseño mobile-first.",
        "Corre en Docker detrás de Nginx con HTTPS; la búsqueda diaria de novedades puede programarse con Celery o cron."
      ],
      "tags": [
        "Django",
        "Django REST Framework",
        "React",
        "Web scraping",
        "IA (RAG)",
        "Derecho fiscal"
      ],
      "featured": true
    },
    {
      "title": "Alineación y Balanceo Cruzer",
      "url": "https://taller.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Sitio + tienda + panel",
      "description": "Sitio, tienda en línea y sistema de gestión para un taller de alineación, balanceo, llantas y suspensión en Tlalnepantla. Es una demostración: productos, precios y pagos son de prueba.",
      "features": [
        "Página del taller con servicios, horario, ubicación, testimonios y formulario de contacto",
        "Agenda de citas en línea con horarios disponibles según el servicio y la capacidad del taller",
        "Tienda con buscador de llantas por medida (ancho, perfil y rin), carrito y pago con tarjeta, OXXO o transferencia",
        "Compra de llantas con instalación agendada en el mismo paso, y cuenta del cliente para seguir pedidos y citas",
        "Panel del taller: tablero con ventas y stock bajo, pedidos, citas, mensajes, usuarios y configuración",
        "Inventario con etiquetas QR imprimibles, escáner con la cámara, conteo físico, importación CSV e historial de movimientos",
        "Gestión de la tienda: ofertas, cupones, banners, envíos y catálogos de categorías, marcas y proveedores"
      ],
      "howItWorks": [
        "Frontend en React con Vite, React Router y componentes con Tailwind CSS; las páginas se cargan bajo demanda.",
        "Los datos se piden a una API REST (/api/v1) con caché de consultas, y los formularios se validan con Zod.",
        "La agenda calcula los horarios libres con el horario semanal, la duración de cada turno y la capacidad por turno.",
        "Pagos preparados para Mercado Pago y Stripe; en la demostración se usa una pantalla de pago simulado.",
        "El panel grafica las métricas con Recharts y lee las etiquetas QR con la cámara del teléfono; se sirve detrás de Nginx."
      ],
      "tags": [
        "React",
        "Vite",
        "Tailwind CSS",
        "E-commerce",
        "Inventario QR",
        "Citas en línea"
      ],
      "demo": true,
      "featured": true
    },
    {
      "title": "NutriGym",
      "url": "https://nutrigym.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Aplicación web",
      "description": "Panel de progreso físico que registra comidas con una foto del plato, lee los datos del reloj inteligente con IA y explica cada músculo y ejercicio en un atlas anatómico 3D.",
      "features": [
        "Diario por foto: la IA reconoce el plato y estima calorías, proteína, carbohidratos, grasa y porciones; el resultado queda como borrador editable en el horario del día",
        "Lectura de capturas del reloj inteligente: sueño, pasos, calorías activas, duración del entrenamiento y pulso",
        "Panel con indicadores de la semana, gráfica de evolución, mapa de constancia de 28 días e historial",
        "Atlas 3D de un cuerpo humano real con más de 450 músculos y el esqueleto completo, por capas, con nombres en español y ficha de origen e inserción",
        "Modo articulado con 13 ejercicios animados (sentadilla, peso muerto, press de banca, dominadas…) que iluminan los músculos según el esfuerzo de cada fase",
        "Coach con IA que hace un análisis semanal y responde preguntas usando tus registros reales"
      ],
      "howItWorks": [
        "Backend en FastAPI con SQLAlchemy y plantillas HTML, sin framework de frontend.",
        "El visor 3D usa Three.js con un modelo anatómico armado a partir de BodyParts3D y Z-Anatomy.",
        "Las fotos de platos y del reloj se analizan con Google Gemini.",
        "Los ejercicios se animan con un esqueleto articulado y cinemática inversa en el navegador."
      ],
      "tags": [
        "FastAPI",
        "Three.js",
        "Google Gemini",
        "Visión por computadora",
        "Anatomía 3D",
        "Nutrición"
      ],
      "status": "prototipo"
    },
    {
      "title": "CuyoX3",
      "url": "https://cuyox3.com/",
      "group": "cuyox3",
      "kind": "Sitio principal",
      "description": "Sitio principal de mi emprendimiento de diseño creativo y desarrollo web, con servicios web y soluciones tecnológicas personalizadas.",
      "features": [
        "Presenta seis líneas de servicio: automatización conversacional, software y plataformas digitales, diseño e impresión 3D, electrónica y hardware, diseño UX/UI e infraestructura y soporte",
        "Paquetes de chatbot (Esencial, Profesional y Avanzado) con un botón que abre WhatsApp con el mensaje de cotización ya escrito",
        "Sectores atendidos, proceso de trabajo en seis pasos (del diagnóstico al soporte), testimonios y preguntas frecuentes",
        "Formulario de contacto que registra al prospecto en el sistema de administración de la empresa y avisa por correo",
        "Botón flotante de WhatsApp y enlaces a las redes de la marca",
        "Reúne los productos de la marca en subdominios propios"
      ],
      "howItWorks": [
        "Aplicación de una sola página en React con TypeScript, compilada con Vite y con estilos en Tailwind CSS (paleta oscura con acentos neón).",
        "El formulario envía el prospecto a una API en Django REST Framework; si la API no responde, abre el correo como respaldo.",
        "Cada prospecto entra al CRM del sistema de administración, donde se puede convertir en cliente.",
        "Un contenedor con Nginx sirve la landing, el panel y la API bajo el mismo dominio con HTTPS."
      ],
      "tags": [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Django REST",
        "Captura de leads"
      ]
    },
    {
      "title": "CuyoX3 Administración",
      "url": "https://cuyox3.com/panel/",
      "group": "cuyox3",
      "kind": "Sistema de gestión",
      "description": "Sistema de administración para una empresa de servicios: reúne clientes, cotizaciones, facturación, gastos, bancos, impuestos, empleados y nómina en un solo panel que funciona en web, iPhone y Android. Requiere inicio de sesión.",
      "features": [
        "CRM con clientes, contactos, niveles de descuento, embudo de oportunidades y conversión de los prospectos que llegan desde la landing",
        "Catálogo de productos y servicios con claves SAT e inventario; proyectos, cotizaciones, contratos recurrentes (igualas) y bolsas de horas",
        "Facturas preparadas para CFDI 4.0 con complementos de pago y notas de crédito, importación de XML, proveedores, gastos recurrentes y activos fijos",
        "Tesorería: cuentas bancarias, importación de estados de cuenta en CSV, conciliación con pagos y gastos, presupuestos y flujo de efectivo",
        "Calendario de obligaciones fiscales (IVA, ISR, DIOT, IMSS), registro de pagos de impuestos e IVA estimado",
        "Recursos humanos: expediente, asistencia con geocerca GPS, vacaciones y ausencias según la LFT, días festivos, incidencias, préstamos y recibos de nómina",
        "Espacio propio para cada empleado (asistencia, horas, vacaciones, recibos), portal del cliente con sus cotizaciones y facturas, y reportes exportables a CSV y Excel"
      ],
      "howItWorks": [
        "API REST en Django y Django REST Framework, organizada por módulos (ventas, finanzas, RR. HH.) con permisos por rol: administrador, finanzas, ventas, RR. HH., empleado y cliente.",
        "Un solo código en Expo (React Native) genera el panel web y las apps de iOS y Android, con sesión JWT y React Query.",
        "Las reglas de negocio viven en una capa de servicios: montos con decimales exactos, folios consecutivos y bitácora de auditoría en cada operación importante.",
        "Un programador de tareas calcula alertas con semáforo, vencimientos y recordatorios, y envía avisos por correo y WhatsApp.",
        "Los documentos privados (comprobantes, facturas, expedientes) solo se entregan con enlaces firmados."
      ],
      "tags": [
        "Django REST Framework",
        "Expo / React Native",
        "PostgreSQL",
        "JWT",
        "CFDI 4.0",
        "Nómina"
      ],
      "private": true,
      "status": "en desarrollo"
    },
    {
      "title": "Maker Things",
      "url": "https://makerthing.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Plataforma SaaS",
      "description": "Plataforma para publicar en TikTok, Instagram, Facebook, YouTube, LinkedIn y X desde un solo editor y comparar las métricas de la misma publicación en todas las redes, pensada para marcas, agencias y equipos de marketing.",
      "features": [
        "Editor único con texto propio por red, validado contra los límites reales de cada plataforma antes de programar",
        "Programación de publicaciones con calendario, reintentos automáticos y registro de cada intento",
        "Métricas unificadas: la misma publicación comparada lado a lado en cada red, con actualización periódica",
        "Gestión después de publicar: borrar, editar el texto o fijar la publicación en cada red donde su API lo permite",
        "Espacios de trabajo con roles (propietario, administrador, editor y analista) y grupos de acceso para equipos y clientes",
        "Herramientas de contenido: zonas seguras, contraste, paleta de colores, quitar metadatos, detección de contenido generado con IA, constructor de UTM y tendencias de YouTube",
        "Registro con correo o con Google y planes de suscripción con cobro en línea (Mercado Pago, Stripe y Conekta)"
      ],
      "howItWorks": [
        "Backend en Django con API REST y una SPA en React 19 con tema claro y oscuro.",
        "Cada red se conecta por OAuth y su API oficial; los tokens se guardan cifrados y se renuevan antes de caducar.",
        "Celery publica a la hora programada y recolecta las métricas en segundo plano, fuera de la petición web.",
        "Un conector por red traduce las métricas de cada plataforma a un vocabulario común para poder compararlas.",
        "Se despliega con Docker Compose detrás de Nginx con HTTPS."
      ],
      "tags": [
        "Django",
        "React",
        "Celery",
        "OAuth",
        "APIs de redes sociales",
        "SaaS"
      ],
      "private": true
    },
    {
      "title": "Bacidental",
      "url": "https://dental.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Sistema de gestión",
      "description": "Software en línea para consultorios dentales: el dentista lleva pacientes, citas, expediente clínico, recetas e inventario de uno o varios consultorios, con planes de suscripción. Requiere inicio de sesión.",
      "features": [
        "Consultorios, pacientes y citas en calendario, con sincronización opcional con Google Calendar",
        "Expediente clínico: historia clínica, odontograma con numeración FDI, notas de evolución firmadas que ya no se pueden alterar y consentimientos",
        "Recetas, reportes y cotizaciones en PDF con el logo del consultorio",
        "Inventario de material con aviso de existencias bajas e imágenes clínicas de cada paciente",
        "Centro de cumplimiento que ayuda con las NOM: bitácora de accesos, residuos RPBI, ciclos de esterilización y lista de revisión del consultorio",
        "Subcuentas de asistente con permisos por rol e inicio de sesión con Google",
        "Planes Gratis, Pro e Ilimitado con pago en línea, y una portada pública con calculadora de costo"
      ],
      "howItWorks": [
        "API REST en Django con tokens; los datos de cada dentista quedan aislados de los demás.",
        "Aplicación de una sola página en React con diseño adaptable para celular y escritorio.",
        "Los PDF se generan con ReportLab; las imágenes clínicas no son públicas y se entregan solo con sesión.",
        "Los límites de cada plan se calculan contando los registros reales, y el cobro va por Mercado Pago o Conekta.",
        "Cada consulta o cambio en datos clínicos queda en una bitácora de auditoría."
      ],
      "tags": [
        "Django REST",
        "React",
        "PDF",
        "Google Calendar",
        "Suscripciones",
        "Expediente clínico"
      ],
      "private": true
    },
    {
      "title": "LopezVilla Capacitación",
      "url": "https://cursos.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Plataforma de cursos",
      "description": "Plataforma de cursos jurídico-fiscales para un despacho: cursos grabados y en vivo, aulas virtuales con tareas y el sitio institucional del despacho en un solo lugar.",
      "features": [
        "Catálogo de cursos grabados y en vivo por categoría, con temario por secciones y lecciones en video",
        "Avance del alumno por lección y sección «Mis cursos»",
        "Transmisiones en vivo desde el navegador con cámara y micrófono, chat y contador de espectadores en tiempo real",
        "Panel del instructor para crear y editar cursos, secciones y lecciones",
        "Salones (aulas virtuales) con publicaciones, comentarios, tareas, entregas y calificaciones",
        "Cupones de descuento, reseñas de 1 a 5 estrellas y carrusel de avisos (leyes, cursos, conferencias)",
        "Páginas del despacho: la firma, el equipo, áreas de práctica, industrias, eventos y contacto"
      ],
      "howItWorks": [
        "Frontend en React con Vite y React Router; la sesión se guarda en Zustand.",
        "API REST en Django con JWT que se renueva sola, y permisos por rol (alumno, instructor, administrador).",
        "Las transmisiones en vivo usan WebRTC entre navegadores; Django Channels sirve como servidor de señalización por WebSocket.",
        "Corre sobre Daphne (ASGI) con PostgreSQL, detrás de Nginx."
      ],
      "tags": [
        "Django",
        "React",
        "WebRTC",
        "WebSockets",
        "JWT",
        "LMS"
      ],
      "status": "en desarrollo"
    },
    {
      "title": "NEOrobotics",
      "url": "https://neorobotics.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Sitio corporativo",
      "description": "Sitio de una empresa de robots de servicio con catálogo por sector, planes y contacto, más un simulador 3D en el que el visitante traza una ruta y ve al robot recorrerla.",
      "features": [
        "Catálogo de robots con filtros por sector y ficha de cada línea (aplicaciones, galería y parámetros)",
        "Páginas propias de drones y de brazos robóticos",
        "Simulador 3D jugable: trazas la ruta con el ratón o el dedo y el robot la recorre mostrando mapeo SLAM, LiDAR 360°, evasión de obstáculos, coordinación de flota y regreso a la base de carga",
        "Historias de clientes, planes y formulario de contacto que guarda cada mensaje y avisa por correo",
        "Modo día y noche que sigue al dispositivo o se fija con un botón",
        "Panel de administración para editar catálogo, sectores, planes, historias, mensajes, menú, logo, color y aviso de privacidad"
      ],
      "howItWorks": [
        "Sitio y panel en React con Vite y React Router; el simulador usa Three.js y solo se descarga cuando aparece en pantalla.",
        "El contenido se pide a una API en FastAPI con SQLAlchemy.",
        "Con la base vacía, se carga sola con sectores, líneas de robots y planes de inicio.",
        "Se publica en Docker detrás de Nginx."
      ],
      "tags": [
        "React",
        "Vite",
        "Three.js",
        "FastAPI",
        "Simulador 3D",
        "CMS propio"
      ]
    },
    {
      "title": "CuyoX3 Aseguradora",
      "url": "https://ase-guradora.cuyox3.com/",
      "group": "cuyox3",
      "kind": "Sistema de gestión",
      "description": "Sistema interno para que los ajustadores levanten reportes de accidentes vehiculares con fotografías y un evaluador los revise con una segunda opinión de IA y el cruce de metadatos de las fotos, para detectar inconsistencias y reclamos inflados antes de pagar.",
      "features": [
        "Alta de reportes de siniestro vehicular: asegurado, vehículo (NIV, placas, kilometraje), hechos, daños, clima, luz, terceros, testigos y autoridad",
        "Tres fotografías distintas por reporte y ubicación por tres vías: la que escribe el ajustador, el GPS del dispositivo y los metadatos EXIF de cada foto",
        "Segunda opinión de IA sobre las fotos: gravedad del 1 al 10, partes dañadas, seriedad, reparación probable y costo estimado",
        "Panel de evaluación que enfrenta lo declarado por el ajustador con lo que ve la IA, con mapa de cada ubicación",
        "Cruce automático de fecha, hora y lugar contra los metadatos de las fotos, con conteo de inconsistencias y una nota final sugerida del 1 al 3",
        "Tres roles (ajustador, evaluador y administrador) con información separada: el ajustador nunca ve la valoración de la IA ni la del evaluador",
        "Reporte en PDF descargable con todos los datos, las tres fotografías y la valoración del ajustador"
      ],
      "howItWorks": [
        "Aplicación Django con plantillas del servidor; qué ve cada rol se decide en las vistas, para que ninguna plantilla filtre datos confidenciales.",
        "Al guardar el reporte, las fotos van a un modelo de visión con la misma rúbrica que ve el ajustador y su respuesta se guarda aparte.",
        "Se leen fecha, GPS, orientación y dispositivo del EXIF sin reescribir nunca el archivo original, que es la evidencia.",
        "La dirección se obtiene una sola vez por geocodificación inversa con Google Maps y el PDF se genera con ReportLab.",
        "Corre en Docker con Gunicorn detrás de Nginx con HTTPS, que el navegador exige para entregar la geolocalización."
      ],
      "tags": [
        "Django",
        "Python",
        "IA de visión",
        "EXIF",
        "Google Maps",
        "ReportLab",
        "Docker"
      ],
      "private": true
    },
    {
      "title": "Candylandia Store",
      "url": "https://candylandiastore.mx/",
      "group": "clientes",
      "kind": "Tienda en línea",
      "repo": "https://github.com/Cuyox3/candylandyastore",
      "description": "Tienda de dulces importados con catálogo administrable, carrito y pago en línea. Empezó como un sitio en HTML, CSS y JavaScript con pedidos por WhatsApp y la migré a una arquitectura con React y una API en FastAPI, para que el catálogo viva en una base de datos y los cambios del panel se publiquen al instante.",
      "features": [
        "Catálogo de productos con categorías, etiquetas y fotos",
        "Botón «Lo quiero» que agrega al carrito, y página de pago con tarjeta, OXXO o SPEI (Conekta), transferencia o efectivo al recibir",
        "Secciones de mayoreo, testimonios, preguntas frecuentes y boletín",
        "Panel de administración con inicio de sesión para gestionar productos, categorías, etiquetas e imágenes",
        "Pedidos en el panel con cambio de estado, costo de envío, control de existencias opcional y correos de confirmación",
        "Exportación del catálogo en Excel y PDF, importación desde Excel y bandeja de mensajes de contacto"
      ],
      "howItWorks": [
        "El frontend en React 18 + Vite se compila y lo sirve Nginx dentro de un contenedor.",
        "Una API en FastAPI (sobre Gunicorn) expone el catálogo y el panel; usa SQLAlchemy y Alembic sobre PostgreSQL.",
        "El panel se protege con tokens JWT y contraseñas cifradas con bcrypt; las fotos se procesan con Pillow.",
        "Todo corre con Docker Compose en un VPS, detrás de Nginx con HTTPS de Let's Encrypt, y se despliega con un solo script (deploy.sh)."
      ],
      "tags": [
        "React",
        "Vite",
        "FastAPI",
        "PostgreSQL",
        "Docker",
        "Nginx"
      ],
      "featured": true
    },
    {
      "title": "Inversión Inmobiliaria",
      "url": "https://inversioninmobiliaria.casa/",
      "group": "clientes",
      "kind": "Portal inmobiliario",
      "description": "Portal para comprar, rentar o vender casas, departamentos, terrenos y locales en la Ciudad de México. Por dentro funciona como sistema de gestión para asesores: CRM de clientes, agenda de visitas y publicación de propiedades con membresías de pago.",
      "features": [
        "Catálogo público por tipo y operación (casas, departamentos, locales y terrenos, en renta o venta), con buscador y ficha de cada propiedad",
        "Ficha técnica en PDF y descarga de las fotos de la propiedad en ZIP, para compartir con clientes",
        "Agenda de visitas en línea desde cada propiedad; el asesor puede sincronizarlas con su propio Google Calendar",
        "Cuenta de usuario para publicar, editar, pausar y eliminar sus propiedades, con un cupo según su plan",
        "Membresías y propiedades destacadas de pago (pago único o suscripción), con créditos de destacado e historial de pagos",
        "CRM con cartera de clientes (presupuesto, zona de interés, próximo seguimiento), rutas de visitas y registro de gastos",
        "Programa de socios: catálogo de las propiedades de la inmobiliaria listo para compartir, más servicios de apoyo como avalúo, escrituración, crédito hipotecario y póliza jurídica"
      ],
      "howItWorks": [
        "Proyecto en Django dividido en apps: sitio público, propiedades, CRM, pagos y agenda.",
        "Las páginas públicas solo muestran anuncios publicados y dentro de su cupo, mediante un filtro central.",
        "Los cobros pasan por Mercado Pago, Stripe o Conekta detrás de una sola interfaz, y los webhooks confirman cada orden.",
        "Cada asesor vincula su cuenta de Google por OAuth; la cita se guarda aunque Google falle.",
        "Los catálogos PDF se generan en el servidor con las fotos reducidas. El sitio incluye sitemap, manual de uso contextual y documentos legales."
      ],
      "tags": [
        "Django",
        "Python",
        "CRM inmobiliario",
        "Google Calendar",
        "Pasarelas de pago",
        "PDF",
        "SEO"
      ]
    },
    {
      "title": "Nadia Arzate · Doctora en Derecho",
      "url": null,
      "group": "clientes",
      "kind": "Sitio de marca personal",
      "description": "Sitio de marca personal para una doctora en Derecho en la Ciudad de México. Presenta su trayectoria y sus servicios jurídicos, fiscales y administrativos, y recibe solicitudes de asesoría.",
      "features": [
        "Portada con la presentación profesional y el perfil",
        "Secciones de formación académica, experiencia profesional y aptitudes",
        "Servicios: derecho fiscal, derecho empresarial y corporativo, gestión administrativa y peritaje en documentos cuestionados",
        "Formulario de contacto que guarda cada solicitud para darle seguimiento desde un panel de administración"
      ],
      "howItWorks": [
        "Landing en React compilada con Vite, con paleta vino y dorado tomada del logo.",
        "Una API en Django REST Framework recibe los mensajes de contacto, con límite de envíos por visitante.",
        "Los mensajes se marcan como atendidos desde el admin de Django.",
        "Se despliega con Docker Compose detrás de Nginx."
      ],
      "tags": [
        "React",
        "Vite",
        "Django REST",
        "Docker",
        "Marca personal"
      ]
    },
    {
      "title": "Data Proyectos",
      "url": "https://dataproyectos.mx/",
      "group": "clientes",
      "kind": "Sitio corporativo",
      "description": "Sitio de una consultora de arquitectura de información que ayuda a las empresas a ordenar sus datos, definir indicadores reales y tomar decisiones con evidencia. Capta prospectos desde la propia página.",
      "features": [
        "Portada que expone los problemas típicos: indicadores inconsistentes, datos dispersos y dependencia de personas clave",
        "Sección de metodología: modelo de datos, reglas de negocio, indicadores y decisiones con evidencia",
        "Servicios de capacitación, servicios administrativos y gestión de proyectos, cada uno con su especialista asignado",
        "Sección de expertos con su rol y una frase de cada uno",
        "Captura de prospectos con el correo desde el pie de página, que se guarda para darle seguimiento"
      ],
      "howItWorks": [
        "Landing en React 19 con Vite e iconos de Lucide.",
        "Servicios y expertos se cargan desde una API en Django REST Framework y se administran desde el admin de Django.",
        "Los prospectos se guardan con su origen y una marca de leído para el seguimiento.",
        "La página incluye metaetiquetas SEO y Open Graph."
      ],
      "tags": [
        "React",
        "Vite",
        "Django REST",
        "Captura de leads",
        "SEO"
      ],
      "status": "en desarrollo"
    },
    {
      "title": "AlfaKernel",
      "url": "https://alfakernel.com/",
      "group": "clientes",
      "kind": "Sitio web",
      "description": "Sitio web de AlfaKernel.",
      "pending": true,
      "features": [],
      "howItWorks": [],
      "tags": [
        "Tecnología"
      ]
    },
    {
      "title": "Empaques y Maquinados N",
      "url": "https://empaquesymaquinadosn.com/",
      "group": "clientes",
      "kind": "Sitio corporativo",
      "description": "Página web para empresa de empaques y maquinados industriales.",
      "features": [
        "Catálogo de productos y servicios",
        "Galería de trabajos realizados"
      ],
      "howItWorks": [],
      "tags": [
        "HTML5",
        "CSS3",
        "JavaScript",
        "SEO"
      ]
    },
    {
      "title": "Corporativo Jurídico",
      "url": "https://corporativojuridico.mx/",
      "group": "corporativo-juridico",
      "kind": "Sitio corporativo",
      "description": "Sitio de un despacho jurídico especializado en defensa fiscal en la Ciudad de México. Presenta sus áreas de práctica y resuelve dudas frecuentes para que el cliente agende una consulta.",
      "features": [
        "Menú circular interactivo con 9 áreas de práctica (fiscal, corporativo, laboral, penal, civil, mercantil, amparo, inmobiliario y administrativo); cada una muestra su descripción y su imagen",
        "Servicios fiscales: consultoría preventiva, litigio y amparos, devoluciones de impuestos, defensa penal fiscal, recuperación de mercancía decomisada y juicios fiscales",
        "Sección «Quiénes somos» con misión y visión, y página «Sobre nosotras» con los valores del despacho",
        "Preguntas frecuentes por temas: procedimientos ante el SAT, confidencialidad, costos y colaboración con contadores",
        "Botón flotante de WhatsApp, página de contacto y mapa de ubicación"
      ],
      "howItWorks": [
        "SPA en React 19 con Vite y SWC, con tres rutas de React Router.",
        "Las animaciones y el efecto parallax están hechos con Motion; los fondos son secuencias de imágenes que cambian con el scroll.",
        "Los estilos usan Tailwind CSS v4 con una paleta por área de práctica.",
        "La página trae datos estructurados schema.org (LegalService), sitemap, robots.txt y metaetiquetas SEO por página."
      ],
      "tags": [
        "React 19",
        "Vite",
        "Tailwind CSS v4",
        "Motion",
        "SEO",
        "Despacho jurídico"
      ],
      "status": "en desarrollo"
    },
    {
      "title": "Corporativo Jurídico Fiscal",
      "url": "https://corporativojuridicofiscal.com.mx/",
      "group": "corporativo-juridico",
      "kind": "Sitio web",
      "description": "Sitio web del Corporativo Jurídico Fiscal.",
      "pending": true,
      "features": [],
      "howItWorks": [],
      "tags": [
        "Legal",
        "Fiscal"
      ]
    },
    {
      "title": "MAF Automation",
      "url": "https://mafautomation.com.mx/",
      "group": "maf",
      "kind": "Sitio corporativo + catálogo + panel",
      "description": "Sitio corporativo y catálogo de equipos de una empresa de automatización industrial, con panel para publicar maquinaria y herramientas internas para cotizar y llevar órdenes de trabajo. Muestra cada línea de servicio con una portada animada que avanza al hacer scroll.",
      "features": [
        "Portada inmersiva: una animación cuadro por cuadro que avanza con el scroll y recorre las cinco líneas de servicio",
        "Páginas por servicio: desarrollo de maquinaria, mantenimiento industrial, ingeniería (PLC, robótica y seguridad industrial), refacciones e importación de equipos, y manufactura (corte láser CNC, dobladora CNC, tratamientos térmicos y maquinados)",
        "Catálogo público de equipos con ficha: especificaciones técnicas, ventajas clave, aplicaciones, galería técnica y botón de contacto por WhatsApp",
        "Ficha de producto con recorrido animado al hacer scroll, generado a partir de un video del equipo",
        "Panel de administración con inicio de sesión para publicar, editar y eliminar equipos, subir fotos y un video, y ver el estado del procesamiento",
        "Panel de herramientas internas instalable como app: cotizador y remisiones en PDF, y órdenes de trabajo con folio, técnico asignado, refacciones y estado",
        "Calculadora de costos de corte láser por material (acero inoxidable, acero al carbón o aluminio), espesor, perímetro, número de piezas y margen de ganancia"
      ],
      "howItWorks": [
        "Aplicación de una sola página en React con TypeScript, compilada con Vite, con Tailwind CSS y React Router; las páginas se cargan bajo demanda.",
        "Las animaciones usan GSAP ScrollTrigger y pintan cuadros WebP sobre un canvas a pantalla completa.",
        "Una API REST en Django REST Framework sirve el catálogo de forma pública y protege la edición con JWT.",
        "Al subir un video, el servidor extrae los cuadros con FFmpeg en segundo plano y la ficha del producto los reproduce con el scroll.",
        "Las herramientas internas son una app Flask aparte, con su propia base de datos y PDFs generados con ReportLab."
      ],
      "tags": [
        "React",
        "TypeScript",
        "Django REST Framework",
        "GSAP",
        "FFmpeg",
        "Flask",
        "Tailwind CSS"
      ],
      "featured": true
    },
    {
      "title": "Mafrinsa",
      "url": "https://mafrinsa.com.mx/",
      "repo": "https://github.com/Cuyox3/Mafrinsa",
      "group": "maf",
      "kind": "Sitio corporativo",
      "description": "Sitio corporativo de MAFRINSA, empresa de automatización industrial. Presenta sus líneas de servicio, desde la programación de PLC y robots hasta la manufactura de piezas y el mantenimiento de maquinaria.",
      "features": [
        "Programación de PLC, integración con SCADA y programación de robots industriales",
        "Manufactura y maquinados convencionales; maquinaria para automatizar procesos",
        "Refaccionamiento de equipo de control y neumático, y elementos mecánicos a medida",
        "Servicio de mantenimiento y formulario para cotizar proyectos"
      ],
      "howItWorks": [
        "Aplicación de una sola página (SPA) hecha con React y TypeScript, compilada con Vite.",
        "React Router da a cada servicio su propia ruta: Manufactura, Maquinaria, Mantenimiento, Refacciones, Soportes, Nosotros y Contacto.",
        "El diseño usa Tailwind CSS y los iconos de Lucide."
      ],
      "tags": [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "React Router"
      ]
    },
    {
      "title": "Punto de venta para cafetería-librería",
      "url": null,
      "group": "apps",
      "kind": "Punto de venta",
      "description": "Punto de venta completo para una cafetería-librería: vende con lector de código de barras, toma pedidos de comida, controla inventario y caja e imprime tickets. Funciona sin internet en Windows, Android y iPhone, y sincroniza varios equipos por la nube.",
      "features": [
        "Venta con lector de código de barras, carrito, cobro con cambio, pago mixto, descuentos, ventas en espera y ticket en impresora térmica",
        "Menú de comida con platillos con emoji o foto; pedidos numerados para comer aquí, para llevar o a domicilio, con notas, comanda para cocina y tablero de pedidos",
        "Inventario con entradas, conteo físico guiado, kardex, lotes y caducidad, productos a granel por peso, stock bajo y lista de compras",
        "Caja: apertura y cierre con arqueo, entradas y salidas de efectivo, cortes X y Z, y devoluciones o cancelaciones con autorización",
        "Clientes con crédito (fiado), abonos y estado de cuenta; cotizaciones, promociones y precio de mayoreo",
        "Reportes por período, cajero, hora, categoría, utilidad y margen, con gráficas, impresión en ticket y exportación a CSV",
        "Entrada con reconocimiento facial, varios cajeros con permisos y diseñador de ticket con vista previa"
      ],
      "howItWorks": [
        "Núcleo en Python con pantallas en Kivy; se distribuye como programa para Windows y como APK para Android.",
        "Versiones nativas para Android (Kotlin + Jetpack Compose) y para iPhone/iPad (SwiftUI) con las mismas reglas y la misma base de datos.",
        "Cada equipo trabaja sin internet en SQLite y sincroniza productos, existencias, pedidos y ventas con una API en FastAPI y PostgreSQL.",
        "El dinero se guarda en centavos enteros, y el servidor calcula precios, promociones e IVA: el equipo solo manda códigos y cantidades.",
        "El reconocimiento facial corre en el propio equipo con los modelos YuNet y SFace de OpenCV, sin servicios en la nube."
      ],
      "tags": [
        "Python",
        "Kivy",
        "FastAPI",
        "Kotlin",
        "SwiftUI",
        "ESC/POS",
        "OpenCV"
      ],
      "private": true
    },
    {
      "title": "Pendientes",
      "url": null,
      "group": "apps",
      "kind": "App móvil",
      "description": "App de pendientes para iPhone que se maneja por voz, vive en la Dynamic Island y en widgets, y funciona sin conexión. Avisa por WhatsApp para que no se pase ninguna fecha.",
      "features": [
        "Pendientes con fecha, hora, prioridad y categoría, con filtros y orden",
        "Dictado en español sin internet: de una frase saca título, fecha («mañana», «el viernes», «en 3 días»), hora, prioridad y categoría, y lo guarda solo al terminar de hablar",
        "Dynamic Island y Actividades en Vivo con los pendientes del día y un botón para completarlos sin abrir la app",
        "Widgets interactivos en la pantalla de inicio y de bloqueo, filtrables por categoría",
        "Funciona sin conexión y se sincroniza sola al detectar Wi-Fi",
        "Avisos de vencimiento y recordatorios por WhatsApp al vencer, con anticipación o a una hora exacta",
        "Versión nativa para Android conectada al mismo servidor"
      ],
      "howItWorks": [
        "App nativa en SwiftUI (iOS 17, Swift 6) con WidgetKit, ActivityKit y App Intents para los widgets y la Dynamic Island.",
        "Cada cambio se guarda primero en el teléfono y entra a una cola; un motor de sincronización lo envía al servidor y trae los cambios de otros equipos.",
        "El dictado usa reconocimiento de voz en el dispositivo y un detector de silencio que decide cuándo cortar.",
        "API REST en FastAPI con SQLite y sesión por JWT con renovación automática.",
        "La versión Android está hecha en Kotlin con Jetpack Compose."
      ],
      "tags": [
        "SwiftUI",
        "WidgetKit",
        "Dynamic Island",
        "FastAPI",
        "Sin conexión",
        "Reconocimiento de voz",
        "Kotlin"
      ]
    },
    {
      "title": "appRH",
      "url": null,
      "group": "apps",
      "kind": "App móvil",
      "description": "Control de asistencia desde el celular: el empleado marca entrada y salida dentro de la geocerca de su centro de trabajo, y RH obtiene retardos, ausencias, vacaciones y reportes listos para la nómina.",
      "features": [
        "Entrada y salida con GPS validado contra la geocerca del centro de trabajo, y cálculo de retardos según el turno y la tolerancia",
        "Descansos de comida y solicitudes para corregir una marca olvidada, con aprobación del supervisor",
        "Marcas sin conexión que se sincronizan después; las marcas con ubicación simulada pasan a revisión",
        "Ausencias y permisos con aprobación, y saldo de vacaciones según la Ley Federal del Trabajo (reforma 2023)",
        "Tablero «Hoy» del equipo: quién está trabajando, en descanso, ya salió o no ha marcado",
        "Administración de departamentos, puestos, ubicaciones y turnos, con perfiles de empleado, supervisor, RH y superadministrador",
        "Reportes de asistencia y métricas de puntualidad y ausentismo, con exportación a CSV para la nómina"
      ],
      "howItWorks": [
        "API REST en FastAPI con SQLAlchemy y JWT; la distancia a la geocerca se calcula con la fórmula de Haversine.",
        "Una sola app en Kotlin Multiplatform y Compose Multiplatform para Android e iOS, con diseño adaptado a teléfono y tablet.",
        "Las marcas sin conexión se guardan en el dispositivo con su hora local y el servidor las registra como sincronizadas.",
        "Los permisos dependen del perfil y se limitan al departamento de cada supervisor."
      ],
      "tags": [
        "FastAPI",
        "SQLAlchemy",
        "Kotlin Multiplatform",
        "Compose Multiplatform",
        "Geocercas GPS",
        "Control de asistencia"
      ],
      "private": true,
      "demo": true,
      "status": "prototipo"
    },
    {
      "title": "Conversión de voz",
      "url": "https://cuyox3.github.io/conversation/",
      "repo": "https://github.com/Cuyox3/conversation",
      "group": "python",
      "kind": "Aplicación web",
      "description": "Clonación de voz, texto a voz y cambiador de voz inspirados en ElevenLabs y Resemble AI. El procesamiento de voz está escrito en Python y corre dentro del navegador con Pyodide; la clonación neuronal la hace un servidor FastAPI con XTTS-v2 o Chatterbox.",
      "features": [
        "Crea la voz de un usuario subiendo o grabando un audio, con revisión de calidad y consentimiento",
        "Diseña voces por parámetros sin grabar nada",
        "Texto a voz en el navegador o con clonación neuronal (XTTS-v2 o Chatterbox con control de emoción)",
        "Cambiador de voz: convierte una grabación al tono y timbre de otra voz",
        "Marca de agua inaudible en todo el audio generado y verificador para detectarla"
      ],
      "howItWorks": [
        "Pyodide (CPython en WebAssembly) ejecuta los módulos de NumPy directamente en GitHub Pages; el audio no sale del equipo.",
        "El tono se estima con el algoritmo YIN; el cambiador usa un vocoder de fase y el cepstrum para mover tono y formantes por separado.",
        "La marca de agua es ruido de espectro ensanchado 30 dB bajo la voz, detectado por correlación.",
        "Un servidor FastAPI opcional clona el timbre con XTTS-v2 o Chatterbox y divide textos largos en oraciones; pruebas con pytest y despliegue con GitHub Actions."
      ],
      "tags": [
        "Python",
        "NumPy",
        "Pyodide",
        "FastAPI",
        "XTTS-v2",
        "Chatterbox",
        "GitHub Pages"
      ],
      "featured": true
    },
    {
      "title": "LegalBot · Novedades legales y fiscales",
      "url": null,
      "group": "python",
      "kind": "Automatización",
      "description": "Revisa cada día los portales oficiales de México y envía por correo un Excel con las publicaciones nuevas en materia fiscal, laboral y corporativa, para que un despacho no tenga que revisarlos uno por uno.",
      "features": [
        "Consulta ocho fuentes: DOF, SCJN, TFJA, PRODECON, SAT, IMSS, INFONAVIT y STPS",
        "Filtra por palabras clave de materia fiscal, corporativa, laboral, de seguridad social y criterios de PRODECON",
        "Reporte en Excel con fecha de publicación, fuente, tipo de documento, título o rubro, resumen y liga directa",
        "Envía el Excel por correo automáticamente, con un resumen",
        "Permite elegir qué fuentes revisar y cuántos días hacia atrás"
      ],
      "howItWorks": [
        "Cada portal tiene su propio extractor sobre una clase base común; los portales con contenido dinámico se leen con un navegador automatizado (Playwright) y los demás con requests y BeautifulSoup.",
        "Reintentos con espera creciente y tiempos límite para que un portal lento no detenga el reporte.",
        "El Excel se arma con openpyxl y se envía por SMTP como archivo adjunto."
      ],
      "tags": [
        "Python",
        "Playwright",
        "BeautifulSoup",
        "Web scraping",
        "openpyxl",
        "Excel"
      ],
      "private": true,
      "status": "en desarrollo"
    },
    {
      "title": "Avisos de tareas por WhatsApp",
      "url": null,
      "group": "python",
      "kind": "Automatización",
      "description": "Conecta un tablero de tareas de Notion con WhatsApp: cada mañana llega un resumen del sprint y, antes de cada tarea, un recordatorio, sin tener que abrir Notion.",
      "features": [
        "Resumen diario: sprint en curso con su avance, tareas vencidas con días de atraso, las de hoy y las de mañana",
        "Recordatorios automáticos 1 hora y 15 minutos antes de cada tarea con hora",
        "Alerta de tareas abiertas que quedaron en un sprint ya cerrado, y aviso el día que cierra el sprint",
        "Ordena por prioridad y hora, e indica el proyecto de cada tarea",
        "No repite avisos: guarda un registro de lo que ya envió",
        "Modo de prueba que muestra los mensajes sin enviarlos"
      ],
      "howItWorks": [
        "Script en Python que solo usa la biblioteca estándar y corre por cron cada pocos minutos.",
        "Solo lee Notion a través de su API oficial; no modifica nada.",
        "Envía los mensajes por la API del bot de WhatsApp de CuyoX3 (Cuibot)."
      ],
      "tags": [
        "Python",
        "API de Notion",
        "WhatsApp",
        "Cron",
        "Cuibot"
      ],
      "private": true
    }
  ],

  // ---------- Certificados y reconocimientos ----------
  // category: 'tecnico' | 'reconocimiento' | 'constancia'
  certificateCategories: {
    tecnico: { label: 'Técnicos', icon: 'bi-code-slash' },
    reconocimiento: { label: 'Reconocimientos', icon: 'bi-trophy' },
    constancia: { label: 'Constancias FGR', icon: 'bi-file-earmark-check' }
  },

  certificates: [
    // Técnicos
    { title: 'Fundamentos de programación Backend', issuer: 'IPN — Centro de Investigación en Computación', date: '2024', icon: 'bi-server', file: 'docs/certificados/backend-ipn-cic-2024.pdf', category: 'tecnico', featured: true },
    { title: 'Samsung Innovation Campus', issuer: 'Samsung — Generación 2023', date: '2024', icon: 'bi-lightbulb', file: 'docs/certificados/samsung-innovation-campus-2023.pdf', category: 'tecnico', featured: true },
    { title: 'Introducción a JavaScript y algoritmos', issuer: 'IEEE — Rama estudiantil IPN', date: '2023', icon: 'bi-filetype-js', file: 'docs/certificados/javascript-ieee-2023.pdf', category: 'tecnico', featured: true },
    { title: 'Arquitectura de Software Moderna', issuer: 'Udemy — DDD, eventos y microservicios', icon: 'bi-diagram-3', file: 'docs/certificados/arquitectura-software-moderna.pdf', category: 'tecnico', featured: true },
    { title: 'Master en SQL Server', issuer: 'Udemy — De cero a experto', icon: 'bi-database-fill-gear', file: 'docs/certificados/sql-server-experto.pdf', category: 'tecnico', featured: true },
    { title: 'Docker', issuer: 'Udemy — Contenedores y despliegue', icon: 'bi-box-seam', file: 'docs/certificados/docker.pdf', category: 'tecnico' },
    { title: 'AWS para desarrolladores web', issuer: 'Udemy — Curso básico de Amazon Web Services', icon: 'bi-cloud', file: 'docs/certificados/aws-desarrolladores-web.pdf', category: 'tecnico' },
    { title: 'Google Cloud Digital Leader', issuer: 'Udemy — Fundamentos de Google Cloud', icon: 'bi-cloud-fill', file: 'docs/certificados/google-cloud-digital-leader.pdf', category: 'tecnico' },
    { title: 'Redis', issuer: 'Udemy — Base de datos en memoria', icon: 'bi-database', file: 'docs/certificados/redis.pdf', category: 'tecnico' },
    { title: 'Linux', issuer: 'Udemy — Administración de sistemas', icon: 'bi-terminal', file: 'docs/certificados/linux.pdf', category: 'tecnico' },
    { title: 'IoT — Internet de las Cosas', issuer: 'Udemy', icon: 'bi-cpu', file: 'docs/certificados/iot.pdf', category: 'tecnico' },
    { title: 'Raspberry Pi & IoT', issuer: 'Udemy — Proyectos con Raspberry Pi', icon: 'bi-motherboard', file: 'docs/certificados/raspberry-pi-iot.pdf', category: 'tecnico' },

    // Reconocimientos
    { title: 'Líder de Desarrollo Institucional', issuer: 'JA México Alumni — Periodo 2024', date: '2024', icon: 'bi-people', file: 'docs/reconocimientos/ja-lider-desarrollo-institucional-2024.pdf', category: 'reconocimiento', featured: true },
    { title: 'Reconocimiento FGR', issuer: 'Fiscalía General de la República', date: 'Dic 2024', icon: 'bi-patch-check', file: 'docs/reconocimientos/fgr-reconocimiento-2024-12.pdf', category: 'reconocimiento' },
    { title: 'Estímulo por desempeño', issuer: 'Fiscalía General de la República', date: 'Jun 2025', icon: 'bi-gift', file: 'docs/reconocimientos/fgr-estimulo-2025-06.pdf', category: 'reconocimiento' },
    { title: 'Estímulo por desempeño', issuer: 'Fiscalía General de la República', date: 'Feb 2025', icon: 'bi-gift', file: 'docs/reconocimientos/fgr-estimulo-2025-02.jpeg', category: 'reconocimiento' },
    { title: 'Estímulo por desempeño', issuer: 'Fiscalía General de la República', date: 'Dic 2024', icon: 'bi-gift', file: 'docs/reconocimientos/fgr-estimulo-2024-12.jpeg', category: 'reconocimiento' },
    { title: 'Participación destacada — Red Alumni', issuer: 'JA México Alumni — Desarrollo Institucional', date: 'Dic 2023', icon: 'bi-star', file: 'docs/reconocimientos/ja-reconocimiento-alumni-2023.jpeg', category: 'reconocimiento' },
    { title: 'Yo Puedo Programar', issuer: 'Junior Achievement México · Dell Technologies', date: 'Nov 2023', icon: 'bi-code-square', file: 'docs/reconocimientos/ja-yo-puedo-programar-2023.pdf', category: 'reconocimiento' },
    { title: 'Educación financiera "Cuentas Contigo"', issuer: 'Junior Achievement México · Citibanamex', date: 'Nov 2023', icon: 'bi-piggy-bank', file: 'docs/reconocimientos/ja-educacion-financiera-2023.pdf', category: 'reconocimiento' },

    // Constancias FGR
    { title: 'Ciberseguridad', issuer: 'FGR — 20 horas', date: 'Jun 2025', icon: 'bi-shield-lock', file: 'docs/constancias/fgr-ciberseguridad.pdf', category: 'constancia' },
    { title: 'Sistema de Administración de Correspondencia', issuer: 'FGR — 4 horas', date: 'Jun 2025', icon: 'bi-envelope-paper', file: 'docs/constancias/fgr-sistema-administracion-correspondencia.pdf', category: 'constancia' },
    { title: 'Inglés avanzado', issuer: 'FGR — 40 horas', date: 'Mar 2025', icon: 'bi-translate', file: 'docs/constancias/fgr-ingles-avanzado.pdf', category: 'constancia' },
    { title: 'Inglés intermedio', issuer: 'FGR — 40 horas', date: 'Mar 2025', icon: 'bi-translate', file: 'docs/constancias/fgr-ingles-intermedio.pdf', category: 'constancia' },
    { title: 'Inglés básico', issuer: 'FGR — 40 horas', date: 'Mar 2025', icon: 'bi-translate', file: 'docs/constancias/fgr-ingles-basico.pdf', category: 'constancia' },
    { title: 'Burnout', issuer: 'FGR — 6 horas', date: 'Dic 2024', icon: 'bi-heart-pulse', file: 'docs/constancias/fgr-burnout.pdf', category: 'constancia' },
    { title: 'Trabajo en equipo', issuer: 'FGR — 12 horas', date: 'Nov 2024', icon: 'bi-people', file: 'docs/constancias/fgr-trabajo-en-equipo.pdf', category: 'constancia' },
    { title: 'Introducción a la Ley General de Archivos', issuer: 'FGR — 5 horas', date: 'Sep 2024', icon: 'bi-archive', file: 'docs/constancias/fgr-ley-general-de-archivos.pdf', category: 'constancia' },
    { title: 'Inducción a los derechos humanos', issuer: 'FGR — 4 horas', date: 'Jul 2024', icon: 'bi-journal-text', file: 'docs/constancias/fgr-induccion-derechos-humanos.pdf', category: 'constancia' },
    { title: 'Derechos humanos y tratados internacionales', issuer: 'FGR — 30 horas', date: 'Jul 2024', icon: 'bi-globe-americas', file: 'docs/constancias/fgr-derechos-humanos-tratados-internacionales.pdf', category: 'constancia' }
  ]
};
