// Tracés exacts du logo. Ne pas les redessiner ni les arrondir.
export const lettres = {
  E: {
    largeur: 80,
    trace: 'M0 0L80 0L80 40L36 40L36 70L74 70L74 108L36 108L36 140L80 140L80 180L0 180Z',
  },
  D: {
    largeur: 100,
    trace:
      'M0 0L56 0Q100 0 100 50L100 130Q100 180 56 180L0 180ZM36 40L36 140L46 140Q60 140 60 122L60 58Q60 40 46 40Z',
  },
} as const;

export type NomLettre = keyof typeof lettres;
