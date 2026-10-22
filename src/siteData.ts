export type Category = {
  id: string;
  label: string;
};

export type Service = {
  name: string;
  category: string;
  description: string;
  price: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  label: string;
  category: string;
};

export const contact = {
  phone: '+1 786 414 4048',
  phoneHref: 'tel:+17864144048',
  whatsapp: 'https://wa.me/17864144048',
  instagram: '@lyabeauty',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=4800+W+Flagler+St+%23108+Coral+Gables+FL+33134',
} as const;

export const navLinks = [
  { id: 'historia', label: 'Nuestra esencia' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'galeria', label: 'Galería' },
  { id: 'visitanos', label: 'Visítanos' },
];

export const sectionIds = ['inicio', 'historia', 'resenas', 'servicios', 'galeria', 'visitanos'];

export const serviceCategories: Category[] = [
  { id: 'todos', label: 'Todo' },
  { id: 'cabello', label: 'Cabello' },
  { id: 'color', label: 'Color' },
  { id: 'rituales', label: 'Rituales' },
];

export const services: Service[] = [
  { name: 'Corte & styling', category: 'cabello', description: 'Cortes que caen perfecto, brushing y styling para salir sintiéndote increíble.', price: 'Desde $35' },
  { name: 'Color & balayage', category: 'color', description: 'Color personalizado que ilumina tu rostro y se adapta a tu estilo.', price: 'Desde $95' },
  { name: 'Alisado', category: 'cabello', description: 'Tratamientos de alisado y cuidado para un cabello suave, brillante y manejable.', price: 'Desde $120' },
  { name: 'Beauty rituals', category: 'rituales', description: 'Manicure, pedicure y detalles de belleza para completar tu momento.', price: 'Desde $25' },
];

export const galleryCategories: Category[] = [
  { id: 'todos', label: 'Todo' },
  { id: 'salon', label: 'El salón' },
  { id: 'entrada', label: 'La entrada' },
];

export const gallery: GalleryImage[] = [
  { src: '/assets/images/unnamed.webp', alt: 'Estación de belleza con espejos iluminados', label: 'El espacio', category: 'salon' },
  { src: '/assets/images/unnamed_(1).webp', alt: 'Espejo iluminado del salón', label: 'Los detalles', category: 'salon' },
  { src: '/assets/images/unnamed_(2).webp', alt: 'Entrada de L Y A Beauty', label: 'Bienvenida', category: 'entrada' },
];
