import type { Lang } from '@luport/site-kit/i18n';

/** Page copy. Tone: melancholic, warm, calm. No promises (date, price, platforms). */
export const copy = {
  en: {
    title: 'The Slow Giant – a wordless puzzle adventure (work in progress)',
    description:
      'A wordless puzzle adventure about befriending a dying giant who carries the last city of the world on its back. Work in progress.',
    wip: 'Work in progress – prototype footage, not final art.',
    aboutTitle: 'The game',
    about: [
      'You are a small figure on the back of Toma, an old giant who is slowly dying. His back carries the last city of the world, its windows glowing against the ash.',
      'Together you cross a quiet, ruined land: climbing, listening, solving puzzles with the giant as your partner. Nobody speaks. The story is told in pictures.',
    ],
    prototypeTitle: 'From the prototype',
    far: {
      alt: 'Prototype capture, work in progress: the giant Toma, small against grey hills, with a few lit houses on his back.',
      caption: 'Prototype footage (work in progress): the giant crosses the ash land, warm light in the windows on his back.',
    },
    near: {
      alt: 'Prototype capture, work in progress: a small figure in a red coat stands on a terrace among houses and ladders on the giant’s back.',
      caption: 'Prototype footage (work in progress): up close, the city on the giant’s back. The labels in the picture are German prototype labels.',
    },
    styleFar: {
      alt: 'Work in progress – style test: a moss-covered giant with a plated shell crosses a misty, ruined plain under a dark, stormy sky.',
      caption: 'Work in progress – style test (Stiltest): the giant in the ash land.',
    },
    styleNear: {
      alt: 'Work in progress – style test: close view of the giant’s mossy shell, legs and head in grey mist.',
      caption: 'Work in progress – style test (Stiltest): the giant up close.',
    },
    steamTitle: 'Steam',
    steamSoon: 'Steam page coming soon',
    steamWishlist: 'Wishlist on Steam',
    devlogTitle: 'Devlog',
    devlogText: 'Short notes from the making of the game.',
    devlogLink: 'Read the devlog',
    rssLink: 'RSS feed',
    devlogHeading: 'Devlog',
    devlogIntro: 'Short notes from the making of The Slow Giant.',
    devlogEmpty: 'No posts yet. The first one will appear here.',
    backHome: 'Back to The Slow Giant',
    wipPost: 'Work in progress',
    fallbackNote: 'This post is not translated yet; the English original is shown.',
    notFoundTitle: 'Page not found',
    notFoundText: 'This path leads nowhere. Back to the giant:',
    feedTitle: 'The Slow Giant – Devlog',
    feedDescription: 'Devlog of The Slow Giant, a wordless puzzle adventure.',
  },
  de: {
    title: 'The Slow Giant – ein wortloses Rätsel-Abenteuer (in Arbeit)',
    description:
      'Ein wortloses Rätsel-Abenteuer über die Freundschaft zu einem sterbenden Riesen, auf dessen Rücken die letzte Stadt der Welt lebt. In Arbeit.',
    wip: 'In Arbeit – Aufnahmen aus dem Prototyp, nicht die endgültige Grafik.',
    aboutTitle: 'Das Spiel',
    about: [
      'Du bist eine kleine Figur auf dem Rücken von Toma, einem alten Riesen, der langsam stirbt. Auf seinem Rücken liegt die letzte Stadt der Welt, ihre Fenster leuchten gegen die Asche.',
      'Gemeinsam durchquert ihr ein stilles, zerfallenes Land: klettern, lauschen, Rätsel lösen, mit dem Riesen als Partner. Niemand spricht. Die Geschichte erzählt sich in Bildern.',
    ],
    prototypeTitle: 'Aus dem Prototyp',
    far: {
      alt: 'Aufnahme aus dem Prototyp, in Arbeit: der Riese Toma, klein vor grauen Hügeln, mit einigen erleuchteten Häusern auf dem Rücken.',
      caption: 'Aufnahme aus dem Prototyp (in Arbeit): Der Riese zieht durch das Aschenland, warmes Licht in den Fenstern auf seinem Rücken.',
    },
    near: {
      alt: 'Aufnahme aus dem Prototyp, in Arbeit: eine kleine Figur im roten Mantel steht auf einer Terrasse zwischen Häusern und Leitern auf dem Rücken des Riesen.',
      caption: 'Aufnahme aus dem Prototyp (in Arbeit): die Stadt auf dem Rücken des Riesen aus der Nähe. Die Beschriftungen im Bild sind deutsche Prototyp-Beschriftungen.',
    },
    styleFar: {
      alt: 'In Arbeit – Stiltest: ein moosbewachsener Riese mit Panzerplatten zieht unter dunklem Gewitterhimmel durch eine neblige, zerfallene Ebene.',
      caption: 'In Arbeit – Stiltest: der Riese im Aschenland.',
    },
    styleNear: {
      alt: 'In Arbeit – Stiltest: Nahansicht von Panzer, Beinen und Kopf des Riesen, bemoost, im grauen Dunst.',
      caption: 'In Arbeit – Stiltest: der Riese aus der Nähe.',
    },
    steamTitle: 'Steam',
    steamSoon: 'Steam-Seite folgt',
    steamWishlist: 'Auf die Wunschliste bei Steam',
    devlogTitle: 'Devlog',
    devlogText: 'Kurze Notizen aus der Entstehung des Spiels.',
    devlogLink: 'Zum Devlog',
    rssLink: 'RSS-Feed',
    devlogHeading: 'Devlog',
    devlogIntro: 'Kurze Notizen aus der Entstehung von The Slow Giant.',
    devlogEmpty: 'Noch keine Beiträge. Der erste erscheint hier.',
    backHome: 'Zurück zu The Slow Giant',
    wipPost: 'In Arbeit',
    fallbackNote: 'Dieser Beitrag ist noch nicht übersetzt; hier steht das englische Original.',
    notFoundTitle: 'Seite nicht gefunden',
    notFoundText: 'Dieser Pfad führt ins Leere. Zurück zum Riesen:',
    feedTitle: 'The Slow Giant – Devlog',
    feedDescription: 'Devlog von The Slow Giant, einem wortlosen Rätsel-Abenteuer.',
  },
} as const satisfies Record<Lang, unknown>;
