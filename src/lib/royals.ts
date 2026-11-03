/**
 * ROYAL HISTORY — the house showcase.
 *
 * The people we crown are not "clients" — they are the living showcase of
 * the house: kings, legends, moments of history. Each entry is one full
 * story: the home page shows the pictures and a subtitle, and "read more"
 * opens the full page devoted to that one figure.
 *
 * Pure string data (no icons, no JSX) so it crosses the server→client
 * boundary safely.
 */

export type RoyalPicture = {
  src: string;
  alt: string;
  /** the insight under/over the picture — "a subtitle to what is going on" */
  caption: string;
};

export type RoyalStory = {
  slug: string;
  /** Nº in the showcase */
  number: string;
  /** section eyebrow on the home panel */
  eyebrow: string;
  /** verbatim badge, e.g. "Historic Coronation" */
  badge: string;
  /** story title, e.g. "The Coronation of a Legend" */
  title: string;
  /** the figure, e.g. "His Majesty, King Jaja, Jeki VI" */
  name: string;
  kingdom: string;
  year: string;
  /** verbatim headline */
  headline: string;
  /** the span inside the headline rendered in gold italic */
  headlineAccent: string;
  /** the one-line insight under the headline */
  standfirst: string;
  /** 1–2 sentence lead for the home panel */
  lead: string;
  /** SEO caption, shown as small print + used as meta description */
  seoCaption: string;
  /** story body, in order: heading + paragraphs */
  chapters: { heading: string; paragraphs: string[] }[];
  /** verbatim credits */
  credits: { label: string; value: string }[];
  /** full-bleed opening picture on the story page */
  hero: RoyalPicture;
  /** the home panel collage — the pictures that tell the story */
  showcase: RoyalPicture[];
  /** editorial gallery on the story page */
  gallery: RoyalPicture[];
  video?: { src: string; caption: string };
  /** the piece itself, for the spec card */
  piece: { name: string; description: string };
};

export const ROYALS: RoyalStory[] = [
  {
    slug: "king-jaja-of-opobo",
    number: "01",
    eyebrow: "Royal History",
    badge: "Historic Coronation",
    title: "The Coronation of a Legend — King Jaja of Opobo",
    name: "His Majesty, King Jaja, Jeki VI",
    kingdom: "Opobo Kingdom — Rivers State, Nigeria",
    year: "2026",
    headline: "We made the crown for the King Jaja of Opobo, Jeki VI.",
    headlineAccent: "King Jaja of Opobo",
    standfirst:
      "A throne that carries the weight of history demands a crown worthy of its name.",
    lead:
      "In 2026, the ancient and revered Kingdom of Opobo crowned its new monarch — successor to the great King Jaja of Opobo himself — and entrusted Imperial Treasures with the symbol of his reign.",
    seoCaption:
      "The Official Coronation of HRM King Jaja, Jeki VI of Opobo Kingdom. Imperial Crown by Imperial Treasures.",
    chapters: [
      {
        heading: "The Commission",
        paragraphs: [
          "In 2026, the ancient and revered Kingdom of Opobo crowned its new monarch — His Majesty, King Jaja, Jeki VI, successor to the great King Jaja of Opobo himself.",
          "For this once-in-a-generation coronation, the kingdom entrusted Imperial Treasures to create the symbol of his reign:",
          "The Opobo Imperial Crown — our signature purple velvet imperial crown, adorned with full gold filigree, royal crystals and the Cross Orb of Sovereignty. Built to be seen from the back of the crowd, yet detailed for the throne.",
        ],
      },
      {
        heading: "The Moment",
        paragraphs: [
          "On the sacred red carpet, surrounded by his guards and his people, King Jaja made his entrance — cloaked in red, holding the sceptre of authority. Cameras flashed. The crowd bowed. A dynasty was reborn.",
          "And on his throne — seated beneath the inscribed seal of \u201cKing Jaja of Opobo\u201d — he reigned in full majesty, our crown gleaming upon his head.",
          "From the procession to the enthronement, our crown did not just sit — it made history.",
        ],
      },
    ],
    credits: [
      {
        label: "Crown",
        value:
          "The Opobo Imperial Crown (Purple & Gold) — Custom Designed & Handcrafted by Imperial Treasures",
      },
    ],
    hero: {
      src: "/royals/jaja/jaja-1.jpg",
      alt: "His Majesty, King Jaja, Jeki VI of Opobo, enthroned in full majesty beneath the inscribed seal of King Jaja of Opobo, wearing the Opobo Imperial Crown by Imperial Treasures",
      caption:
        "Enthroned beneath the inscribed seal of \u201cKing Jaja of Opobo\u201d — the Cross Orb of Sovereignty before him.",
    },
    showcase: [
      {
        src: "/royals/jaja/jaja-3.jpg",
        alt: "Profile portrait of King Jaja, Jeki VI of Opobo wearing the purple velvet and gold Opobo Imperial Crown by Imperial Treasures",
        caption:
          "The Opobo Imperial Crown — purple velvet, full gold filigree, royal crystals.",
      },
      {
        src: "/royals/jaja/jaja-4.jpg",
        alt: "King Jaja of Opobo entering the coronation cloaked in red, his people bowing around him",
        caption:
          "The entrance — cloaked in red, the crowd bowed. A dynasty reborn.",
      },
    ],
    gallery: [
      {
        src: "/royals/jaja/jaja-4.jpg",
        alt: "King Jaja of Opobo entering the coronation cloaked in red, surrounded by his guards and his people",
        caption: "The procession — the sacred red carpet.",
      },
      {
        src: "/royals/jaja/jaja-2.jpg",
        alt: "The crowning of King Jaja, Jeki VI — the Opobo Imperial Crown placed upon his head at the enthronement",
        caption: "The enthronement — the crown is set. The reign begins.",
      },
      {
        src: "/royals/jaja/jaja-3.jpg",
        alt: "King Jaja, Jeki VI of Opobo in profile, wearing the Opobo Imperial Crown by Imperial Treasures",
        caption: "Majesty in profile — built for the throne.",
      },
    ],
    video: {
      src: "/royals/jaja/jaja-story.mp4",
      caption: "Film — the coronation, as it happened.",
    },
    piece: {
      name: "The Opobo Imperial Crown",
      description:
        "Signature purple velvet imperial crown, full gold filigree, royal crystals and the Cross Orb of Sovereignty — custom designed and handcrafted for the coronation of King Jaja, Jeki VI. Built to be seen from the back of the crowd, yet detailed for the throne.",
    },
  },
];

export function royalBySlug(slug: string): RoyalStory | undefined {
  return ROYALS.find((r) => r.slug === slug);
}
