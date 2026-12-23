import type { ImageMetadata } from 'astro';
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { NomLettre } from './lettres';

type Fichiers = Record<string, ImageMetadata>;

const photos = import.meta.glob<ImageMetadata>(
  '/src/content/equipe/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
) as Fichiers;

const images = import.meta.glob<ImageMetadata>(
  '/src/content/projets/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
) as Fichiers;

const morceaux = (chemin: string) => chemin.split('/');
const sansExtension = (nom: string) => nom.replace(/\.[^.]+$/, '').toLowerCase();

export async function lireReed() {
  const reed = await getEntry('reed', 'reed');
  if (!reed) throw new Error('Le fichier src/content/reed/reed.md est introuvable.');
  return reed;
}

export async function lireEquipe() {
  const fiches = await getCollection('equipe');
  return fiches.sort(
    (a, b) => a.data.ordre - b.data.ordre || a.data.nom.localeCompare(b.data.nom, 'fr'),
  );
}

export async function lireProjets() {
  const fiches = await getCollection('projets');
  return fiches.sort(
    (a, b) => a.data.ordre - b.data.ordre || a.data.nom.localeCompare(b.data.nom, 'fr'),
  );
}

/** Les trois projets portés par les lettres E, E et D. */
export function projetsDesLettres(projets: CollectionEntry<'projets'>[]) {
  if (projets.length <= 3) return projets;
  return projets.filter((projet) => projet.data.vedette).slice(0, 3);
}

/** La lettre portée par un projet, s'il en a une. */
export function lettreDe(projets: CollectionEntry<'projets'>[], id: string): NomLettre | undefined {
  const rang = projetsDesLettres(projets).findIndex((projet) => projet.id === id);
  return (['E', 'E', 'D'] as const)[rang];
}

export const adresseDe = (projet: { id: string }) => `/projets/${projet.id}/`;

/** Un e-mail dont l'objet est déjà rempli. Sans e-mail, le profil LinkedIn. */
export async function lienPourEcrire(objet: string) {
  const { email, linkedin } = (await lireReed()).data;
  return email ? `mailto:${email}?subject=${encodeURIComponent(objet)}` : linkedin;
}

/** La photo qui porte le même nom que la fiche, si elle existe. */
export function photoDe(id: string) {
  const chemin = Object.keys(photos).find((c) => sansExtension(morceaux(c).at(-1)!) === id);
  return chemin ? photos[chemin] : undefined;
}

/** Les images d'un projet, dans l'ordre de leurs noms. */
export function imagesDe(projet: CollectionEntry<'projets'>) {
  return Object.keys(images)
    .filter((c) => morceaux(c).at(-2)!.toLowerCase() === projet.id)
    .sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }))
    .map((chemin) => ({
      src: images[chemin]!,
      alt:
        projet.data.descriptions?.[morceaux(chemin).at(-1)!] ??
        `Image du projet ${projet.data.nom}`,
    }));
}

/** Une lettre est haute et étroite : une image en hauteur y tient mieux. */
export function imageDeLettre(projet: CollectionEntry<'projets'>) {
  const toutes = imagesDe(projet);
  return toutes.find(({ src }) => src.height > src.width) ?? toutes[0];
}

export const initiales = (nom: string) =>
  nom
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((mot) => mot[0]!.toUpperCase())
    .join('');
