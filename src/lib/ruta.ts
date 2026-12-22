// Añade la carpeta de `sitio.base` a los enlaces internos.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const ruta = (r: string) => `${base}${r}`;
