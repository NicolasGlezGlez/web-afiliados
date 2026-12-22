import { ruta } from '../lib/ruta';
import { listarPosts } from '../lib/posts';
import { secciones } from '../sitio';
export async function GET() {
  const posts = await listarPosts();
  return Response.json(
    posts.map((p) => ({
      titulo: p.data.titulo,
      entradilla: p.data.entradilla,
      url: ruta(`/${p.id}/`),
      seccion: secciones[p.data.seccion].nombre,
      texto: [...p.data.productos.map((x) => x.nombre), (p.body ?? '').replace(/[#*|_>`\-]/g, ' ')].join(' '),
    })),
  );
}
