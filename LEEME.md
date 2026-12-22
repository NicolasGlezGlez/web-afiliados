# Web de afiliados

- Verla en el ordenador: `npm run dev` y abrir http://localhost:4321/web-afiliados/
- Generar la web final: `npm run build` (queda en `dist/`)
- Publicarla en GitHub Pages: `npm run publicar` (sube `dist/` a la rama `gh-pages`)

## Cambiar nombre, colores, secciones o identificador de Amazon
Todo está en `src/sitio.ts`.

## Escribir un post
Crear un `.md` en `src/content/posts/`. El nombre del archivo es la dirección del post. Copiar la cabecera de `muestra-guia.md` y quitar `muestra: true`.
- `borrador: true` lo oculta en todas partes.
- Cada producto lleva `asin` (Amazon; el identificador se añade solo) o `url` (otra tienda, con el enlace de afiliado completo).
- No hay campo de precio ni de estrellas: Amazon solo deja mostrarlos con sus enlaces o su API.
- `imagen: ./foto.jpg` y `imagenAlt` son opcionales. Solo fotos propias o con permiso.

## Antes de publicar
En `src/sitio.ts`: `url` y `base` (dominio), `titular`, `nif`, `domicilio`, `email` y `publicada: true`. Si cambia el alojamiento, corregirlo en `src/pages/privacidad.astro` y revisar los textos legales.
