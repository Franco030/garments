export type JobOptionId =
  | 'Dobladillo de pantalón y falda'
  | 'Reparación de cierre'
  | 'Vestido a playera'
  | 'Ajustes y composturas'
  | 'Otro arreglo de ropa';

export interface JobOption {
  id: JobOptionId;
  label: string;
  mobileLabel?: string;
  estimate: string;
  notePlaceholder: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  price: string;
  jobOption: JobOptionId;
}

export const CONTACT_PHONE_DISPLAY = '866 123 4567';
export const CONTACT_PHONE_HREF = 'tel:+528661234567';

export const DESIGN_IMAGES = {
  heroStudio: {
    src: '/images/sewing_studio_plate.jpg',
    fallbackSrc: '/images/sewing_studio_plate.svg',
    alt: 'Mesa de costura de madera junto a una ventana, con jeans doblados, tijeras, cinta métrica y carretes de hilo',
  },
  sewingStillLife: {
    src: '/images/sewing_still_life.jpg',
    fallbackSrc: '/images/sewing_still_life.svg',
    alt: 'Playera de algodón doblada con carretes de hilo y tijeras de costura sobre un fondo crema',
  },
} as const;

export const JOB_OPTIONS: JobOption[] = [
  {
    id: 'Dobladillo de pantalón y falda',
    label: 'Dobladillo de pantalón y falda',
    mobileLabel: 'Dobladillo',
    estimate: 'Entrega habitual: 1–2 días · Desde $90 MXN',
    notePlaceholder: 'Pantalón o falda a acortar (menciona la tela o la altura del zapato).',
  },
  {
    id: 'Reparación de cierre',
    label: 'Reparación de cierre',
    estimate: 'Entrega habitual: 2 días · Desde $120 MXN',
    notePlaceholder: 'Prenda o bolsa con el cierre roto o atorado.',
  },
  {
    id: 'Vestido a playera',
    label: 'Vestido a playera',
    estimate: 'Entrega habitual: 2–3 días · Desde $180 MXN',
    notePlaceholder: 'Vestido a acortar y transformar en playera.',
  },
  {
    id: 'Ajustes y composturas',
    label: 'Ajustes y composturas',
    mobileLabel: 'Ajustes',
    estimate: 'Entrega habitual: 1–3 días · Desde $80 MXN',
    notePlaceholder: 'Prenda a ajustar (cintura, mangas, costura abierta, botones…).',
  },
  {
    id: 'Otro arreglo de ropa',
    label: 'Otro arreglo de ropa',
    mobileLabel: 'Otro arreglo',
    estimate: 'Cotización el mismo día',
    notePlaceholder: 'Describe la prenda y el arreglo que necesitas.',
  },
];

export const SEWING_SERVICES: ServiceItem[] = [
  {
    title: 'Dobladillo de pantalón y falda',
    description: 'Jeans, pantalones y faldas acortados con acabado limpio a la altura exacta de tu zapato.',
    price: 'Desde $90 MXN',
    jobOption: 'Dobladillo de pantalón y falda',
  },
  {
    title: 'Reparación y cambio de cierres',
    description: 'Arreglo de cierres atorados o cambio completo de cierres metálicos e invisibles en chamarras, pantalones y bolsas.',
    price: 'Desde $120 MXN',
    jobOption: 'Reparación de cierre',
  },
  {
    title: 'Vestidos convertidos en playeras',
    description: 'Acortamos, damos nueva forma y terminamos con cuidado ese vestido que casi no usas para convertirlo en una blusa cómoda para diario.',
    price: 'Desde $180 MXN',
    jobOption: 'Vestido a playera',
  },
  {
    title: 'Ajustes de cintura, mangas y costuras',
    description: 'Ajusta cinturas flojas, acorta mangas o refuerza costuras abiertas y botones.',
    price: 'Desde $80 MXN',
    jobOption: 'Ajustes y composturas',
  },
];
