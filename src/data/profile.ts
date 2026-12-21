// Fuente única de verdad del portafolio: la usan las secciones de la página
// y el asistente de IA (/api/chat) como base de conocimiento.

export type Category = "ia" | "web" | "movil" | "backend" | "devops" | "escritorio";

export interface Project {
  name: string;
  summary: string;
  highlights: string[];
  tags: string[];
  categories: Category[];
  year: string;
  featured?: boolean;
  repo?: string;
  live?: string;
  private?: boolean;
  image?: string;
  /** Imagen vertical (póster): se muestra completa sobre un fondo difuminado. */
  portrait?: boolean;
  /** Encuadre de la portada en el collage (object-position). */
  focus?: string;
  /** Video de demostración (MP4 ya comprimido) y su imagen de portada. */
  video?: { src: string; poster: string };
}

const GH = "https://github.com/xXxMiltonxXx";
const defineProjects = (projects: Project[]) => projects;

export const profile = {
  name: "Milton Angamarca",
  shortName: "Milton",
  initials: "MA",
  role: "CTO de IssA · Ingeniero de IA, forward deployed",
  location: "Manta, Ecuador",
  availability: "Abierto a proyectos y colaboraciones",
  tagline:
    "Desarrollo productos con IA de punta a punta: agentes conversacionales, CRMs inteligentes, apps móviles de salud y plataformas web, desde la idea hasta producción.",
  /** Versión corta para la portada en móvil. */
  taglineShort: "CTO de IssA. Agentes de IA conectados a los sistemas reales del cliente, hasta producción.",
  heroWords: ["agentes de IA", "CRMs inteligentes", "apps móviles", "plataformas web", "comunidad tech"],
  photo: "/milton.webp",
  photoFallback: "",
  links: {
    github: GH,
    linkedin: "https://www.linkedin.com/in/milton-angamarca-46669b204/",
  },

  stats: [
    { value: "70+", label: "Repositorios en GitHub (50 públicos, el resto privados)" },
    { value: "3", label: "Idiomas · español nativo, inglés B1, italiano básico" },
    { value: "24/7", label: "Agentes de IA atendiendo en IssA" },
    { value: "5+", label: "Años construyendo software" },
  ],

  about: [
    "Soy <strong>Milton Angamarca</strong>, ingeniero de software de <strong>Manta, Ecuador</strong>, formado en la <strong>Universidad Laica Eloy Alfaro de Manabí (ULEAM)</strong>. Me apasiona convertir problemas reales en productos que la gente usa todos los días.",
    "Soy <strong>CTO de IssA</strong>, un CRM con IA nativa para WhatsApp, Instagram y Facebook: agentes que leen la base de conocimiento de un negocio, responden, agendan y cierran ventas 24/7. Trabajo en todo el stack: React y Next.js en el frontend, FastAPI, LangGraph y Go en el backend, Flutter en móvil y Supabase/Postgres como base.",
    "Fuera del código me mueve la comunidad: creé y organicé <strong>Hacknarok</strong>, una hackathon en Manta con más de <strong>$3.000 en premios</strong>, e impartí cursos en la <strong>Comunidad Microsoft de la ULEAM</strong>.",
  ],

  pillars: [
    {
      title: "IA aplicada",
      text: "Agentes con LangGraph, RAG sobre documentos, visión por computadora y modelos on-device.",
    },
    {
      title: "Full stack moderno",
      text: "React, Next.js, Astro, Angular, FastAPI, Go y Node con Supabase/Postgres.",
    },
    {
      title: "Móvil multiplataforma",
      text: "Flutter con Clean Architecture y BLoC, más Kotlin + Jetpack Compose.",
    },
    {
      title: "Datos y sistemas empresariales",
      text: "Procesos ETL, ciencia de datos, concurrencia, procedimientos almacenados, réplicas de PostgreSQL, multitenancy y módulos contables.",
    },
    {
      title: "Del prototipo a producción",
      text: "Servidores VPS en Contabo con Nginx, Cloudflare, despliegues, crons, Docker, colas con Celery/Redis, CI/CD y Vercel.",
    },
  ],

  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B1" },
    { name: "Italiano", level: "Básico" },
  ],

  education: {
    school: "Universidad Laica Eloy Alfaro de Manabí (ULEAM)",
    short: "ULEAM",
    degree: "Ingeniero en Tecnologías de la Información",
    period: "2020 a 2026",
    thesis: "ULEAM Community Hub",
  },

  experience: [
    {
      title: "CTO e Ingeniero Líder de IA · Forward Deployed Engineering",
      org: "IssA · issaa-ai.com",
      period: "Desde marzo de 2026",
      points: [
        "Dirijo la arquitectura, la infraestructura y la hoja de ruta de un CRM con IA nativa y multi-tenant, y llevo yo mismo las integraciones de cada cliente desde la documentación de su API hasta producción. Principal contribuyente del backend: 2.303 de 4.082 commits desde marzo de 2026.",
        "Agenda de una clínica: herramientas de IA que consultan médicos y horarios y reservan citas verificadas por la API de la clínica, con webhook firmado con HMAC, reconciliación cada 10 minutos, cancelación, reprogramación y traspaso a una persona.",
        "Facturación electrónica del SRI: facturas y notas de crédito por SOAP con firma XAdES-BES, máquina de estados para rechazos, no autorizadas y SRI caído, RIDE por correo y más de 400 funciones de prueba.",
        "Correo y calendario: Gmail API con Pub/Sub, Microsoft Graph, Zimbra IMAP/SMTP y Google Calendar con OAuth por empleado. WhatsApp por YCloud y Gupshup, voz con ElevenLabs y verificación de firmas FirmaEC.",
        "Multi-tenant y seguro: consultas aisladas por organización con RLS, módulos y políticas de modelo por organización, tope de gasto con corte automático, credenciales cifradas con AES-GCM y auditoría de solo inserción.",
        "Observabilidad y endurecimiento: Prometheus con node_exporter, cAdvisor, redis_exporter y blackbox, dashboards en Grafana tras un gateway nginx con TLS; cerré un Redis expuesto a internet. Evals con golden set y comparador sombra contra real; política de modelos por organización (DeepSeek, OpenAI, OpenRouter, Gemini).",
        "Incidentes resueltos en producción: una tormenta de reintentos en Postgres (6,8 millones de errores en 24 h) rastreada hasta SQLSTATE 40001 en PostgREST; un servidor de correo de cliente que bloqueaba IPs extranjeras (salida SOCKS5); tokens de Instagram que vencían a los 60 días; espera en cola de 15,2 s a 0,8–2,1 s.",
      ],
      tags: ["Python", "FastAPI", "LangGraph", "OpenAI", "Postgres", "pgvector", "Celery", "Redis", "Docker", "WhatsApp API", "Gmail API", "Microsoft Graph", "Google Calendar", "SRI", "ElevenLabs", "Prometheus", "Grafana", "Nginx"],
    },
    {
      title: "Desarrollador del proyecto Coactiva",
      org: "Prototipo para el IESS · Manabí",
      period: "2026",
      points: [
        "Prototipo que digitaliza el ciclo completo del cobro coactivo: obligaciones en mora, glosas, notificaciones, expedientes y reportes.",
        "Next.js 16 con Server Actions, Supabase con RLS y firma electrónica de documentos PDF.",
      ],
      tags: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    },
    {
      title: "Líder de proyecto y desarrollador",
      org: "Sistema escolar Brighton",
      period: "Experiencia profesional",
      points: [
        "Dirigí el proyecto como líder técnico: planificación, decisiones de arquitectura y coordinación del equipo.",
        "Participé en la creación del sistema escolar y en la refactorización de módulos existentes para hacerlo más mantenible.",
        "Construido con Next.js, renderizado del lado del servidor (SSR) y SWR para la obtención y caché de datos.",
      ],
      tags: ["Next.js", "React", "TypeScript", "SWR"],
      link: "https://bebrighton.net/es/home-2/",
    },
    {
      title: "Desarrollador Full Stack Junior",
      org: "ZGames",
      period: "Enero 2025 a enero 2026 (pasante de julio a diciembre de 2024)",
      points: [
        "Desarrollé Sistema Center, una plataforma que centraliza todos los movimientos de los empleados.",
        "Implementé roles y permisos, y el módulo contable con su lógica de debe y haber.",
        "Escribí procedimientos almacenados y lógica de negocio en base de datos.",
        "Trabajé en proyectos multitenant, procesos ETL, ciencia de datos y manejo de concurrencia.",
        "Frontend en Angular (versiones 15, 17 y 20) con manejo de estado global.",
        "Backend en Python sobre PostgreSQL con réplicas, gestión de servidores, despliegues y tareas programadas con cron.",
      ],
      tags: ["Angular", "TypeScript", "Python", "PostgreSQL", "Linux", "Docker"],
    },
    {
      title: "Creador y organizador",
      org: "Hacknarok 2024 · Manta",
      period: "Octubre a diciembre de 2024",
      points: [
        "Ideé y organicé una hackathon en Manta con más de $3.000 en premios, mentores por temática y rúbricas de evaluación.",
        "Construí la plataforma oficial: inscripción de equipos, temas y mentores, entrega de proyectos, calificación por jurados y recursos de formación.",
      ],
      tags: ["Angular", "Supabase", "Tailwind CSS", "Figma"],
    },
    {
      title: "Instructor y miembro",
      org: "Comunidad Microsoft · ULEAM",
      period: "2023 a 2025",
      points: [
        "Impartí un curso de TypeScript para estudiantes de la universidad.",
        "Diseñé pruebas técnicas para la selección de nuevos miembros de la comunidad.",
      ],
      tags: ["TypeScript", "JavaScript", "Node.js"],
    },
  ],

  projects: defineProjects([
    {
      name: "Activica",
      image: "/proyectos/activica.webp",
      summary:
        "Plataforma de conteo rápido de actas electorales: la app escanea el acta, un backend en Rust la procesa y lee sus cifras con visión por computadora e IA, y un panel de supervisión muestra el avance en vivo por provincia.",
      highlights: [
        "API en Rust (Axum y SQLite) con más de 11 mil líneas: cola de fotos, procesamiento en paralelo y reintentos automáticos",
        "App Android en Flutter con escáner de documentos, corrección de perspectiva y cola sin conexión de hasta 40 fotos",
        "Cada cifra se verifica contra su escritura en letras y las sumas contra los sufragantes; si dos modelos difieren, un tercero desempata",
        "Supervisión en vivo con mapa de Ecuador por provincias, mapa de calor y eventos en tiempo real",
        "Panel de administración en Astro con Supabase: suscripciones por cobertura, tarifas, pagos y verificación en dos pasos",
        "Una sola API para todos los clientes, con los datos de cada licencia separados, desplegada con Docker y Caddy",
      ],
      tags: ["Rust", "Flutter", "Dart", "Python", "OpenCV", "Astro", "Supabase", "SQLite", "Docker", "Caddy"],
      categories: ["ia", "movil", "backend", "web"],
      year: "2026",
      featured: true,
      private: true,
    },
    {
      name: "EditorIA",
      summary:
        "Estudio de video con IA para canales y series: escribe el guion por escenas, genera imágenes con personajes consistentes, anima las tomas y arma el video. También monta videos sin IA a partir de clips, con voz, subtítulos y música.",
      highlights: [
        "Espacio de trabajo por canal: personajes, conocimiento y episodios como un solo conjunto",
        "Personajes recurrentes con la misma cara y estilo en todas las escenas (Higgsfield)",
        "Modo clips: voz, subtítulos y música sobre material de stock, sin IA generativa",
        "Editor para ajustar clips, subtítulos, título y música y volver a renderizar solo lo que cambió",
        "Nada de pago se ejecuta sin un clic y cada llamada lleva clave de idempotencia para no cobrar dos veces",
        "Basado en el proyecto de código abierto MoneyPrinterTurbo, ampliado con canales, personajes, historias y editor",
      ],
      tags: ["Python", "FastAPI", "Streamlit", "FFmpeg", "ElevenLabs", "OpenAI"],
      categories: ["ia", "web"],
      year: "2026",
      private: true,
    },
    {
      name: "TwinPods",
      image: "/proyectos/twinpods.webp",
      summary:
        "App de barra de menú para macOS que reproduce el audio de la Mac por dos o más audífonos o parlantes Bluetooth al mismo tiempo, sin drivers ni dependencias.",
      highlights: [
        "Crea un dispositivo de salida múltiple de CoreAudio con las salidas Bluetooth conectadas y lo deja como salida predeterminada",
        "Si un audífono se desconecta, se apaga solo y restaura la salida anterior; si conectas otro, lo agrega automáticamente",
        "Herramienta de línea de comandos (twinpods on, off y list) que comparte el mismo núcleo con la app",
        "Swift nativo: AppKit para el menú y CoreAudio para los dispositivos, compilado con un solo script",
        "Código abierto con licencia MIT; la versión 0.1.0 se descarga como app firmada ad hoc en un .zip desde GitHub",
      ],
      tags: ["Swift", "macOS", "Bluetooth", "Xcode"],
      categories: ["escritorio"],
      year: "2026",
      repo: `${GH}/TwinPods`,
    },
    {
      name: "IssA",
      image: "/proyectos/issa-landing.webp",
      summary:
        "CRM con IA nativa para WhatsApp, Instagram y Facebook. Sus agentes leen el catálogo y los manuales de un negocio para responder, agendar y cobrar, mientras el panel centraliza cada lead, pago y ticket.",
      highlights: [
        "Integración con WhatsApp Business API, Instagram y Messenger",
        "Plantillas aprobadas y cumplimiento de sus políticas y de la protección de datos",
        "Bandeja unificada con más canales: Telegram, TikTok, correo, Google Calendar y chat web",
        "Demo conversacional pública con OpenAI y límites de uso",
        "Portal de clientes: agente, métricas, planes y conversaciones",
        "Landing multilenguaje con animaciones GSAP, Framer Motion y Three.js",
      ],
      tags: ["Meta", "WhatsApp API", "Instagram", "Messenger", "Telegram", "React", "Vite", "Tailwind CSS", "Supabase", "OpenAI", "GSAP", "Three.js", "Docker"],
      categories: ["ia", "web"],
      year: "2025 a 2026",
      featured: true,
      live: "https://issaa-ai.com",
      private: true,
    },
    {
      name: "Motor de IA de IssA",
      image: "/proyectos/issa-crm.webp",
      live: "https://issaconnection.it.com/login",
      summary:
        "Backend que reemplazó los flujos de n8n por un grafo conversacional con LangGraph. Recibe los mensajes por la API de Meta (WhatsApp, Instagram y Messenger), responde con RAG sobre Postgres y ejecuta automatizaciones.",
      highlights: [
        "Webhooks de Meta Business con envío de plantillas aprobadas",
        "Workers Celery y Redis para mensajes entrantes, auto-etiquetado y automatizaciones",
        "Ingesta de PDF, Word, Excel, PowerPoint, audio y OCR para la base de conocimiento",
        "Voz con ElevenLabs, notificaciones push e integración con Google APIs",
      ],
      tags: ["Python", "FastAPI", "LangGraph", "LangChain", "OpenAI", "Meta", "WhatsApp API", "Celery", "Redis", "PostgreSQL", "ElevenLabs", "Docker"],
      categories: ["ia", "backend"],
      year: "2026",
      featured: true,
      private: true,
    },
    {
      name: "Sanify",
      image: "/proyectos/salud-metabolica.webp",
      live: "https://saludmetabolica-salud-landing.idpriz.easypanel.host/#apps",
      summary:
        "Mi SaaS de salud (antes Salud Metabólica): dos apps, una para el paciente y otra para el médico, conectadas a una API en Go. El paciente registra sus comidas, glucosa y caminatas, y el médico le hace seguimiento, prioriza con un semáforo clínico y lo atiende por llamada o videollamada.",
      highlights: [
        "IA que reconoce la comida desde una foto y calcula sus calorías, en el propio celular (SigLIP 2 / TFLite)",
        "Seguimiento de glucosa, caminatas, pasos y metas diarias",
        "Videollamadas médico-paciente con LiveKit autoalojado y avisos de llamada por FCM, APNs y PushKit",
        "Datos clínicos cifrados en el teléfono con SQLCipher y cobros de Google Play verificados con cuenta de servicio y Pub/Sub",
        "Semáforo clínico que ordena a los pacientes por prioridad",
        "API en Go con arquitectura hexagonal sobre Supabase, monorepo con Melos",
      ],
      tags: ["Flutter", "Dart", "Go", "Supabase", "PostgreSQL", "LiveKit", "TensorFlow Lite", "Docker", "Contabo", "GitHub Actions"],
      categories: ["ia", "movil", "backend"],
      year: "2026",
      featured: true,
      private: true,
    },
    {
      name: "Hacknarok 2024",
      image: "/proyectos/hacknarok.webp",
      summary:
        "Plataforma oficial de la hackathon que creé en Manta: inscripción de equipos, temas con mentor asignado, entrega de proyectos y votación de jurados con puntaje ajustado por rúbrica.",
      highlights: [
        "Roles para participantes, mentores y jurados",
        "Calendario integrado con Google Calendar y material de formación",
        "Más de $3.000 en premios para los equipos",
      ],
      tags: ["Angular", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
      categories: ["web"],
      year: "2024",
      featured: true,
      live: "https://hacknarok.vercel.app",
      private: true,
    },
    {
      name: "BioGuard",
      image: "/proyectos/bioguard.webp",
      portrait: true,
      featured: true,
      summary:
        "Tu rostro es la llave. Plataforma de autenticación biométrica que registra el rostro del usuario y le permite iniciar sesión con reconocimiento facial, sin contraseñas.",
      highlights: [
        "Detección y embeddings faciales con FaceNet (PyTorch) y OpenCV",
        "Registro de rostros y login biométrico que emite tokens JWT",
        "Caché de rostros en memoria para respuestas rápidas y almacenamiento en Supabase",
      ],
      tags: ["Python", "FastAPI", "PyTorch", "OpenCV", "Supabase", "Docker"],
      categories: ["ia", "backend"],
      year: "2026",
      private: true,
    },
    {
      name: "Invitación Valentina",
      image: "/proyectos/valentina.webp",
      summary:
        "Invitación web para una revelación de sexo, baby shower y cumpleaños: cuenta regresiva, itinerario, mapa del lugar y confirmación de asistencia por WhatsApp.",
      highlights: ["Diseño editorial con tipografía caligráfica", "Un solo archivo HTML, sin dependencias"],
      tags: ["JavaScript", "Vercel"],
      categories: ["web"],
      year: "2026",
      live: "https://valentina-baby.vercel.app",
      repo: `${GH}/Valentina-baby`,
    },
    {
      name: "Quill ULEAM",
      summary:
        "SaaS para subir un PDF y conversar con él usando IA, con respuestas en streaming. Presentado en la Casa Abierta de la ULEAM.",
      highlights: ["RAG con LangChain, OpenAI y Pinecone", "Planes gratis y Pro con Stripe, tRPC + Zod + Prisma"],
      tags: ["Next.js", "TypeScript", "LangChain", "OpenAI", "Pinecone", "tRPC", "Zod", "Prisma", "Stripe", "Tailwind CSS"],
      categories: ["ia", "web"],
      year: "2023",
      repo: `${GH}/ProyectoCasaAbierta23-2`,
    },
    {
      name: "Coactiva",
      summary:
        "Prototipo para digitalizar el cobro coactivo del IESS en Manabí: obligaciones, glosas, notificaciones, expedientes y firma electrónica.",
      highlights: ["Server Actions y RLS por rol", "Firma de PDFs con certificados .p12"],
      tags: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
      categories: ["web"],
      year: "2026",
      private: true,
    },
    {
      name: "Sistema escolar Brighton",
      image: "/proyectos/brighton.webp",
      summary:
        "Sistema de gestión escolar que lideré como jefe de proyecto: participé en su creación y en la refactorización de sus módulos.",
      highlights: [
        "Liderazgo técnico del equipo",
        "Creación de módulos nuevos y refactorización del código existente",
        "Next.js con SSR y SWR para obtención y caché de datos",
      ],
      tags: ["Next.js", "React", "TypeScript", "SWR"],
      categories: ["web"],
      year: "Líder de proyecto",
      live: "https://bebrighton.net/es/home-2/",
    },
    {
      name: "Sistema Center · ZGames",
      image: "/proyectos/zgames.webp",
      summary:
        "Plataforma que centraliza todos los movimientos de los empleados, con roles y permisos, contabilidad (debe y haber) y arquitectura multitenant.",
      highlights: [
        "Roles y permisos por usuario",
        "Módulo contable con asientos de debe y haber",
        "Procedimientos almacenados, procesos ETL y concurrencia",
        "Angular 15, 17 y 20 con estado global; PostgreSQL con réplicas",
      ],
      tags: ["Angular", "TypeScript", "Python", "PostgreSQL", "Linux"],
      categories: ["web", "backend"],
      year: "Full Stack Junior",
      private: true,
    },
    {
      name: "ULEAM Community Hub",
      summary:
        "App móvil para la comunidad universitaria: comunidades, red social, reservas con calendario, notificaciones y panel de administración.",
      highlights: ["Clean Architecture con BLoC, GetIt y fpdart", "Supabase con triggers para notificaciones"],
      tags: ["Flutter", "Dart", "BLoC", "Supabase", "PostgreSQL"],
      categories: ["movil"],
      year: "2026",
      private: true,
    },
    {
      name: "Tastyfood",
      image: "/proyectos/tastyfood.webp",
      summary:
        "Tienda en línea del centro gastronómico Tasty Food, con carrito, control de stock en tiempo real que evita sobreventas, facturas numeradas y códigos QR.",
      highlights: [
        "Panel administrativo TastyAdmin con inicio de sesión y modo oscuro",
        "Realtime y Storage de Supabase",
        "Next.js 15 y React 19",
      ],
      tags: ["Next.js", "React", "Supabase", "Vercel"],
      categories: ["web"],
      year: "2025",
      live: "https://tastyfood-admin-f8kv.vercel.app/signin",
      repo: `${GH}/Tastyfood`,
    },
    {
      name: "BridgeUleam",
      summary:
        "Red social estilo Threads para estudiantes de la ULEAM: hilos, feed, perfiles, búsqueda, notificaciones e imágenes. Hecha en Flutter y también en Kotlin nativo.",
      highlights: ["Firebase Auth, Firestore, Realtime DB y Storage", "Versión nativa con Jetpack Compose"],
      tags: ["Flutter", "Dart", "Kotlin", "Jetpack Compose", "Android", "Firebase"],
      categories: ["movil"],
      year: "2024 a 2025",
      repo: `${GH}/BridgeUleam`,
      image: "/proyectos/bridgeuleam.webp",
      portrait: true,
      focus: "12% top",
    },
    {
      name: "Laboratorio IoT",
      summary:
        "Simulaciones de comunicación IoT con MQTT, D2C, D2D, M2M y HTTP, con dashboard web y todo dockerizado.",
      highlights: ["Python + Flask + paho-mqtt", "Frontend en Astro, Docker Compose"],
      tags: ["Python", "MQTT", "Flask", "Astro", "Docker"],
      categories: ["backend", "devops"],
      year: "2025",
      repo: `${GH}/Emergentes`,
    },
    {
      name: "ArtConnect API",
      summary:
        "Backend de una red social para artistas: comunidades, foros, publicaciones, reacciones, productos y facturación.",
      highlights: ["Prisma + PostgreSQL", "Docker Compose"],
      tags: ["TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "Docker"],
      categories: ["backend"],
      year: "2023",
      repo: `${GH}/ArtConnect_Back_end`,
    },
    {
      name: "Backups automatizados",
      summary:
        "Sistema de respaldo entre servidores Ubuntu con rsync, llaves SSH, cron y scripts de monitoreo y verificación.",
      highlights: ["Guía paso a paso de instalación", "Monitoreo y verificación de integridad"],
      tags: ["Bash", "Linux", "Ubuntu"],
      categories: ["devops"],
      year: "2025",
      repo: `${GH}/ServidoresBackup`,
    },
  ]),

  stack: [
    { group: "Inteligencia artificial", items: ["OpenAI", "Claude", "LangGraph", "LangChain", "Pinecone", "PyTorch", "OpenCV", "TensorFlow Lite", "Hugging Face", "ElevenLabs", "OpenRouter"] },
    { group: "Frontend", items: ["React", "Next.js", "Astro", "Angular", "TypeScript", "JavaScript", "Tailwind CSS", "Vite", "SWR", "GSAP", "Three.js", "Framer Motion"] },
    { group: "Backend", items: ["Python", "FastAPI", "Flask", "Go", "Rust", "Node.js", "Express", "tRPC", "Prisma", "Celery", "Redis", "n8n"] },
    { group: "Integraciones", items: ["Meta", "WhatsApp API", "Instagram", "Messenger", "Telegram", "Gmail", "Google Calendar"] },
    { group: "Móvil", items: ["Flutter", "Dart", "Kotlin", "Swift", "Jetpack Compose", "Android", "Firebase"] },
    { group: "Datos e infraestructura", items: ["Supabase", "PostgreSQL", "MongoDB", "Docker", "Nginx", "Cloudflare", "Contabo", "Vercel", "Linux", "Ubuntu", "Bash", "Git", "GitHub Actions", "LiveKit", "MQTT", "Stripe"] },
  ],

  // Certificados de Udemy y Coursera: { title, issuer: "Udemy" | "Coursera", year, url }.
  // La sección se muestra sola en cuanto haya al menos uno.
  certifications: [
    {
      title: "Masterclass: MCP para empresas",
      issuer: "Código Facilito",
      instructor: "Uriel Hernández",
      date: "Noviembre 2026",
      hours: "2.45 horas",
      url: "https://codigofacilito.com/certificates/a631a04a-cb5f-4043-b3bb-7945d162c129",
      image: "/certificados/codigo-facilito-mcp-empresas.webp",
    },
    {
      title: "Agents Course · Certificado de excelencia",
      issuer: "Hugging Face",
      date: "Noviembre 2026",
      url: "https://huggingface.co/datasets/agents-course/final-certificates/resolve/main/certificates/MiltonXd/2026-11-27.png",
      image: "/certificados/hugging-face-agents-course.webp",
    },
    {
      title: "AI Fluency: Framework and Foundations",
      issuer: "Claude Academy (Anthropic)",
      date: "Noviembre 2026",
      url: "https://academy.claude.com/verify/515892403aa0157abe1fa8c5b5067ebb",
      image: "/certificados/anthropic-ai-fluency.webp",
    },
    {
      title: "JavaScript Moderno Guía Definitiva: Construye +20 Proyectos",
      issuer: "Udemy",
      instructor: "Juan Pablo De la torre Valdez",
      date: "Enero 2026",
      hours: "52.5 horas",
      url: "https://ude.my/UC-52b03c29-c292-48af-b79a-39e55caae35b",
      image: "/certificados/udemy-javascript-moderno.webp",
    },
    {
      title: "Aprende JavaScript ES9, HTML, CSS3 y NodeJS desde cero",
      issuer: "Udemy",
      instructor: "Nicolas Schurmann",
      date: "Enero 2024",
      hours: "19 horas",
      url: "https://ude.my/UC-e55e9a05-2275-4449-a703-226f447a39cb",
      image: "/certificados/udemy-javascript-es9-node.webp",
    },
    {
      title: "NDG Linux Unhatched",
      issuer: "Cisco Networking Academy",
      date: "Mayo 2022",
      credential: "f32f7f0e-c9d1-4aa6-9133-6bbc19542562",
      image: "/certificados/cisco-ndg-linux-unhatched.webp",
    },
  ] as {
    title: string;
    issuer: string;
    instructor?: string;
    date?: string;
    hours?: string;
    url?: string;
    image?: string;
    /** ID impreso en el certificado, para verificarlo con el emisor. */
    credential?: string;
  }[],

  community: [
    {
      title: "Hacknarok 2024",
      kicker: "Creador · Organizador",
      text: "Hackathon en Manta con equipos de hasta 4 personas, mentores por temática, minitutoriales, rúbricas públicas y más de $3.000 en premios. La ULEAM difundió el evento en sus redes.",
      link: "https://hacknarok.vercel.app",
    },
    {
      title: "Comunidad Microsoft ULEAM",
      kicker: "Instructor",
      text: "Curso de TypeScript para estudiantes y diseño de pruebas técnicas para nuevos miembros.",
      link: `${GH}/TypeScriptCurso`,
    },
    {
      title: "Casa Abierta ULEAM",
      kicker: "Expositor",
      text: "Presenté Quill ULEAM, un SaaS de chat con PDFs impulsado por IA, en la feria de proyectos de la universidad.",
      link: `${GH}/ProyectoCasaAbierta23-2`,
    },
  ],
};

export type Profile = typeof profile;

/** Texto plano con todo el perfil, usado como contexto del asistente de IA. */
export function profileAsContext(): string {
  const p = profile;
  const strip = (s: string) => s.replace(/<[^>]+>/g, "");
  return [
    `Nombre: ${p.name}. Rol: ${p.role}. Ubicación: ${p.location}.`,
    `Resumen: ${p.tagline}`,
    `Sobre mí: ${p.about.map(strip).join(" ")}`,
    "Experiencia:",
    ...p.experience.map((e) => `- ${e.title} en ${e.org} (${e.period}): ${e.points.join(" ")} Tecnologías: ${e.tags.join(", ")}.`),
    "Proyectos:",
    ...p.projects.map(
      (pr) =>
        `- ${pr.name} (${pr.year}): ${pr.summary} ${pr.highlights.join(". ")}. Stack: ${pr.tags.join(", ")}.` +
        (pr.live ? ` Demo: ${pr.live}.` : "") +
        (pr.repo ? ` Código: ${pr.repo}.` : pr.private ? " Código privado." : ""),
    ),
    `Idiomas: ${p.languages.map((l) => `${l.name} (${l.level})`).join(", ")}.`,
    `Formación: ${p.education.degree}, ${p.education.school}, ${p.education.period}. Tesis: ${p.education.thesis}.`,
    "Stack:",
    ...p.stack.map((s) => `- ${s.group}: ${s.items.join(", ")}`),
    "Comunidad:",
    ...p.community.map((c) => `- ${c.title} (${c.kicker}): ${c.text}`),
    ...(p.certifications.length
      ? ["Certificaciones:", ...p.certifications.map((c) => `- ${c.title} (${c.issuer}${c.date ? `, ${c.date}` : ""}${c.hours ? `, ${c.hours}` : ""}${c.instructor ? `, instructor ${c.instructor}` : ""})`)]
      : []),
    `Contacto: GitHub ${p.links.github}, LinkedIn ${p.links.linkedin}.`,
  ].join("\n");
}
