// Datos centralizados del sitio: facilita reemplazar texto e imágenes sin tocar componentes.
// Las imágenes locales se importan vía Vite para que el bundler aplique el base path correcto.
import logo from '../assets/logo.jpg';
import buffetClasico from '../assets/buffet_clasico.jpg';
import buffetEspecial from '../assets/buffet_especial.jpg';

export const brand = {
  name: 'Carnes La Volada',
  short: 'La Volada',
  tagline: 'Buffet Gourmet de Carnes Asadas',
  claim: 'Cocinamos el momento. Servimos la memoria.',
  logo,
  phone: '+52 000 000 0000',
  email: 'reservas@carneslavolada.mx',
  city: 'México',
};

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'menu', label: 'Menú' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'galeria', label: 'Galería' },
  { id: 'contacto', label: 'Contacto' },
];

export const stats = [
  { value: '+250', label: 'Eventos servidos' },
  { value: '12 hrs', label: 'Cocción lenta' },
  { value: '100%', label: 'Carbón natural' },
  { value: '5.0', label: 'Calificación' },
];

export const experiences = [
  {
    title: 'Bodas',
    desc: 'Una experiencia gastronómica que convierte el banquete en el recuerdo central de la celebración.',
    icon: '01',
  },
  {
    title: 'Cumpleaños',
    desc: 'Buffet de carnes premium servido al momento, con estaciones de corte en vivo frente a tus invitados.',
    icon: '02',
  },
  {
    title: 'Bautizos & Reuniones',
    desc: 'Sabores artesanales, presentación cuidada y servicio impecable para celebraciones íntimas.',
    icon: '03',
  },
  {
    title: 'Eventos Corporativos',
    desc: 'Montaje elegante y menús ejecutivos diseñados para impresionar clientes y equipos.',
    icon: '04',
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
    title: 'Buffet Clásico',
    img: buffetClasico,
    badge: 'Desde 80 invitados',
    items: [
      'Arrachera marinada',
      'Costilla BBQ',
      'Pollo al carbón',
      '3 guarniciones de la casa',
      'Estación de salsas',
    ],
  },
  {
    title: 'Buffet Especial',
    img: buffetEspecial,
    badge: 'Experiencia premium',
    items: [
      'Brisket 12 horas',
      'Tomahawk premium',
      'Cordero al carbón',
      'Estación de corte en vivo',
      '5 guarniciones gourmet',
      'Sommelier de salsas',
    ],
  },
];

// Imágenes temporales (Unsplash) — se reemplazan más adelante.
export const gallery = [
  'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
];

export const heroImage =
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1920&q=80';
