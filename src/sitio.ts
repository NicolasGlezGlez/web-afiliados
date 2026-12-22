// TODO lo que cambia al elegir nicho, nombre o dominio está aquí.
export const sitio = {
  nombre: 'Provisional',
  lema: 'Comprar bien, sin perder la tarde.',
  descripcion: 'Guías, comparativas y análisis para elegir qué comprar.',
  // Con dominio propio: url 'https://eldominio.es' y base '/'.
  url: 'https://nicolasglezglez.github.io',
  base: '/web-afiliados',
  // false: sale el aviso de borrador, se ven los posts de muestra y Google no indexa.
  // true: se ocultan las muestras y Google puede indexar.
  publicada: false,
  // Identificador de Amazon Afiliados (termina en -21). Vacío hasta tener la cuenta.
  amazonTag: '',
  // Confirmar el texto exacto en el Acuerdo de Amazon Afiliados al darse de alta.
  avisoAmazon:
    'En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables.',
  // Datos para los textos legales. Lo que esté vacío sale marcado como pendiente.
  titular: '',
  nif: '',
  domicilio: '',
  email: '',
};

// Secciones: hoy van por formato. Con el nicho decidido se pueden cambiar por temas.
export const secciones = {
  guias: { nombre: 'Guías', texto: 'Qué mirar y qué elegir según para qué lo quieras.', color: '#ffc61a', tinta: '#15130f' },
  comparativas: { nombre: 'Comparativas', texto: 'Dos opciones, lado a lado, y para quién es cada una.', color: '#ff6a45', tinta: '#15130f' },
  analisis: { nombre: 'Análisis', texto: 'Un solo producto, con lo bueno y lo malo.', color: '#1d55e8', tinta: '#ffffff' },
  consejos: { nombre: 'Consejos', texto: 'Tus derechos y trucos para comprar mejor.', color: '#19ad78', tinta: '#15130f' },
} as const;

export type Seccion = keyof typeof secciones;
