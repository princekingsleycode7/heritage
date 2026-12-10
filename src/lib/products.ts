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
  {
    id: "azure-tide-ade",
    slug: "azure-tide-ade",
    name: "Azure Tide Shell Adé",
    lineage: "Sky-blue seed beads — sea-shell star & crescents",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813292/WhatsApp_Image_2026-11-02_at_10.23.05_AMfaed_hporm1.jpg",
    badge: "1 of 1",
    alt: "Sky-blue hand-beaded dome crown with a cylindrical beaded finial and white crushed sea-shell mosaic forming a central star and twin crescents",
    short:
      "Sky-blue seed beadwork inlaid with white coastal shell star and crescent motifs. Calm water, high authority.",
    opening: "The tide carries calm before it moves mountains.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — the river-sky crown",
        body: "Sky blue honours the open creeks and clear mornings of Okrika — crowned with coastal shell stars and crescents shaped by hand.",
      },
      world: {
        title: "In the world — sculptural beadwork",
        body: "Thousands of sky-blue glass seed beads set in sweeping vertical ridges around raw ivory shell mosaic — unmistakable at gallery distance or close range.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With white or powder-blue Etibo and coral strands for waterfront marriages, thanksgiving services, and chieftaincy outings.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With navy or stone double-breasted tailoring at cultural summits, museum dinners, and diaspora celebrations.",
      },
    },
    details: [
      {
        label: "Vertical Sky Beadwork",
        note: "Fine sky-blue glass seed beads stitched in continuous vertical ribs for crisp dome geometry.",
        icon: "gem",
      },
      {
        label: "Shell Star & Crescents",
        note: "Hand-broken white coastal shells inlaid as a five-pointed star flanked by twin crescent moons.",
        icon: "shell",
      },
      {
        label: "Beaded Pillar Finial",
        note: "A compact cylindrical finial wrapped tightly in matching sky-blue bead passes at the apex.",
        icon: "crown",
      },
      {
        label: "Balanced Interior Fit",
        note: "Blocked on a breathable rigid shell and lined inside so it sits steady through hours of ceremony.",
        icon: "ruler",
      },
    ],
    colors: [
      { name: "Sky Cerulean", hex: "#5da9e9" },
      { name: "Coastal Shell White", hex: "#f2ede4" },
    ],
    colorsNote: "Pictured in Sky Cerulean & Coastal Shell White. Custom colourways can be commissioned through the atelier.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813292/WhatsApp_Image_2026-11-02_at_10.23.05_AMfaed_hporm1.jpg",
        label: "The Register",
        alt: "Sky-blue hand-beaded dome crown with a cylindrical beaded finial and white crushed sea-shell mosaic forming a central star and twin crescents",
      },
    ],
  },
  {
    id: "scarlet-manilla-crown",
    slug: "scarlet-manilla-crown",
    name: "Scarlet Manilla & Cowrie Crown",
    lineage: "Scarlet seed beads — bronze manilla crest, cowrie rim",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813291/WhatsApp_Image_2026-11-02_at_10.23.05_AMadwdwd_scti2f.jpg",
    badge: "House Signature",
    alt: "Scarlet red seed-beaded crown with a cowrie-shell base border and a white fur front medallion holding a cast bronze Niger Delta manilla",
    short:
      "Dense scarlet beadwork anchored by a cowrie-framed fur medallion bearing an ancestral bronze manilla.",
    opening: "Before paper currency, wealth and covenant wore bronze.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — the manilla crest",
        body: "Set front and centre is the cast bronze manilla — the historic currency and symbol of royal house prosperity across Rivers State and the Niger Delta.",
      },
      world: {
        title: "In the world — museum-grade regalia",
        body: "Scarlet glass beads, natural ivory cowries, white fur, and patinated bronze compose a striking study in texture and sovereign history.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With Woko, George wrapper, and heavy coral neckpieces at installations, ancestral homages, and grand traditional weddings.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With charcoal or midnight dinner jackets at heritage honours, patron galas, and milestone receptions.",
      },
    },
    details: [
      {
        label: "Ancestral Bronze Manilla",
        note: "An authentic horseshoe-form bronze manilla mounted inside a cowrie-bordered white fur escutcheon.",
        icon: "crown",
      },
      {
        label: "Scarlet Seed Bead Dome",
        note: "Tightly knotted vermilion beads laid in concentric curves that catch warm light across the crown.",
        icon: "gem",
      },
      {
        label: "Twin Cowrie Border",
        note: "Double rows of natural white cowrie shells stitched upright and flat along the lower band.",
        icon: "shell",
      },
      {
        label: "Sculpted Finial Knob",
        note: "Hand-wrapped scarlet bead finial rising cleanly from the centre of the dome.",
        icon: "sparkles",
      },
    ],
    colors: [
      { name: "Scarlet Vermilion", hex: "#d62828" },
      { name: "Cowrie Ivory", hex: "#f5efe6" },
      { name: "Aged Bronze", hex: "#6e5a4f" },
    ],
    colorsNote: "Pictured in Scarlet Vermilion with Cowrie Ivory & Aged Bronze manilla crest.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813291/WhatsApp_Image_2026-11-02_at_10.23.05_AMadwdwd_scti2f.jpg",
        label: "The Register",
        alt: "Scarlet red seed-beaded crown with a cowrie-shell base border and a white fur front medallion holding a cast bronze Niger Delta manilla",
      },
    ],
  },
  {
    id: "estuary-mosaic-crown",
    slug: "estuary-mosaic-crown",
    name: "Estuary Mosaic Shell Crown",
    lineage: "Natural coastal shells — cowrie collar, shell orb finial",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813291/WhatsApp_Image_2026-11-02_at_10.23.04_AMcsaw_g0gfxh.jpg",
    badge: "1 of 1",
    alt: "Cylindrical crown completely covered in natural ribbed cockle, clam, and coastal shells with a cowrie base rim and shell-and-cowrie orb finial",
    short:
      "Every millimetre clad in natural Niger Delta sea shells, ringed with cowries and topped by a cowrie orb.",
    opening: "Born where the salt river meets the open Atlantic.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — the shoreline archive",
        body: "Cockle, clam, and ribbed coastal shells gathered along the tides are fitted piece by piece like ancient stonework — a direct tribute to water-kingdom lineage.",
      },
      world: {
        title: "In the world — wearable sculpture",
        body: "Natural sand, slate grey, terracotta, and ivory mineral tones form a tactile, architectural silhouette unlike any felt or velvet hat.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With woven George wrapper, linen Etibo, and ivory or coral beads for river rites, festivals, and homecoming ceremonies.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With ecru, sand, or stone tailoring for art biennials, architectural openings, and collector evenings.",
      },
    },
    details: [
      {
        label: "Hand-Fitted Shell Mosaic",
        note: "Hundreds of natural coastal shells sorted by ridge, curve, and mineral shade and locked edge-to-edge.",
        icon: "shell",
      },
      {
        label: "Cowrie Collar Base",
        note: "A continuous perimeter of matched cowries anchors the lower rim with rhythmic symmetry.",
        icon: "waves",
      },
      {
        label: "Cowrie & Shell Orb",
        note: "A spherical crown finial banded with cowrie rows and finished with coastal shell fragments.",
        icon: "crown",
      },
      {
        label: "Reinforced Core",
        note: "Engineered internal frame distributes the natural shell weight evenly across the brow.",
        icon: "box",
      },
    ],
    colors: [
      { name: "Estuary Sand", hex: "#d6c3a5" },
      { name: "Tidal Slate", hex: "#6b7075" },
      { name: "Cowrie Cream", hex: "#f3ede2" },
    ],
    colorsNote: "Each shell mosaic is naturally one of one — no two coastal shells share the exact same grain.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813291/WhatsApp_Image_2026-11-02_at_10.23.04_AMcsaw_g0gfxh.jpg",
        label: "The Register",
        alt: "Cylindrical crown completely covered in natural ribbed cockle, clam, and coastal shells with a cowrie base rim and shell-and-cowrie orb finial",
      },
    ],
  },
  {
    id: "ivory-mane-sovereign",
    slug: "ivory-mane-sovereign",
    name: "Ivory Mane & Cowrie Sovereign",
    lineage: "Long-pile ivory fur — peaked cowrie crest, rosette medallions",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813292/WhatsApp_Image_2026-11-02_at_10.23.05_AMedda_rebaia.jpg",
    badge: "1 of 1",
    alt: "Peaked royal crown in plush ivory long-pile fur trimmed along the peaks, base, and floral rosettes with stitched white cowrie shells",
    short:
      "Sculpted peaked fur silhouette traced in cowrie garlands, rosettes, and a four-cowrie crest.",
    opening: "Softness that commands a hush the moment you enter.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — the high-peak sovereign",
        body: "Inspired by ceremonial fur crowns worn by paramount elders and masquerade chiefs — peaked to draw the eye upward in procession.",
      },
      world: {
        title: "In the world — ceremonial couture",
        body: "Dramatic volume, organic motion in the ivory pile, and crisp cowrie geometry create an unforgettable profile in daylight or spotlight.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With ceremonial Woko, chieftaincy robes, and carved walking staffs at coronations and ancestral festivals.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With ivory or stark black formalwear at cultural award nights and landmark diaspora celebrations.",
      },
    },
    details: [
      {
        label: "Peaked Coronet Form",
        note: "Multi-point architectural crest rising to a tall central peak wrapped in twin cowrie bands.",
        icon: "crown",
      },
      {
        label: "Plush Ivory Fur",
        note: "Long-pile cream fur brushed and shaped over a rigid inner frame for weightless presence.",
        icon: "cloud",
      },
      {
        label: "Cowrie Cross & Rosettes",
        note: "Four-shell cross emblem at the front peak paired with raised hexagonal cowrie clusters.",
        icon: "shell",
      },
      {
        label: "Hand-Stitched Brim",
        note: "A seamless ring of cowrie shells stitched along the lower perimeter for crisp structure.",
        icon: "hand",
      },
    ],
    colors: [
      { name: "Ceremonial Ivory", hex: "#ece6d8" },
      { name: "Warm Parchment", hex: "#d8cdb8" },
    ],
    colorsNote: "Pictured in Ceremonial Ivory. Commissioned in black or chestnut fur on request.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813292/WhatsApp_Image_2026-11-02_at_10.23.05_AMedda_rebaia.jpg",
        label: "The Register",
        alt: "Peaked royal crown in plush ivory long-pile fur trimmed along the peaks, base, and floral rosettes with stitched white cowrie shells",
      },
    ],
  },
  {
    id: "amber-chevron-ade",
    slug: "amber-chevron-ade",
    name: "Amber Chevron & Bronze-Fur Adé",
    lineage: "Amber & espresso chevron beads — chestnut fur, shell star",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813292/WhatsApp_Image_2026-11-02_at_10.23.06_AMdrcfws_nqbrlk.jpg",
    badge: "Atelier Piece",
    alt: "Amber-gold and dark espresso geometric chevron beaded dome crown above a chestnut fur collar trimmed with white shells and a shell mosaic star",
    short:
      "Concentric amber chevron beadwork crowned above chestnut fur, ivory shell tusks, and a shell mosaic star.",
    opening: "Earth, amber, and tide woven into one unbroken geometry.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — chevron of continuity",
        body: "The undulating chevron pattern echoes river currents and royal loom cloth, grounded by a warm chestnut fur collar and tusk-shaped coastal shells.",
      },
      world: {
        title: "In the world — earth-toned mastery",
        body: "Warm amber-gold glass beads shimmer against espresso undertones, delivering rich autumn-gold depth for modern wardrobes.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With earth-toned Etibo, copper-thread George, and antique coral at traditional titles and family feasts.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With espresso, camel, or dark-olive tailoring at private dinners and diplomatic receptions.",
      },
    },
    details: [
      {
        label: "Chevron Bead Geometry",
        note: "Alternating passes of amber-gold and espresso beads laid in interlocking diamond and wave motifs.",
        icon: "gem",
      },
      {
        label: "Chestnut Fur Collar",
        note: "Sleek copper-brown fur band adding warmth, depth, and tactile contrast below the beaded dome.",
        icon: "layers",
      },
      {
        label: "Star Shell Medallion",
        note: "Hand-laid orange, peach, and white coastal shell star flanked by elongated ivory shell points.",
        icon: "shell",
      },
      {
        label: "Beaded Apex Finial",
        note: "Coiled amber-and-espresso bead finial completing the concentric geometry at the crown top.",
        icon: "crown",
      },
    ],
    colors: [
      { name: "Burnished Amber", hex: "#b87324" },
      { name: "Chestnut Fur", hex: "#7c3f1c" },
      { name: "Espresso Bead", hex: "#2b1d14" },
    ],
    colorsNote: "Pictured in Burnished Amber & Chestnut Fur. Custom earth palettes available on request.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813292/WhatsApp_Image_2026-11-02_at_10.23.06_AMdrcfws_nqbrlk.jpg",
        label: "The Register",
        alt: "Amber-gold and dark espresso geometric chevron beaded dome crown above a chestnut fur collar trimmed with white shells and a shell mosaic star",
      },
    ],
  },
  {
    id: "obsidian-shell-ade",
    slug: "obsidian-shell-ade",
    name: "Obsidian Shell-Crested Adé & Staff",
    lineage: "Black seed beads — ochre shell crest, matching staff",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813294/WhatsApp_Image_2026-11-02_at_10.23.06_AMwedwq_csifau.jpg",
    badge: "1 of 1",
    alt: "Jet-black hand-beaded dome crown with ochre coastal shell crown and crescent inlays alongside a matching black-beaded ceremonial staff with shell head",
    short:
      "Midnight-black beaded crown inlaid with an ochre sea-shell crest and paired with its matching beaded staff.",
    opening: "Night holds the sharpest contrast of all.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — crown and staff together",
        body: "When a ruler enters with both the Adé and its matching staff, authority is spoken before a single word is uttered.",
      },
      world: {
        title: "In the world — obsidian luxury",
        body: "Jet-black glass beads absorb ambient light so the warm sand and apricot sea-shell crown motif glows like carved ivory against night.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With black or charcoal Woko and gold chains at chieftaincy installations, sovereign entrances, and cultural galas.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With black-tie dinnerwear or velvet evening jackets when the occasion calls for unmistakable gravitas.",
      },
    },
    details: [
      {
        label: "Obsidian Seed Beadwork",
        note: "Glossy black glass beads hand-knotted in sweeping concentric arcs over the entire crown dome.",
        icon: "gem",
      },
      {
        label: "Sculpted Shell Crest",
        note: "Warm sand and coral-tinted coastal shells arranged into a central crown emblem and twin crescent flanks.",
        icon: "shell",
      },
      {
        label: "Matching Beaded Staff",
        note: "Accompanied by a full-length ceremonial staff wrapped in matching black beads with a shell-clad head.",
        icon: "wand",
      },
      {
        label: "Cushioned Crown Liner",
        note: "Tailored interior sweatband and padded crown lining built for poise and comfort.",
        icon: "feather",
      },
    ],
    colors: [
      { name: "Obsidian Black", hex: "#0b0c10" },
      { name: "Warm Coastal Sand", hex: "#d7b48a" },
    ],
    colorsNote: "Delivered as a paired ensemble: Obsidian Adé + matching beaded ceremonial staff.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813294/WhatsApp_Image_2026-11-02_at_10.23.06_AMwedwq_csifau.jpg",
        label: "The Register",
        alt: "Jet-black hand-beaded dome crown with ochre coastal shell crown and crescent inlays alongside a matching black-beaded ceremonial staff with shell head",
      },
    ],
  },
  {
    id: "imperial-aureate-crown",
    slug: "imperial-aureate-crown",
    name: "Imperial Aureate State Crown",
    lineage: "Antique gold & emerald beads — paillettes, teardrop crystals",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813298/WhatsApp_Image_2026-11-02_at_10.24.44_AMf_xhsxzg.jpg",
    badge: "House Signature",
    alt: "Arched peaked state crown densely embellished in antique gold and emerald iridescent beads, gold paillettes, and faceted teardrop crystal cabochons",
    short:
      "Arched sovereign coronet encrusted in antique gold beadwork, emerald accents, sequins, and teardrop crystals.",
    opening: "Forged to catch every chandelier and camera flash in the hall.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — the coronation coronet",
        body: "Blending Niger Delta high-craft bead embroidery with classical sovereign arches — crafted for kings, royal hosts, and landmark jubilees.",
      },
      world: {
        title: "In the world — pure gilded architecture",
        body: "Faceted pear-cut crystals sit inside concentric gold-bead halos beneath towering peaks and curved imperial ribs.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With gold-embroidered agbada, royal silk, and ivory tusks at coronations, royal weddings, and jubilees.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With bespoke tuxedos at black-tie honours, state banquets, and celebratory milestone galas.",
      },
    },
    details: [
      {
        label: "Teardrop Crystal Band",
        note: "Large faceted pear-cut crystals framed by hand-stitched spirals of antique gold bugle and seed beads.",
        icon: "gem",
      },
      {
        label: "Gold & Emerald Beadwork",
        note: "Iridescent olive-emerald and antique gold beads layered across peaked points and arched crown ribs.",
        icon: "sparkles",
      },
      {
        label: "Luminous Paillette Trim",
        note: "Overlapping metallic gold sequins tracing the crown arches so every turn scatters warm light.",
        icon: "star",
      },
      {
        label: "Arched Royal Frame",
        note: "Sculpted coronet foundation that rises symmetrically into four arched quarters beneath a jewelled apex.",
        icon: "crown",
      },
    ],
    colors: [
      { name: "Antique Gold", hex: "#c89d3c" },
      { name: "Imperial Emerald", hex: "#1b4d3e" },
      { name: "Clear Crystal", hex: "#e8edf2" },
    ],
    colorsNote: "Pictured in Antique Gold & Imperial Emerald. Bespoke gem accents available on commission.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813298/WhatsApp_Image_2026-11-02_at_10.24.44_AMf_xhsxzg.jpg",
        label: "The Register",
        alt: "Arched peaked state crown densely embellished in antique gold and emerald iridescent beads, gold paillettes, and faceted teardrop crystal cabochons",
      },
    ],
  },
  {
    id: "celestial-starburst-cap",
    slug: "celestial-starburst-cap",
    name: "Celestial Starburst Velvet Cap",
    lineage: "Black plush velvet — gold star & silver starburst beadwork",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813296/WhatsApp_Image_2026-11-02_at_10.24.42_AM_dqngne.jpg",
    badge: "New",
    alt: "Structured black velvet cylindrical cap with braided gold beaded borders, large gold eight-point star motifs, amber crystal drops, and silver starbursts",
    short:
      "Deep black velvet cap embroidered with gold eight-point stars, silver starbursts, and amber crystals.",
    opening: "A night sky stitched in gold and silver onto midnight velvet.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — the modern chief's cap",
        body: "Inspired by the classic cylindrical cap worn over Etibo and Senator attire — elevated with celestial star geometry and braided gold-bead rims.",
      },
      world: {
        title: "In the world — contemporary evening cap",
        body: "Clean cylindrical architecture in plush black velvet with hand-beaded gold and silver constellation motifs suited to any red carpet.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With tailored Senator suits, Etibo, and gold-buttoned cuffs for engagements, thanksgiving, and evening receptions.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With black wool or velvet dinner jackets for galas, creative summits, and diaspora formal nights.",
      },
    },
    details: [
      {
        label: "Eight-Point Gold Stars",
        note: "Large raised golden stars stitched in fine glass bugle beads and punctuated with faceted amber crystals.",
        icon: "star",
      },
      {
        label: "Silver Starbursts",
        note: "Crisp metallic silver starbursts alternating around the wall and radiating across the crown top.",
        icon: "sparkles",
      },
      {
        label: "Braided Gold Borders",
        note: "Hand-plaited gold bead cords tracing both the upper crown edge and lower brim.",
        icon: "layers",
      },
      {
        label: "Plush Velvet Body",
        note: "Deep-pile midnight black velvet blocked over a lightweight structured core for sharp cylinder lines.",
        icon: "box",
      },
    ],
    colors: [
      { name: "Midnight Velvet", hex: "#0b0c10" },
      { name: "Celestial Gold", hex: "#d4b16a" },
      { name: "Starlight Silver", hex: "#cfd5dd" },
    ],
    colorsNote: "Pictured in Midnight Velvet with Celestial Gold & Starlight Silver embroidery.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813296/WhatsApp_Image_2026-11-02_at_10.24.42_AM_dqngne.jpg",
        label: "The Register",
        alt: "Structured black velvet cylindrical cap with braided gold beaded borders, large gold eight-point star motifs, amber crystal drops, and silver starbursts",
      },
    ],
  },
  {
    id: "noir-scrollwork-cap",
    slug: "noir-scrollwork-cap",
    name: "Noir Scrollwork Velvet Cap",
    lineage: "Jet-black velvet — tonal black bugle-bead embroidery",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813291/erfghbjn_b5rbkd.jpg",
    badge: "New",
    alt: "Jet-black plush velvet cylindrical cap with raised tone-on-tone black bugle-bead scrollwork embroidery and braided black beaded borders",
    short:
      "Monochrome black velvet cap sculpted in tonal black bugle-bead scrollwork. Quiet power in pure obsidian.",
    opening: "Nothing speaks louder than restraint done at the highest level.",
    worlds: {
      kicker: "One crown, two calendars.",
      delta: {
        title: "In the Delta — understated seniority",
        body: "For elders and modern patrons who prefer depth of texture over bright colour — black beadwork catching light subtly over black velvet.",
      },
      world: {
        title: "In the world — tonal couture",
        body: "A monochrome study in matte velvet and glossy obsidian bugle beads that pairs effortlessly with tailored suiting worldwide.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With crisp black, charcoal, or white Etibo and subtle silver or onyx studs for distinguished daytime and evening gatherings.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With monochrome suits, silk shirts, and black-tie tuxedos for boardroom dinners, premieres, and private clubs.",
      },
    },
    details: [
      {
        label: "Tonal Bugle Embroidery",
        note: "Botanical scroll and feather motifs stitched densely in glossy black bugle beads across matte velvet.",
        icon: "feather",
      },
      {
        label: "Braided Obsidian Piping",
        note: "Hand-plaited black beaded cords framing both the top crown rim and bottom edge.",
        icon: "layers",
      },
      {
        label: "Crown-Top Motifs",
        note: "Twin raised black-bead medallions stitched onto the flat velvet crown plate.",
        icon: "sparkle",
      },
      {
        label: "Tailored Comfort Lining",
        note: "Breathable satin-lined interior finished to hold crisp cylinder proportions all day.",
        icon: "ruler",
      },
    ],
    colors: [
      { name: "Obsidian Matte", hex: "#111216" },
      { name: "Jet Glass Bead", hex: "#060709" },
    ],
    colorsNote: "Pictured in Monochrome Obsidian. Custom tonal colourways available on request.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Each piece is begun when you reserve it — the atelier will confirm timing for your occasion.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813291/erfghbjn_b5rbkd.jpg",
        label: "The Register",
        alt: "Jet-black plush velvet cylindrical cap with raised tone-on-tone black bugle-bead scrollwork embroidery and braided black beaded borders",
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
