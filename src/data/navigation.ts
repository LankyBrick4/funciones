export interface NavItem {
  to: string;
  label: string;
  description?: string;
}

export const learnMenu: NavItem[] = [
  { to: '/aprender', label: 'Ruta de aprendizaje', description: '8 lecciones progresivas' },
  { to: '/conceptos', label: 'Conceptos', description: 'Definiciones y ejemplos' },
  { to: '/propiedades', label: 'Propiedades', description: 'Simetría, inyectividad, períodos…' },
  { to: '/teoremas', label: 'Teoremas', description: 'Enunciados y condiciones' },
  { to: '/laboratorio', label: 'Laboratorio de gráficas', description: 'Experimenta con la parábola' },
];

export const mainNav: NavItem[] = [
  { to: '/jugar', label: 'Jugar' },
  { to: '/recursos', label: 'Recursos' },
  { to: '/contacto', label: 'Contacto' },
];
