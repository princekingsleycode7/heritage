export type Product = {
  id: string;
  name: string;
  lineage: string;
  price: number;
  img: string;
  badge?: string;
  alt: string;
};

/**
 * The Imperial Register — the house's full line of men's traditional crowns.
 * One-of-one pieces, hand-beaded in the Lagos atelier.
 */
export const PRODUCTS: Product[] = [
  {
    id: "sovereign-ade",
    name: "The Sovereign Adé",
    lineage: "Royal blue velvet — gold beadwork, amber finial",
    price: 850,
    img: "/products/ade-sovereign.jpg",
    badge: "1 of 1",
    alt: "Royal blue velvet beaded crown with gold beadwork and an amber cross finial, resting on red velvet",
  },
  {
    id: "ivory-ancestor",
    name: "Ivory Ancestor Crown",
    lineage: "White beadwork — bird crest, ceremonial staff",
    price: 795,
    img: "/products/ade-ancestor.jpg",
    badge: "1 of 1",
    alt: "White beaded royal crown with a bird relief crest and a matching beaded staff, displayed on fur",
  },
  {
    id: "coral-rite",
    name: "Coral Rite Crown",
    lineage: "Coral-white beads — fur brim, openwork finial",
    price: 745,
    img: "/products/ade-coral.jpg",
    badge: "Low stock",
    alt: "White coral-beaded royal crown with an openwork finial and fur brim, photographed against the sky",
  },
  {
    id: "crimson-regalia",
    name: "Crimson Regalia Adé",
    lineage: "Crimson velvet — jewelled cross, crystal band",
    price: 895,
    img: "/products/ade-crimson.jpg",
    badge: "1 of 1",
    alt: "Crimson velvet beaded crown with a jewelled cross, teardrop crystal and rhinestone band on black",
  },
  {
    id: "jade-heirloom",
    name: "Jade Heirloom Adé",
    lineage: "Pale jade beads — orb finial, beaded staff",
    price: 820,
    img: "/products/ade-jade.jpg",
    badge: "New",
    alt: "Pale jade beaded royal crown with an orb finial and beaded staff on a blue tasselled presentation chest",
  },
];
