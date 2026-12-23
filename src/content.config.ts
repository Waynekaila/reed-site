import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Dans les fiches, un champ laissé vide est accepté : il ne s'affiche pas sur le site.
const texte = z.string().trim().min(1);
const vide = (v: unknown) => (v === null || v === '' ? undefined : v);
const facultatif = <T extends z.ZodType>(type: T) => z.preprocess(vide, type.optional());

const reed = defineCollection({
  loader: glob({ pattern: 'reed.md', base: './src/content/reed' }),
  schema: z.object({
    signature: texte,
    principe: z.tuple([texte, texte]),
    ville: texte,
    email: facultatif(z.email()),
    whatsapp: facultatif(texte),
    linkedin: z.url(),
  }),
});

const equipe = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/equipe' }),
  schema: z.object({
    nom: texte,
    role: texte,
    fondateur: z.boolean().default(false),
    ordre: z.number().default(100),
    projets: facultatif(z.array(reference('projets'))),
    linkedin: facultatif(z.url()),
  }),
});

const projets = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projets' }),
  schema: z.object({
    nom: texte,
    nature: texte,
    ordre: z.number().default(100),
    vedette: z.boolean().default(false),
    accroche: facultatif(texte),
    probleme: texte,
    reponse: texte,
    pourQui: texte,
    objectif: facultatif(texte),
    stade: texte,
    site: facultatif(z.url()),
    // Partie de l'image visible dans la lettre de l'accueil.
    cadrage: facultatif(z.enum(['gauche', 'centre', 'droite'])),
    // Texte alternatif de chaque image, rangé par nom de fichier.
    descriptions: facultatif(z.record(z.string(), texte)),
  }),
});

export const collections = { reed, equipe, projets };
