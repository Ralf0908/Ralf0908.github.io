// Hier wird festgelegt, welche Angaben jede Projekt-Datei oben (im "Frontmatter") haben muss.
// Fehlt etwas oder ist falsch geschrieben, meldet Astro beim Bauen einen verständlichen Fehler.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  // Alle .md-Dateien in src/content/projects/de/ und .../en/
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(), // 1–2 Sätze für die Projektkarte
    status: z.enum(['planned', 'in-progress', 'done']),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date().optional(), // Projektstart, z. B. 2026-12-13 (optional)
    order: z.number().default(100), // kleinere Zahl = weiter vorne
    icon: z.enum(['gear', 'arm', 'chip', 'code']).default('gear'),
  }),
});

export const collections = { projects };
