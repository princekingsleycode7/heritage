/**
 * THE IMPERIAL REGISTER — seed catalog.
 *
 * This file is the house's canonical SEED data. At runtime the site reads the
 * catalog through src/lib/catalog.ts, which uses Supabase when its keys are
 * configured and otherwise falls back to the local JSON file (development
 * only) — that JSON file is auto-seeded from this list on first run.
 *
 * There are no prices here by design: every piece is enquired about and
 * commissioned personally over WhatsApp (see src/lib/contact.ts).
 */

export type ProductColor = { name: string; hex: string };

export type GalleryShot = { src: string; label: string; alt: string };

/** A craft-detail row. `icon` is a key of PRODUCT_ICONS (see product-icons.ts). */
export type ProductDetailRow = { label: string; note: string; icon: string };

export type ProductWorlds = {
  kicker: string;
  delta: { title: string; body: string };
  world: { title: string; body: string };
};

export type ProductWear = {
  heritage: { title: string; body: string };
  corporate: { title: string; body: string };
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  lineage: string;
  img: string;
  badge?: string;
  alt: string;
  /* ── detail-page narrative ── */
  short: string;
  /** Full-bleed opening statement — the hook. */
  opening: string;
  /** Dual identity: what the piece is called here vs. everywhere else. */
  worlds: ProductWorlds;
  /** Two ways to wear it — heritage vs. corporate. */
  wear: ProductWear;
  /** Craft spec grid. */
  details: ProductDetailRow[];
  colors?: ProductColor[];
  colorsNote?: string;
  /** Closing line — the sign-off band. */
  closing: string;
  availability: string;
  leadTime: string;
  gallery: GalleryShot[];
};

