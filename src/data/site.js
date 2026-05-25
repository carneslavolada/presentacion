// Datos centralizados del sitio: facilita reemplazar texto e imágenes sin tocar componentes.
import logo from '../assets/logo.jpg';
import buffetClasico from '../assets/buffet_clasico.jpg';
import buffetEspecial from '../assets/buffet_especial.jpg';

// ============================================================
// ⚠️  DATOS DE CONTACTO — PLACEHOLDERS DE DEMO
// ============================================================
// Los siguientes campos NO son datos reales del negocio. Antes de
// publicar oficialmente, reemplazar TODOS por información verificada.
// Mientras sean placeholders, NO aparecen en el JSON-LD (index.html)
// para evitar penalizaciones SEO y exposición legal.
// Campos a actualizar: phone, whatsapp, email, social.{instagram,
// facebook, tiktok}.
// ============================================================
export const brand = {
  name: 'Carnes La Volada',
  short: 'La Volada',
  tagline: 'Buffet Gourmet de Carnes Asadas',
  claim: 'Cocinamos el momento. Servimos la memoria.',
  logo,
  phone: '+52 000 000 0000',        // PLACEHOLDER
  whatsapp: '5210000000000',         // PLACEHOLDER — formato wa.me sin "+"
  email: 'reservas@carneslavolada.mx', // PLACEHOLDER
  city: 'México',
  hours: 'Lun – Dom · 9:00 a 22:00',
  address: 'Servicio a domicilio · Zona metropolitana',
  social: {
    instagram: 'https://instagram.com/', // PLACEHOLDER
    facebook: 'https://facebook.com/',   // PLACEHOLDER
    tiktok: 'https://tiktok.com/',       // PLACEHOLDER
  },
};

export const navLinks = [
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'eventos', label: 'Buffets' },
  { id: 'menu', label: 'Menú' },
  { id: 'galeria', label: 'Galería' },
  { id: 'testimonios', label: 'Reseñas' },
  { id: 'contacto', label: 'Contacto' },
];

export const heroBadges = [
  'Buffet privado',
  'Carbón natural',
  'Corte en vivo',
  'Servicio premium',
];

export const marqueeItems = [
  'Brasas vivas',
  'Cortes premium',
  'Servicio impecable',
  'Eventos privados',
  'Cocción artesanal',
  'Sabor que se recuerda',
  'Carbón natural',
  'Bodas · Cumpleaños · Corporativos',
];

export const stats = [
  { value: '+250', label: 'Eventos servidos' },
  { value: '12 hrs', label: 'Cocción lenta' },
  { value: '100%', label: 'Carbón natural' },
  { value: '5.0★', label: 'Calificación' },
];

// Storytelling editorial — bloques con imagen + texto + número
export const story = [
  {
    chapter: '01',
    eyebrow: 'El ritual',
    title: 'Antes del invitado, el fuego.',
    body: 'Encendemos brasas vivas horas antes de tu evento. El humo que perfuma el lugar es parte del montaje: aroma, sonido, anticipación. Cocinamos despacio, con la paciencia que pide el sabor real.',
    image:
      'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?auto=format&fit=crop&w=1400&q=80',
  },
  {
    chapter: '02',
    eyebrow: 'La mesa',
    title: 'Una escenografía que se come.',
    body: 'Tablas de madera, sales minerales, hierbas frescas y luz cálida. Cada estación es pensada como un set fotográfico — porque sabemos que tus invitados van a recordarla.',
    image:
      'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1400&q=80',
  },
  {
    chapter: '03',
    eyebrow: 'El momento',
    title: 'Servimos donde nace la conversación.',
    body: 'Corte en vivo frente a tus invitados, plato listo en treinta segundos, sonrisa garantizada. El banquete deja de ser logística para convertirse en parte central de la celebración.',
    image:
      'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1400&q=80',
  },
];

export const menu = [
  {
    name: 'Brisket de Res',
    detail: '12 horas de cocción lenta sobre leña de mezquite.',
    tag: 'Signature',
  },
  {
    name: 'Tomahawk Premium',
    detail: 'Corte gourmet sellado al carbón, sal de Maldon y romero fresco.',
    tag: 'Premium',
  },
  {
    name: 'Costilla BBQ Artesanal',
    detail: 'Glaseado de la casa con notas de miel ahumada y chile morita.',
    tag: 'Clásico',
  },
  {
    name: 'Arrachera Marinada',
    detail: 'Marinada 24h, asada en parrilla a fuego vivo.',
    tag: 'Clásico',
  },
  {
    name: 'Cordero al Carbón',
    detail: 'Pierna de cordero confitada y terminada al carbón.',
    tag: 'Premium',
  },
  {
    name: 'Estación de Tacos de Corte',
    detail: 'Corte en vivo, tortillas hechas a mano y salsas de la casa.',
    tag: 'Signature',
  },
];

