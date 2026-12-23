import { readFileSync } from 'node:fs';
import opentype from 'opentype.js';
import sharp from 'sharp';

const VERT = '#22392F';
const TERRE = '#5A3A26';
const SOL = 84;
const LARGEUR = 1200;
const HAUTEUR = 630;
const MARGE = 64;

const lire = (chemin: string) => readFileSync(`${process.cwd()}/src/assets/${chemin}`);
const fichier = lire('polices/alegreya-sans-latin-800-normal.woff');
const police = opentype.parse(
  fichier.buffer.slice(fichier.byteOffset, fichier.byteOffset + fichier.byteLength) as ArrayBuffer,
);
const mot = lire('logo/reed-logo.svg').toString().match(/<g[\s\S]*<\/g>/)![0];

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
function titre(texte: string, x: number, bas: number, largeur: number, tailleMax: number, lignesMax: number, couleur: string) {
  let taille = tailleMax;
  let lignes = enLignes(texte, taille, largeur);
  while (
    taille > 32 &&
    (lignes.length > lignesMax ||
      lignes.length * taille * 0.95 > 330 ||
      lignes.some((ligne) => mesurer(ligne, taille) > largeur))
  ) {
    taille -= 4;
    lignes = enLignes(texte, taille, largeur);
  }
  return lignes
    .map((ligne, i) => {
      const y = bas - (lignes.length - 1 - i) * taille * 0.95;
      return `<path fill="${couleur}" d="${police.getPath(ligne, x, y, taille).toPathData(1)}"/>`;
    })
    .join('');
}

/** Le logo, le titre de la page et le sol, sur la couleur du projet. */
export function imageTitre(texte: string, fond: string, couleur: string) {
  return sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${LARGEUR}" height="${HAUTEUR}"><rect width="100%" height="100%" fill="${fond}"/><rect y="${HAUTEUR - SOL}" width="100%" height="${SOL}" fill="${TERRE}"/><g transform="translate(${MARGE} ${MARGE}) scale(0.6)">${mot.replace(VERT, couleur)}</g>${titre(texte, MARGE, HAUTEUR - SOL - 50, LARGEUR - 2 * MARGE, 170, 2, couleur)}</svg>`,
    ),
  )
    .png({ palette: true, compressionLevel: 9 })
    .toBuffer();
}
