import { ruta } from '../lib/ruta';
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { listarPosts } from '../lib/posts';
import { sitio } from '../sitio';
export async function GET(context: APIContext) {
  const posts = await listarPosts();
  return rss({
    title: sitio.nombre, description: sitio.descripcion, site: new URL(ruta('/'), context.site),
    items: posts.map((p) => ({ title: p.data.titulo, description: p.data.entradilla, pubDate: p.data.fecha, link: ruta(`/${p.id}/`) })),
  });
}
