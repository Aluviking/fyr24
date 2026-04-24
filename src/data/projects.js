const B = import.meta.env.BASE_URL

export const projects = [
  { id: 1, title: 'Fachadas Fibrocemento Bogotá', img: B + 'img/fachadas-fibrocemento-bogota.jpg', category: 'alucobond', size: 'normal' },
  { id: 2, title: 'Fachadas Aluminio', img: B + 'img/fachadas-aluminio.jpg', category: 'alucobond', size: 'wide' },
  { id: 3, title: 'Recubrimientos Bogotá', img: B + 'img/fachadas-recubrimientos-bogota.jpg', category: 'alucobond', size: 'tall' },
  { id: 4, title: 'Fachadas Alucobond', img: B + 'img/fachadas-alucobond-bogota.jpg', category: 'alucobond', size: 'normal' },
  { id: 5, title: 'Alucobond Aluminio Laminan', img: B + 'img/fachadas-alucobond-aluminio-laminan.jpg', category: 'laminan', size: 'wide' },
  { id: 6, title: 'Alucobond 3D Bogotá', img: B + 'img/alucobond-3d-bogota-fachadas.jpg', category: 'alucobond3d', size: 'tall' },
  { id: 7, title: 'Materiales Livianos', img: B + 'img/fachadas-bogota-materiales-livianos.jpg', category: 'alucobond', size: 'normal' },
  { id: 8, title: 'Aluminio Tridimensional', img: B + 'img/aluminio-tridimensional-bogota.jpg', category: 'alucobond3d', size: 'normal' },
  { id: 9, title: 'Alucobond Panelex', img: B + 'img/fachadas-bogota-alucobond-panelex.jpg', category: 'alucobond', size: 'wide' },
  { id: 10, title: 'Diseño de Interiores', img: B + 'img/fachadas-bogota-diseno-de-interiores.jpg', category: 'laminan', size: 'normal' },
  { id: 11, title: 'Aluminio Compuesto', img: B + 'img/diseno-fachadas-aluminio-compuesto.jpg', category: 'alucobond', size: 'tall' },
  { id: 12, title: 'Establecimientos Comerciales', img: B + 'img/fachadas-para-establecimientos-comerciales.jpg', category: 'fundermax', size: 'wide' },
  { id: 13, title: 'Alucobond Acabados', img: B + 'img/fachadas-alucobond-acabados.jpg', category: 'alucobond', size: 'normal' },
  { id: 14, title: 'FYR Alucobond', img: B + 'img/fyr-fachadas-alucobond.jpg', category: 'alucobond', size: 'normal' },
  { id: 15, title: 'Diseño Alucobond', img: B + 'img/diseno-de-fachadas-alucobond.jpg', category: 'alucobond', size: 'wide' },
  { id: 16, title: 'Comerciales Bogotá', img: B + 'img/fachadas-establecimientos-comerciales.jpg', category: 'fundermax', size: 'tall' },
  { id: 17, title: 'Diseñamos Fachadas', img: B + 'img/disenamos-fachadas-bogota.jpg', category: 'alucobond', size: 'normal' },
  { id: 18, title: 'Fachadas Aluminio Bogotá', img: B + 'img/fachadas-aluminio-bogota.jpg', category: 'alucobond', size: 'normal' },
  { id: 19, title: 'Recubrimientos Premium', img: B + 'img/recubrimientos-fachadas-bogota.jpg', category: 'laminan', size: 'wide' },
  { id: 20, title: 'Vidrio Crudo Bogotá', img: B + 'img/fachadas-vidrio-crudo-bogota.jpg', category: 'vidrio', size: 'tall' },
  { id: 21, title: 'Bogotá Recubrimientos', img: B + 'img/bogota-fachadas-recubrimientos.jpg', category: 'alucobond', size: 'normal' },
  { id: 22, title: 'Aluminio Compuesto Premium', img: B + 'img/aluminio-compuesto-fachadas.jpg', category: 'alucobond', size: 'normal' },
  { id: 23, title: 'Diseño Exteriores', img: B + 'img/diseno-fachadas-exteriores.jpg', category: 'fundermax', size: 'wide' },
  { id: 24, title: 'FYR Establecimientos', img: B + 'img/fachadas-para-establecimientos-comerciales-fyr.jpg', category: 'fundermax', size: 'normal' },
]

export const heroSlides = [
  {
    id: 1,
    img: B + 'img/aluminio-compuesto-o-alucobond.jpg',
    title: 'Transformamos Espacios',
    subtitle: 'con Carácter',
    desc: 'Diseño, suministro e instalación de fachadas de alto nivel en Alucobond, Vidrio y materiales especializados.',
    project: 'Derco Center — Bogotá',
  },
  {
    id: 2,
    img: B + 'img/panel-fenolico-con-perforaciones-e-iluminacion-interna.jpg',
    title: 'Arquitectura que',
    subtitle: 'Impacta',
    desc: 'Más de 22 años diseñando fachadas que transforman la imagen de empresas líderes en Colombia.',
    project: 'Panel Fenólico Premium',
  },
  {
    id: 3,
    img: B + 'img/fachadas-diseÐ´o-bogota.jpg',
    title: 'Cada Fachada es',
    subtitle: 'una Firma',
    desc: 'Creamos identidades arquitectónicas únicas que reflejan los valores y la visión de cada cliente.',
    project: 'Diseño Arquitectónico Bogotá',
  },
  {
    id: 4,
    img: B + 'img/aluminio-compuesto-tridimensional.jpg',
    title: 'Formas que',
    subtitle: 'Definen el Futuro',
    desc: 'Alucobond 3D, vidrio, Fundermax y más. Materiales de vanguardia para proyectos de gran escala.',
    project: 'Aluminio Tridimensional',
  },
  {
    id: 5,
    img: B + 'img/fachadas-bogota-flotantes.jpg',
    title: 'Innovación en',
    subtitle: 'Cada Detalle',
    desc: 'Fachadas flotantes con los más altos estándares de ingeniería y diseño arquitectónico.',
    project: 'Fachadas Flotantes',
  },
  {
    id: 6,
    img: B + 'img/material-aluminio-compuesto-o-alucobond.jpg',
    title: 'Calidad que',
    subtitle: 'Perdura',
    desc: 'Materiales premium con garantía de hasta 15 años. Instalación de precisión por expertos certificados.',
    project: 'Material Aluminio Compuesto',
  },
]

export const filters = [
  { id: 'all', label: 'Todos' },
  { id: 'alucobond', label: 'Alucobond' },
  { id: 'fundermax', label: 'Fundermax' },
  { id: 'laminan', label: 'Laminan' },
  { id: 'vidrio', label: 'Vidrio' },
  { id: 'alucobond3d', label: 'Alucobond 3D' },
]

export const clients = [
  'Puma', 'Davivienda', 'Smart Fit', 'Claro', 'Derco', 'Hotel Dorado',
  'Terpel', 'Hush Puppies', 'Koaj', 'Aeronáutica Civil',
  'Hotel W', 'EPS Colombia', 'Centros Comerciales', 'Rock in Jazz',
]
