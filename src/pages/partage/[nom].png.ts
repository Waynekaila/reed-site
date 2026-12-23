import type { APIRoute, GetStaticPaths } from 'astro';
import { lettreDe, lireProjets, lireReed } from '../../lib/contenus';
import { imageAccueil, imageTitre } from '../../lib/imagePartage';
import type { NomLettre } from '../../lib/lettres';

type Props = {
  texte: string;
  lettre?: NomLettre;
  accueil?: boolean;
};

export const getStaticPaths = (async () => {
  const projets = await lireProjets();
  const { signature } = (await lireReed()).data;
  const pages: Record<string, Props> = {
    accueil: { texte: signature, accueil: true },
    projets: { texte: 'Projets' },
    equipe: { texte: 'Équipe' },
    'a-propos': { texte: 'À propos' },
    contact: { texte: 'Contact' },
    'mentions-legales': { texte: 'Mentions légales' },
  };
  for (const projet of projets) {
    pages[`projet-${projet.id}`] = {
      texte: projet.data.nom,
      lettre: lettreDe(projets, projet.id),
    };
  }
  return Object.entries(pages).map(([nom, props]) => ({ params: { nom }, props }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<Props> = async ({ props }) => {
  const { texte, lettre, accueil } = props;
  const image = await (accueil ? imageAccueil(texte) : imageTitre(texte, lettre));
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/png' } });
};