export const packages = [
  {
    title: 'La Clásica',
    subtitle: 'Buffet esencial',
    img: buffetClasico,
    badge: 'Desde 80 invitados',
    price: 'Cotización personalizada',
    description:
      'La firma original. Sabores nítidos, montaje impecable, servicio fluido. El estándar que muchos copian, nadie iguala.',
    items: [
      'Arrachera marinada 24 hrs',
      'Costilla BBQ artesanal',
      'Pollo al carbón con hierbas',
      '3 guarniciones de la casa',
      'Estación de salsas artesanales',
      'Pan recién horneado',
    ],
  },
  {
    title: 'La Especial',
    subtitle: 'Experiencia premium',
    img: buffetEspecial,
    badge: 'Experiencia signature',
    price: 'Cotización personalizada',
    description:
      'Cocción lenta, cortes premium y corte en vivo. Para celebraciones donde el banquete debe ser el protagonista absoluto.',
    items: [
      'Brisket cocción 12 horas',
      'Tomahawk premium al carbón',
      'Cordero a las brasas',
      'Estación de corte en vivo',
      '5 guarniciones gourmet',
      'Sommelier de salsas firmadas',
      'Estación de postres flameados',
    ],
    featured: true,
  },
];

// ============================================================
// ⚠️  IMÁGENES EXTERNAS TEMPORALES (Unsplash)
// ============================================================
// Las siguientes URLs dependen de un dominio externo y pueden cambiar
// sin aviso. Antes de producción real:
//   1. Reemplazar con fotografías propias del negocio.
//   2. Hostear en src/assets/ y exportar como imports (para que Vite
//      las bundle, optimice y haga hash).
//   3. Considerar formatos AVIF/WebP con <picture> + srcset.
// Aplica a: gallery, heroImage, heroAccent, story[].image,
// testimonials[].avatar.
// ============================================================
export const gallery = [
  'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
];

export const heroImage =
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1920&q=80';

// Recorte sobre la parrilla — usado en hero como capa flotante
export const heroAccent =
  'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80';

// =========================================================
// POR QUÉ ELEGIRNOS — diferenciales clave de la marca
// =========================================================
export const differentiators = [
  {
    icon: 'flame',
    title: 'Parrilleros expertos',
    body: 'Maestros del fuego con más de una década dominando cocción lenta, sellado al carbón y técnicas artesanales de ahumado.',
  },
  {
    icon: 'leaf',
    title: 'Ingredientes premium',
    body: 'Cortes seleccionados, hierbas frescas, sales minerales y leña de mezquite. Sin atajos. Sin congelados industriales.',
  },
  {
    icon: 'plate',
    title: 'Experiencia gourmet',
    body: 'Cada estación es un set diseñado: presentación cuidada, aroma, textura y servicio sincronizados al detalle.',
  },
  {
    icon: 'service',
    title: 'Servicio completo',
    body: 'Llegamos con equipo profesional, montamos, cocinamos en vivo y dejamos todo impecable. Tú solo disfrutas.',
  },
  {
    icon: 'sparkle',
    title: 'Montaje elegante',
    body: 'Tablas de madera, luz cálida, vajilla curada. Una escenografía que se integra al diseño de tu evento.',
  },
  {
    icon: 'star',
    title: 'Atención personalizada',
    body: 'Un coordinador asignado, menús a medida y respuesta en menos de 24 horas. Tu evento es nuestra única prioridad ese día.',
  },
];