export const SEED_PRODUCTS: Product[] = [
  {
    id: "imperial-bolar",
    slug: "imperial-bolar",
    name: "The Imperial Bolar / Top Hat",
    lineage: "Premium velvet — hand-finished bow",
    img: "/products/bolar-1.jpg",
    badge: "House Signature",
    alt: "The Imperial Bolar premium velvet top hat in imperial red, held out on a gloved hand by a man wearing one",
    short:
      "Premium velvet Top Hat with hand-finished bow. For palace and boardroom.",
    opening: "This is more than a hat. It is presence.",
    worlds: {
      kicker: "One masterpiece, two worlds.",
      delta: {
        title: "In the Niger Delta — the Bolar",
        body: "Known as Bolar in the Niger Delta — the crown of kings and chiefs.",
      },
      world: {
        title: "In the world — the Top Hat",
        body: "Known worldwide as the Top Hat — the symbol of luxury and class.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With Etibo or Woko for weddings and chieftaincy ceremonies.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With suits and tuxedos for galas and luxury events.",
      },
    },
    details: [
      { label: "Premium Velvet", note: "Deep-pile velvet, hand-cut and steamed to a soft lustre.", icon: "layers" },
      { label: "Firm Structure", note: "Engineered to hold its line all evening — no slouch, no sag.", icon: "box" },
      { label: "Hand-finished Bow", note: "The house bow, tied and stitched by hand at the atelier.", icon: "feather" },
      { label: "Lightweight Comfort", note: "All presence, no weight — lined for long occasions.", icon: "ruler" },
    ],
    colors: [
      { name: "Imperial Red", hex: "#b01e28" },
      { name: "Royal Blue", hex: "#1d3fb8" },
      { name: "Classic Black", hex: "#0e0e12" },
    ],
    colorsNote: "Pictured in Imperial Red, Royal Blue & Classic Black. Available in other colours on request.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "/products/bolar-1.jpg",
        label: "Imperial Red",
        alt: "The Imperial Bolar in imperial red velvet with a hand-finished bow, held out on a gloved hand",
      },
      {
        src: "/products/bolar-2.jpg",
        label: "Royal Blue",
        alt: "The Imperial Bolar in royal blue velvet with a black velvet bow, held out on a gloved hand",
      },
      {
        src: "/products/bolar-3.jpg",
        label: "Classic Black",
        alt: "The Imperial Bolar in classic black velvet with a hand-finished bow, held out on a gloved hand",
      },
    ],
  },
  {
    id: "sovereign-ade",
    slug: "sovereign-ade",
    name: "The Sovereign Adé",
    lineage: "Royal blue velvet — gold beadwork, amber finial",
    img: "/products/ade-sovereign.jpg",
    badge: "1 of 1",
    alt: "Royal blue velvet beaded crown with gold beadwork and an amber cross finial, resting on red velvet",
    short:
      "Royal blue velvet Adé with gold beadwork and an amber-cross finial. For the head that leads the room.",
    opening: "Not every head wears a crown. Some are crowned.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — the Adé",
        body: "The beaded crown of royalty — layered, hand-knotted, earned over generations.",
      },
      world: {
        title: "In the world — the State Crown",
        body: "The universal silhouette of sovereignty, recognised in every room on earth.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With agbada and coral beads at traditional engagements, homages and title-taking.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With black tie at honours, galas and milestone celebrations.",
      },
    },
    details: [
      { label: "Hand-knotted Beadwork", note: "Thousands of crystals and beads, set one pass at a time.", icon: "gem" },
      { label: "Velvet Crown Base", note: "Royal blue velvet, blocked and stitched for a firm crown.", icon: "layers" },
      { label: "Amber-cross Finial", note: "The house finial — cast, faceted and set by hand.", icon: "star" },
      { label: "Inner Drawstring Fit", note: "Adjusted to the wearer before it leaves the atelier.", icon: "ruler" },
    ],
    colorsNote: "Commissioned in other colourways on request.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "/products/ade-sovereign.jpg",
        label: "The Register",
        alt: "Royal blue velvet beaded crown with gold beadwork and an amber cross finial, resting on red velvet",
      },
      {
        src: "/products/gallery/sovereign-angle.png",
        label: "Three-quarter view",
        alt: "The Sovereign Adé seen from a three-quarter angle on red velvet under a warm spotlight",
      },
      {
        src: "/products/gallery/sovereign-detail.png",
        label: "Beadwork, up close",
        alt: "Macro detail of the gold beadwork and amber cross finial on the Sovereign Adé",
      },
    ],
  },
  {
    id: "ivory-ancestor",
    slug: "ivory-ancestor",
    name: "Ivory Ancestor Crown",
    lineage: "White beadwork — shell appliqué, ceremonial staff",
    img: "/products/ade-ancestor.jpg",
    badge: "1 of 1",
    alt: "White beaded royal crown with shell appliqué motifs and a matching beaded staff, displayed on fur",
    short:
      "White beadwork and shell appliqué with a ceremonial staff. For peace-making, memory and heritage days.",
    opening: "White speaks first at every gathering of consequence.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — the elder's dome",
        body: "Worn when peace is made and ancestors are called — white beads, clean hands.",
      },
      world: {
        title: "In the world — a living museum piece",
        body: "Shell and seed bead, composed like art and worn like history.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With Etibo at peace-making, memorials and ancestral commemorations.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With cream tailoring at cultural showcases and gallery openings.",
      },
    },
    details: [
      { label: "Shell Appliqué", note: "Cowries and cut shells, laid and set by hand into motifs.", icon: "shell" },
      { label: "Hand-strung Beads", note: "Ivory seed beads on line — dense, even, unbroken.", icon: "hand" },
      { label: "Ceremonial Staff", note: "The matching beaded staff accompanies the crown.", icon: "wand" },
      { label: "Feather-light Build", note: "Structured for ceremony, weighted for comfort.", icon: "feather" },
    ],
    colorsNote: "Commissioned in other colourways on request.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "/products/ade-ancestor.jpg",
        label: "The Register",
        alt: "White beaded royal crown with shell appliqué motifs and a matching beaded staff on fur",
      },
      {
        src: "/products/gallery/ancestor-angle.png",
        label: "Three-quarter view",
        alt: "The Ivory Ancestor Crown seen from a three-quarter angle on dark fur",
      },
      {
        src: "/products/gallery/ancestor-detail.png",
        label: "Beadwork, up close",
        alt: "Macro detail of the white seed beads and cowrie shell appliqué on the Ivory Ancestor Crown",
      },
    ],
  },
  {
    id: "coral-rite",
    slug: "coral-rite",
    name: "Coral Rite Crown",
    lineage: "Coral-white shells — fur brim, openwork finial",
    img: "/products/ade-coral.jpg",
    badge: "Low stock",
    alt: "White coral-beaded royal crown with an openwork finial and fur brim, photographed against the sky",
    short:
      "Shell-built crown with an openwork finial over a fur brim. For riverside rites and royal entrances.",
    opening: "Built shell by shell, the way the rivers taught us.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — the river rite",
        body: "Shells from the water, worn at the water — for homecomings and riverside ceremonies.",
      },
      world: {
        title: "In the world — sculpture you can wear",
        body: "An openwork finial and fur brim that photograph like architecture.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With Woko at river rites, weddings and homecoming ceremonies.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With monochrome tailoring at premieres and private views.",
      },
    },
    details: [
      { label: "Openwork Shell Finial", note: "A crown upon the crown — cut shells in open composition.", icon: "shell" },
      { label: "Fur Brim", note: "A soft halo of fur that frames the face in photographs.", icon: "cloud" },
      { label: "Hand-set Shells", note: "Every shell placed, levelled and secured by hand.", icon: "hand" },
      { label: "Structured but Light", note: "Holds its architecture without weighing on the wearer.", icon: "feather" },
    ],
    colorsNote: "Commissioned in other colourways on request.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "/products/ade-coral.jpg",
        label: "The Register",
        alt: "White coral-beaded royal crown with an openwork finial and fur brim",
      },
      {
        src: "/products/gallery/coral-angle.png",
        label: "Three-quarter view",
        alt: "The Coral Rite Crown seen from a three-quarter angle on a dark velvet pedestal",
      },
      {
        src: "/products/gallery/coral-detail.png",
        label: "Beadwork, up close",
        alt: "Macro detail of the hand-set seashells and openwork finial on the Coral Rite Crown",
      },
    ],
  },
  {
    id: "crimson-regalia",
    slug: "crimson-regalia",
    name: "Crimson Regalia Adé",
    lineage: "Crimson velvet — jewelled cross, crystal band",
    img: "/products/ade-crimson.jpg",
    badge: "1 of 1",
    alt: "Crimson velvet beaded crown with a jewelled cross, teardrop crystal and rhinestone band on black",
    short:
      "Crimson velvet Adé with a jewelled cross and crystal band. For the rooms that remember you.",
    opening: "Red is not a colour. It is an announcement.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — the chieftain's red",
        body: "Crimson is the colour of title-taking — worn when a man's name changes.",
      },
      world: {
        title: "In the world — the red-carpet crown",
        body: "Crystal, gold and velvet that hold a camera flash without apology.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With Etibo and coral beads at chieftaincy and cultural ceremonies.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With dinner suits at galas, award nights and landmark birthdays.",
      },
    },
    details: [
      { label: "Jewelled Cross Face", note: "The house cross in cut crystal over crimson beads.", icon: "gem" },
      { label: "Crystal Band", note: "A rhinestone band that catches light from every angle.", icon: "sparkles" },
      { label: "Crimson Velvet Dome", note: "Deep red velvet, blocked firm and hand-finished.", icon: "crown" },
      { label: "Comfort-lined Interior", note: "Lined and padded for hours of wear.", icon: "feather" },
    ],
    colorsNote: "Commissioned in other colourways on request.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "/products/ade-crimson.jpg",
        label: "The Register",
        alt: "Crimson velvet beaded crown with a jewelled cross, teardrop crystal and rhinestone band on black",
      },
      {
        src: "/products/gallery/crimson-angle.png",
        label: "Three-quarter view",
        alt: "The Crimson Regalia Adé seen from a three-quarter angle on black velvet",
      },
      {
        src: "/products/gallery/crimson-detail.png",
        label: "Beadwork, up close",
        alt: "Macro detail of the jewelled crystal cross and rhinestone band on the Crimson Regalia Adé",
      },
    ],
  },
  {
    id: "jade-heirloom",
    slug: "jade-heirloom",
    name: "Jade Heirloom Adé",
    lineage: "Pale jade beads — orb finial, beaded staff",
    img: "/products/ade-jade.jpg",
    badge: "New",
    alt: "Pale jade beaded royal crown with an orb finial and beaded staff on a blue tasselled presentation chest",
    short:
      "Pale jade beadwork with an orb finial and matching staff. For houses building a legacy.",
    opening: "Some pieces are bought. This one is inherited.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — the house crown",
        body: "Made for the family strongroom — brought out at coronations and homages.",
      },
      world: {
        title: "In the world — the heirloom",
        body: "A presentation chest, a staff, and a crown that outlives its first owner.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With traditional regalia at coronations, homages and festivals.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With tailoring at private dinners, launches and dedications.",
      },
    },
    details: [
      { label: "Pale Jade Beadwork", note: "Sea-foam beads, hand-strung in dense, even passes.", icon: "gem" },
      { label: "Orb Finial", note: "The beaded orb — the house's mark of continuity.", icon: "crown" },
      { label: "Matching Beaded Staff", note: "A full-length staff in the same hand-strung jade.", icon: "wand" },
      { label: "Presentation Chest", note: "A tasselled royal-blue chest for keeping and passing on.", icon: "package" },
    ],
    colorsNote: "Commissioned in other colourways on request.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "/products/ade-jade.jpg",
        label: "The Register",
        alt: "Pale jade beaded royal crown with an orb finial and beaded staff on a blue presentation chest",
      },
      {
        src: "/products/gallery/jade-angle.png",
        label: "Three-quarter view",
        alt: "The Jade Heirloom Adé seen from a three-quarter angle on its presentation chest",
      },
      {
        src: "/products/gallery/jade-detail.png",
        label: "Macro detail",
        alt: "Macro detail of the pale jade seed beadwork and orb finial on the Jade Heirloom Adé",
      },
    ],
  },
];

/** URL-safe slug from a product name, e.g. "The Royal Adé II" → "the-royal-ade-ii". */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // strip accents so "Adé" → "ade"
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
