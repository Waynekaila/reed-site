import type { APIRoute, GetStaticPaths } from 'astro';
import { lireProjets, lireReed } from '../../lib/contenus';
import { imageTitre } from '../../lib/imagePartage';
import { teintesDe } from '../../lib/couleurs';

type Props = { texte: string; projet?: string };

export const getStaticPaths = (async () => {
  const projets = await lireProjets();
  const { principe } = (await lireReed()).data;
  const pages: Record<string, Props> = {
    accueil: { texte: principe.join(' ') },
    projets: { texte: 'Projets' },
    equipe: { texte: 'Équipe' },
    'a-propos': { texte: 'À propos' },
    contact: { texte: 'Contact' },
    'mentions-legales': { texte: 'Mentions légales' },
  };
  for (const { id, data } of projets) pages[`projet-${id}`] = { texte: data.nom, projet: id };
  return Object.entries(pages).map(([nom, props]) => ({ params: { nom }, props }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<Props> = async ({ props }) => {
  const { fond, texte } = teintesDe(props.projet ?? 'nhill');
  const image = await imageTitre(props.texte, fond, texte);
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/png' } });
};
