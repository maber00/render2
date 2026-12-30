import type { ImageMetadata } from 'astro';

const archivos = import.meta.glob<{ default: ImageMetadata }>('../assets/portafolio/*.jpg', { eager: true });
const imagen = (nombre: string) => archivos[`../assets/portafolio/${nombre}-500x500.jpg`]?.default;

export const filtros = [
  { id: 'all', texto: 'Todo' },
  { id: 'comerciales', texto: 'Comerciales' },
  { id: 'fotografia-corporativa', texto: 'Fotografía Corporativa' },
  { id: 'fotografia', texto: 'Fotografía de Producto' },
  { id: 'fotografia-inmobiliaria', texto: 'Fotografía Inmobiliaria' },
  { id: 'video', texto: 'VÍdeo' },
];

export interface Trabajo {
  slug: string;
  titulo: string;
  tipo: string;
  /** Sin imagen: se muestra un espacio marcado PENDIENTE. */
  imagen?: ImageMetadata;
  youtube?: string;
  /** true solo si la página de detalle existe en src/pages/portfolio. */
  pagina?: boolean;
}

export const trabajos: Trabajo[] = [
  { slug: 'aceite-gourmet', titulo: 'ACEITE GOURMET', tipo: 'comerciales', imagen: imagen('1-Aceite-Gourmet'), youtube: 'sTFBwbuUmOU' },
  { slug: 'rotoscopia-bonice', titulo: 'ROTOSCOPIA – BONICE', tipo: 'comerciales', imagen: imagen('Fondo-Bonice-Rotoscopia'), youtube: '70fK2Odcw0A' },
  { slug: 'lukafe', titulo: 'LUKAFE', tipo: 'comerciales', imagen: imagen('Fondo-Lukafe'), youtube: 'qTGbghkJBQM' },
  { slug: 'bioexpert', titulo: 'BIOEXPERT', tipo: 'comerciales', imagen: imagen('Fondo-Bioexpert'), youtube: 'ICE1dRRTCoc' },
  { slug: 'reel-video-corporativo', titulo: 'REEL VIDEO CORPORATIVO', tipo: 'video', imagen: imagen('4-Reel-Video-Corporativo'), youtube: '2w-ODG_VRsI' },
  { slug: 'reel-motion-graphics', titulo: 'REEL MOTION GRAPHICS', tipo: 'video', imagen: imagen('Fondo-Reel-Motion-Graphics'), youtube: '1NThrbQxYlc' },
  { slug: 'reel-tomas-aereas', titulo: 'REEL TOMAS AÉREAS', tipo: 'video', imagen: imagen('tomas-aereas-cartagena'), youtube: 'uLxfxWjWjMk' },
  { slug: 'detras-de-camaras', titulo: 'DETRÁS DE CAMARAS', tipo: 'video', imagen: imagen('Fondo-detras-de-camaras'), youtube: 'JDVYcn8NZGM' },
  { slug: 'himnos', titulo: 'HIMNOS', tipo: 'video', imagen: imagen('Foto-Himnos'), youtube: 'mOV6Hawz2kw' },
  { slug: 'quala', titulo: 'FOTOGRAFIA DE PRODUCTO QUALA', tipo: 'fotografia', imagen: imagen('Quala-Productos-2-1') },
  { slug: 'bdf', titulo: 'FOTOGRAFIA DE PRODUCTO BDF', tipo: 'fotografia', imagen: imagen('1-BDF'), pagina: true },
  { slug: 'el-pomar', titulo: 'FOTOGRAFIA DE PRODUCTO EL POMAR', tipo: 'fotografia', imagen: imagen('Producto-Pomar-1-1') },
  { slug: 'clinica-los-nogales', titulo: 'FOTOGRAFIA CORPORATIVA CLINICA LOS NOGALES', tipo: 'fotografia-corporativa', imagen: imagen('1-Nogales') },
  { slug: 'honor', titulo: 'FOTOGRAFIA CORPORATIVA HONOR & LAUREL', tipo: 'fotografia-corporativa', imagen: imagen('Honor_2') },
  { slug: 'quala-2', titulo: 'FOTOGRAFIA CORPORATIVA QUALA', tipo: 'fotografia-corporativa', imagen: imagen('2-Quala-') },
  { slug: 'thomas-express', titulo: 'FOTOGRAFIA CORPORATIVA THOMAS EXPRESS', tipo: 'fotografia-corporativa', imagen: imagen('Thomas_1') },
  { slug: 'inmobiliaria', titulo: 'FOTOGRAFIA INMOBILIARIA', tipo: 'fotografia-inmobiliaria', imagen: imagen('1-Casa-Anapoima-1') },
];
