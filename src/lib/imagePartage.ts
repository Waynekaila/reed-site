import { readFileSync } from 'node:fs';
import opentype from 'opentype.js';
import sharp from 'sharp';
import { lettres, type NomLettre } from './lettres';

const VERT = '#22392F';
const BLANC = '#EEF1EC';
const LARGEUR = 1200;
const HAUTEUR = 630;
const MARGE = 64;

const lire = (chemin: string) => readFileSync(`${process.cwd()}/src/assets/${chemin}`);
const fichier = lire('polices/barlow-condensed-latin-700-normal.woff');
const police = opentype.parse(
  fichier.buffer.slice(fichier.byteOffset, fichier.byteOffset + fichier.byteLength) as ArrayBuffer,
);
const mot = lire('logo/reed-logo.svg').toString().match(/<g[\s\S]*<\/g>/)![0].replace(VERT, BLANC);

const mesurer = (texte: string, taille: number) => police.getAdvanceWidth(texte, taille);

function enLignes(texte: string, taille: number, largeur: number) {
  const lignes: string[] = [];
  for (const motSuivant of texte.split(' ')) {
    const essai = lignes.length ? `${lignes.at(-1)} ${motSuivant}` : motSuivant;
    if (lignes.length && mesurer(essai, taille) <= largeur) lignes[lignes.length - 1] = essai;
    else lignes.push(motSuivant);
  }
  return lignes;
}

/** Le titre, aussi grand que possible, posé sur le bas de l'image. Le texte devient des tracés. */
function titre(texte: string, x: number, bas: number, largeur: number, tailleMax: number, lignesMax: number) {
  let taille = tailleMax;
  let lignes = enLignes(texte, taille, largeur);
  while (
    taille > 32 &&
    (lignes.length > lignesMax ||
      lignes.length * taille * 0.95 > 370 ||
      lignes.some((ligne) => mesurer(ligne, taille) > largeur))
  ) {
    taille -= 4;
    lignes = enLignes(texte, taille, largeur);
  }
  return lignes
    .map((ligne, i) => {
      const y = bas - (lignes.length - 1 - i) * taille * 0.95;
      return `<path fill="${BLANC}" d="${police.getPath(ligne, x, y, taille).toPathData(1)}"/>`;
    })
    .join('');
}

const dessiner = (contenu: string) =>
  sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${LARGEUR}" height="${HAUTEUR}"><rect width="100%" height="100%" fill="${VERT}"/>${contenu}</svg>`,
    ),
  )
    .png({ palette: true, compressionLevel: 9 })
    .toBuffer();

/** Le mot REED sur toute la largeur, et la signature. */
export function imageAccueil(signature: string) {
  const echelle = (LARGEUR - 2 * MARGE) / 403;
  return dessiner(
    `<g transform="translate(${MARGE} ${MARGE - 34}) scale(${echelle})">${mot}</g>` +
      titre(signature, MARGE, HAUTEUR - 34, LARGEUR - 2 * MARGE, 68, 1),
  );
}

/** Le titre de la page, avec la lettre du projet ou le logo. */
export function imageTitre(texte: string, lettre?: NomLettre) {
  const bas = HAUTEUR - MARGE - 14;
  if (!lettre) {
    return dessiner(
      `<g transform="translate(${MARGE} ${MARGE}) scale(0.72)">${mot}</g>` +
        titre(texte, MARGE, bas, LARGEUR - 2 * MARGE, 220, 2),
    );
  }
  const echelle = (HAUTEUR - 2 * MARGE) / 180;
  const x = MARGE + lettres[lettre].largeur * echelle + 56;
  return dessiner(
    `<path fill="${BLANC}" transform="translate(${MARGE} ${MARGE}) scale(${echelle})" d="${lettres[lettre].trace}"/>` +
      `<g transform="translate(${x} ${MARGE}) scale(0.5)">${mot}</g>` +
      titre(texte, x, bas, LARGEUR - MARGE - x, 190, 3),
  );
}