// =========================================================
// PROCESO — 5 pasos del servicio
// =========================================================
export const processSteps = [
  {
    n: '01',
    title: 'Cotizas tu evento',
    body: 'Cuéntanos invitados, fecha y locación. Te respondemos con propuesta en menos de 24 horas.',
  },
  {
    n: '02',
    title: 'Planeamos el menú',
    body: 'Sesión de diseño culinario: cortes, guarniciones, estaciones. Ajustamos a tu presupuesto y estilo.',
  },
  {
    n: '03',
    title: 'Llegamos y montamos',
    body: 'Equipo profesional con horas de anticipación. Brasas encendidas, estación lista, todo en su lugar.',
  },
  {
    n: '04',
    title: 'Cocinamos en vivo',
    body: 'Corte al momento frente a tus invitados. Sabor, espectáculo y aroma como parte del show.',
  },
  {
    n: '05',
    title: 'Disfrutas la experiencia',
    body: 'Tú celebras. Nosotros operamos. Al final, dejamos el lugar impecable como si nunca hubiéramos estado.',
  },
];

// =========================================================
// ESTADÍSTICAS — contadores animados
// =========================================================
export const statsBig = [
  { value: 250, suffix: '+', label: 'Eventos servidos', hint: 'Bodas, corporativos y privados' },
  { value: 5000, suffix: '+', label: 'Invitados atendidos', hint: 'Sin una sola queja registrada' },
  { value: 12, suffix: ' hrs', label: 'Cocción lenta', hint: 'Brisket signature' },
  { value: 5, suffix: '.0★', label: 'Calificación promedio', hint: 'En más de 200 reseñas' },
];

// =========================================================
// TESTIMONIOS — demo
// =========================================================
export const testimonials = [
  {
    name: 'Mariana & Diego',
    role: 'Boda · 220 invitados',
    quote:
      'No exagero: el banquete fue el comentario de toda la noche. La estación de corte en vivo fue un espectáculo. Servicio impecable de principio a fin.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Roberto Salgado',
    role: 'Cumpleaños privado · 60 invitados',
    quote:
      'Probé el tomahawk y se me cerraron los ojos. Cocción perfecta, presentación de revista. Volvería a contratarlos sin pensarlo.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Adriana Méndez',
    role: 'Evento corporativo · 140 invitados',
    quote:
      'Profesionalismo absoluto. Llegaron, montaron, ejecutaron y se fueron. Mis directivos quedaron encantados con el brisket y el cordero.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  },
];

// =========================================================
// FAQ — preguntas frecuentes (optimizado AEO / FAQPage schema)
// Las preguntas y respuestas espejan el JSON-LD en index.html.
// =========================================================
export const faqs = [
  {
    q: '¿Qué incluye el buffet de carnes asadas de Carnes La Volada?',
    a: 'El buffet incluye cortes premium cocinados al carbón natural, guarniciones gourmet, estación de salsas artesanales, pan recién horneado, montaje completo, vajilla y servicio profesional. La Especial añade brisket de 12 horas, tomahawk, cordero y corte en vivo frente a tus invitados.',
  },
  {
    q: '¿Atienden bodas y eventos grandes?',
    a: 'Sí. Carnes La Volada se especializa en bodas, eventos corporativos y celebraciones privadas. Atendemos eventos desde 80 hasta más de 500 invitados con equipo profesional, parrilleros expertos y montaje completo.',
  },
  {
    q: '¿Cuántas personas como mínimo se necesitan para contratar el servicio?',
    a: 'El mínimo para el buffet La Clásica es de 80 invitados. Para grupos más pequeños diseñamos paquetes íntimos personalizados según el tipo de evento.',
  },
  {
    q: '¿Qué tipo de carnes ofrecen?',
    a: 'Ofrecemos brisket de res cocinado 12 horas, tomahawk premium, costilla BBQ artesanal, arrachera marinada 24 horas, cordero al carbón, pollo a las hierbas y estaciones de tacos de corte. Todos los cortes son seleccionados y cocinados sobre leña de mezquite y carbón natural.',
  },
  {
    q: '¿Incluyen parrilleros profesionales en el servicio?',
    a: 'Sí. Cada evento incluye parrilleros expertos con más de una década de experiencia, además del equipo de montaje y servicio. Llegamos con horas de anticipación, cocinamos en vivo y dejamos el lugar impecable al finalizar.',
  },
  {
    q: '¿En qué zonas de México ofrecen el servicio?',
    a: 'Cubrimos eventos en Ciudad de México y zona metropolitana. Para eventos en otras ciudades dentro de la República Mexicana cotizamos a la medida.',
  },
  {
    q: '¿Cómo solicito una cotización para mi evento?',
    a: 'Puedes solicitar tu cotización por WhatsApp, llamada telefónica o correo electrónico. Te respondemos con una propuesta personalizada en menos de 24 horas.',
  },
];
