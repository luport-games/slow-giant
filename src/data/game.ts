export const gameName = 'The Slow Giant';
/** Steam store page; keep null until the page exists (then a wishlist link appears). */
export const steamUrl: string | null = null;
/** Newsletter service form target; null renders nothing. */
export const newsletterAction: string | null = null;

export const coreSentence = {
  en: 'A wordless puzzle adventure about befriending a dying giant who carries the last city of the world on its back.',
  de: 'Ein wortloses Rätsel-Abenteuer über die Freundschaft zu einem sterbenden Riesen, auf dessen Rücken die letzte Stadt der Welt lebt.',
} as const;
