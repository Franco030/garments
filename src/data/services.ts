export type JobOptionId =
  | 'Dobladillo de pantalón y falda'
  | 'Reparación de cierre'
  | 'Vestido a playera'
  | 'Armado de muebles'
  | 'Repisas y colgados'
  | 'Otro trabajo en casa';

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

export const CONTACT_PHONE_DISPLAY = '(555) 234-8910';
export const CONTACT_PHONE_HREF = 'tel:+15552348910';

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
  apartmentCorner: {
    src: '/images/apartment_jobs_plate.jpg',
    fallbackSrc: '/images/apartment_jobs_plate.svg',
    alt: 'Rincón luminoso de departamento con una repisa flotante de roble, un cuadro enmarcado y una planta',
  },
} as const;

export const JOB_OPTIONS: JobOption[] = [
  {
    id: 'Dobladillo de pantalón y falda',
    label: 'Dobladillo de pantalón y falda',
    mobileLabel: 'Dobladillo',
    estimate: 'Entrega habitual: 1–2 días · Desde $18',
    notePlaceholder: 'Pantalón o falda a acortar (menciona la tela o la altura del zapato).',
  },
  {
    id: 'Reparación de cierre',
    label: 'Reparación de cierre',
    estimate: 'Entrega habitual: 2 días · Desde $22',
    notePlaceholder: 'Prenda o bolsa con el cierre roto o atorado.',
  },
  {
    id: 'Vestido a playera',
    label: 'Vestido a playera',
    estimate: 'Entrega habitual: 2–3 días · Desde $25',
    notePlaceholder: 'Vestido a acortar y transformar en playera.',
  },
  {
    id: 'Armado de muebles',
    label: 'Armado de muebles',
    estimate: 'Visita habitual: 1–2 horas · Desde $45',
    notePlaceholder: 'Nombre del mueble o número de cajas a armar.',
  },
  {
    id: 'Repisas y colgados',
    label: 'Repisas y colgados',
    estimate: 'Visita habitual: 45–90 min · Desde $35',
    notePlaceholder: 'Cantidad de cuadros, repisas o barras de cortina.',
  },
  {
    id: 'Otro trabajo en casa',
    label: 'Otro trabajo en casa',
    mobileLabel: 'Otro trabajo',
    estimate: 'Cotización el mismo día · Herramientas incluidas',
    notePlaceholder: 'Describe la reparación o tarea en tu departamento.',
  },
];

export const SEWING_SERVICES: ServiceItem[] = [
  {
    title: 'Dobladillo de pantalón y falda',
    description: 'Jeans, pantalones y faldas acortados con acabado limpio a la altura exacta de tu zapato.',
    price: 'Desde $18',
    jobOption: 'Dobladillo de pantalón y falda',
  },
  {
    title: 'Reparación y cambio de cierres',
    description: 'Arreglo de cierres atorados o cambio completo de cierres metálicos e invisibles en chamarras, pantalones y bolsas.',
    price: 'Desde $22',
    jobOption: 'Reparación de cierre',
  },
  {
    title: 'Vestidos convertidos en playeras',
    description: 'Acortamos, damos nueva forma y terminamos con cuidado ese vestido que casi no usas para convertirlo en una blusa cómoda para diario.',
    price: 'Desde $25',
    jobOption: 'Vestido a playera',
  },
  {
    title: 'Ajustes de cintura, mangas y costuras',
    description: 'Ajusta cinturas flojas, acorta mangas o refuerza costuras abiertas y botones.',
    price: 'Desde $20',
    jobOption: 'Dobladillo de pantalón y falda',
  },
];

export const APARTMENT_SERVICES: ServiceItem[] = [
  {
    title: 'Armado de muebles',
    description: 'Escritorios, bases de cama, libreros y cómodas de caja armados firmes y nivelados.',
    price: 'Desde $45',
    jobOption: 'Armado de muebles',
  },
  {
    title: 'Barras de cortina, repisas y cuadros',
    description: 'Taquetes adecuados para tablaroca y montaje nivelado de espejos, cuadros y herrajes de ventana.',
    price: 'Desde $35',
    jobOption: 'Repisas y colgados',
  },
  {
    title: 'Pequeñas reparaciones y ajustes',
    description: 'Ajuste de puertas de gabinete flojas, cambio de regaderas o reemplazo de burletes.',
    price: 'Desde $30',
    jobOption: 'Otro trabajo en casa',
  },
  {
    title: 'Retoques de mudanza y trabajos varios',
    description: 'Resana hoyos de clavos, organiza clósets o termina una lista corta de pendientes del fin de semana.',
    price: 'Cotización a medida',
    jobOption: 'Otro trabajo en casa',
  },
];
