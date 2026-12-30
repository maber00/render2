export const titulo = 'Render – Producción Audiovisual para la marca más importante: su Compañía';

export const whatsapp = 'https://api.whatsapp.com/send?phone=573112572831&text=';

/**
 * Dirección de la aplicación web de Google Apps Script que recibirá el formulario
 * (https://script.google.com/macros/s/.../exec). Vacía = todavía sin conectar.
 * Recibe por POST: nombre, email, telefono, mensaje. Debe responder {"ok": true}.
 */
export const formularioUrl = '';

export const menu = [
  { texto: 'INICIO', href: '/' },
  { texto: 'NOSOTROS', href: '/#nosotros' },
  { texto: 'SERVICIOS', href: '/#about' },
  { texto: 'CLIENTES', href: '/#testimonios' },
  { texto: 'PORTAFOLIO', href: '/#gallery' },
  { texto: 'CONTACTO', href: '/#contact' },
];

export const redes = [
  { nombre: 'YouTube', icono: 'youtube', href: 'https://www.youtube.com/channel/UC8_oXzrj5_pnqT7R9Fk3z0g' },
  { nombre: 'Instagram', icono: 'instagram', href: 'https://www.instagram.com/render_audiovisual/' },
  { nombre: 'LinkedIn', icono: 'linkedin', href: 'https://www.linkedin.com/company/render-medios-audiovisuales/' },
  { nombre: 'Facebook', icono: 'facebook', href: 'https://www.facebook.com/rendercolombia' },
] as const;

export const contacto = [
  { icono: 'ubicacion', titulo: 'Dirección:', lineas: ['Calle 98ª # 51-40', 'Bogotá – Colombia'] },
  { icono: 'telefono', titulo: 'Teléfono:', lineas: ['+57 311 2572831'] },
  { icono: 'sobre', titulo: 'Email:', lineas: ['produccion@render.co'] },
  { icono: 'reloj', titulo: 'Horario:', lineas: ['Lun-Vie 7am – 6pm'] },
] as const;
