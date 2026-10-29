/**
 * STUDS AND CUFFS BY IMPERIAL TREASURES — the house's accessories subsidiary.
 * A sub product category: browsable in /shop (#studs-and-cuffs), teased
 * briefly on the home page. Shares the same bag as the crowns.
 */

export type Accessory = {
  id: string;
  name: string;
  /** Short material/mood descriptor — shown under the name, like lineage. */
  line: string;
  price: number;
  img: string;
  badge?: string;
  alt: string;
  short: string;
};

export const SUBSIDIARY = {
  eyebrow: "Our Subsidiary Brand",
  name: "Studs and Cuffs by Imperial Treasures",
  /** Brief home-page teaser copy. */
  teaser: {
    lead: "Our accessories division — studs, cufflinks, and complementary fashion accessories for men and women. Contemporary fashion, elegance, and individuality in every finishing touch.",
    close: "Both brands share a common heritage but serve different customer needs.",
  },
  /** Fuller copy for the shop section. */
  shop: {
    lead: "Studs and Cuffs by Imperial Treasures is our accessories division, focused on studs, cufflinks, and complementary fashion accessories for men and women. The brand combines contemporary fashion, elegance, and individuality, offering accessories that complement personal style and provide distinctive finishing touches.",
    body: "It draws from the wider Imperial Treasures commitment to quality, creativity, and distinction while developing its own identity, collections, and customer base. We intend to use this division to reach a broader fashion-conscious audience, promote new collections, attract gift buyers, and grow our online sales.",
    close: "Both brands share a common heritage but serve different customer needs.",
  },
} as const;

export const ACCESSORIES: Accessory[] = [
  {
    id: "sc-sovereign-cufflinks",
    name: "The Sovereign Cufflinks",
    line: "Gold-tone, crown emblem — hand-polished",
    price: 120,
    img: "/products/accessories/sc-cufflinks.png",
    badge: "Signature",
    alt: "Pair of round gold-tone cufflinks with an embossed crown emblem on black velvet",
    short:
      "Hand-polished gold-tone cufflinks crowned with the house emblem. Presence in every cuff.",
  },
  {
    id: "sc-delta-studs",
    name: "Delta Cowrie Studs",
    line: "Gold studs, cowrie shell accent — for her",
    price: 95,
    img: "/products/accessories/sc-studs.png",
    badge: "New",
    alt: "Pair of small gold stud earrings with a cowrie shell accent on black velvet",
    short:
      "Gold studs with a cowrie accent — a quiet piece of the Delta, worn close.",
  },
  {
    id: "sc-executive-tie-bar",
    name: "The Executive Tie Bar",
    line: "Gold-tone, engraved crown motif",
    price: 85,
    img: "/products/accessories/sc-tiebar.png",
    alt: "Slim gold-tone tie bar with an engraved crown motif clasped on a black silk tie",
    short:
      "A gold tie bar engraved with the crown — the finishing touch for boardroom and gala.",
  },
  {
    id: "sc-royal-set",
    name: "The Royal Presentation Set",
    line: "Cufflinks + studs in a black-and-gold box",
    price: 240,
    img: "/products/accessories/sc-giftset.png",
    badge: "Gift ready",
    alt: "Open black lacquer presentation box with gold velvet lining holding gold cufflinks and stud earrings",
    short:
      "Cufflinks and studs seated in a lacquered presentation box. For the ones you honour.",
  },
];
