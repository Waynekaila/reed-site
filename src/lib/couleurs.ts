/** Le fond de chaque projet, et la couleur du texte posé dessus. */
const couleurs: Record<string, { fond: string; texte: string }> = {
  nhill: { fond: '#BCD3DC', texte: '#22392F' },
  'motoculteur-electrique': { fond: '#E9C98F', texte: '#22392F' },
  elikya: { fond: '#0E3B2D', texte: '#EEF1EC' },
};

export const teintesDe = (id: string) => couleurs[id] ?? { fond: '#C5D1C6', texte: '#22392F' };

export const styleDe = (id: string) => {
  const { fond, texte } = teintesDe(id);
  return `--fond: ${fond}; --sur-fond: ${texte}`;
};
