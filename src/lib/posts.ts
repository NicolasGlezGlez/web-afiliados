import { getCollection, type CollectionEntry } from 'astro:content';
import { sitio } from '../sitio';

export type Post = CollectionEntry<'posts'>;

export async function listarPosts(): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    ({ data }) => !data.borrador && !(sitio.publicada && data.muestra),
  );
  return posts.sort((a, b) => +b.data.fecha - +a.data.fecha);
}

export const fechaLarga = (d: Date) =>
  d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function enlaceCompra(p: { asin?: string; url?: string }) {
  if (p.asin) {
    return `https://www.amazon.es/dp/${p.asin}${sitio.amazonTag ? `?tag=${sitio.amazonTag}` : ''}`;
  }
  return p.url;
}
