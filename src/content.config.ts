import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { secciones, type Seccion } from './sitio';

const claves = Object.keys(secciones) as [Seccion, ...Seccion[]];

// No hay campo de precio ni de estrellas a propósito: Amazon solo deja mostrarlos desde su API.
const producto = z.object({
  nombre: z.string(),
  para: z.string(),
  resumen: z.string(),
  pros: z.array(z.string()).default([]),
  contras: z.array(z.string()).default([]),
  asin: z.string().regex(/^[A-Z0-9]{10}$/).optional(),
  url: z.string().url().optional(),
});

export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
    schema: ({ image }) =>
      z.object({
        titulo: z.string(),
        entradilla: z.string(),
        seccion: z.enum(claves),
        fecha: z.coerce.date(),
        actualizado: z.coerce.date().optional(),
        autor: z.string().default('Redacción'),
        imagen: image().optional(),
        imagenAlt: z.string().default(''),
        borrador: z.boolean().default(false),
        muestra: z.boolean().default(false),
        productos: z.array(producto).default([]),
        fuentes: z.array(z.object({ titulo: z.string(), url: z.string().url() })).default([]),
      }),
  }),
};
