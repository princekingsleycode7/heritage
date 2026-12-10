/**
 * STUDS AND CUFFS BY IMPERIAL TREASURES — the house's accessories subsidiary.
 *
 * Traditional Niger Delta tunic chain-studs, cufflinks, and finishing pieces
 * crafted for Etibo, Woko, Senator attire, and modern black-tie tailoring.
 * Stored at runtime via src/lib/accessories-catalog.ts (Supabase when
 * configured, otherwise data/accessories.json seeded from SEED_ACCESSORIES).
 */

import type {
  GalleryShot,
  ProductColor,
  ProductDetailRow,
  ProductWear,
  ProductWorlds,
} from "./products";

export type Accessory = {
  id: string;
  slug: string;
  name: string;
  /** Short material/mood descriptor — shown under the name, like lineage. */
  line: string;
  img: string;
  badge?: string;
  alt: string;
  short: string;
  opening: string;
  worlds: ProductWorlds;
  wear: ProductWear;
  details: ProductDetailRow[];
  colors?: ProductColor[];
  colorsNote?: string;
  closing: string;
  availability: string;
  leadTime: string;
  gallery: GalleryShot[];
};

export const SUBSIDIARY = {
  eyebrow: "Our Subsidiary Brand",
  name: "Studs and Cuffs by Imperial Treasures",
  logo: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813295/WhatsApp_Image_2026-11-02_at_10.23.38_AMxax_nwpbej.jpg",
  logoAlt:
    "Studs and Cuffs by Imperial Treasures — Crafted for Presence official gold and emerald crest logo",
  /** Brief home-page teaser copy. */
  teaser: {
    lead: "Our accessories division — chain-linked traditional tunic studs, cufflinks, and complementary fashion accessories for men and women. Contemporary fashion, elegance, and individuality in every finishing touch.",
    close: "Both brands share a common heritage but serve different customer needs.",
  },
  /** Fuller copy for the shop & dedicated Studs & Cuffs page. */
  shop: {
    lead: "Studs and Cuffs by Imperial Treasures is our accessories division, focused on traditional chain-linked placket studs, cufflinks, and complementary fashion accessories for men and women. The brand combines contemporary fashion, elegance, and individuality, offering accessories that complement personal style and provide distinctive finishing touches.",
    body: "Rooted in the Niger Delta tradition of closing the Etibo, Woko, and Senator collar with linked shell and crystal studs, it draws from the wider Imperial Treasures commitment to quality, creativity, and distinction while developing its own identity, collections, and customer base.",
    close: "Both brands share a common heritage but serve different customer needs.",
  },
} as const;

export const SEED_ACCESSORIES: Accessory[] = [
  {
    id: "cockle-shell-chain-set",
    slug: "cockle-shell-chain-set",
    name: "Cockle-Shell Chain Stud & Cuff Set",
    line: "Natural ribbed coastal shells — silver curb chain",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813295/WhatsApp_Image_2026-11-02_at_10.23.38_AMwqq2_tf3ezo.jpg",
    badge: "House Signature",
    alt: "Natural white ribbed cockle-shell studs on silver posts connected by a fine silver curb chain on dark antique green leather",
    short:
      "Hand-matched natural white cockle shells mounted on silver-tone posts with a classic Etibo collar chain.",
    opening: "The ocean leaves its quietest signature at the collar.",
    worlds: {
      kicker: "One detail, two wardrobes.",
      delta: {
        title: "In the Delta — the Etibo shell clasp",
        body: "For generations, Okrika and riverine gentlemen have fastened the neck of an Etibo or Woko with natural white shells linked by a silver chain — a clean tribute to coastal ancestry.",
      },
      world: {
        title: "In the world — organic jewellery",
        body: "Sculptural ribbed sea shells paired with polished silver hardware turn cuffs and dress plackets into quiet coastal art.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With crisp white, navy, or coral-toned Etibo, Woko, and Senator kaftans for traditional weddings and coastal rites.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With French-cuff linen or poplin shirts at summer receptions, gallery evenings, and resort black-tie.",
      },
    },
    details: [
      {
        label: "Matched Cockle Shells",
        note: "Natural white ribbed coastal shells selected in graded sizes for the chest placket and wrist cuffs.",
        icon: "shell",
      },
      {
        label: "Silver Curb Chain",
        note: "Fine polished silver-tone chain linking the primary collar stud to the trailing placket stud.",
        icon: "waves",
      },
      {
        label: "Reinforced Stud Backs",
        note: "Flat-disc swivel and fixed stud posts engineered to hold firm through heavy cotton or silk.",
        icon: "box",
      },
      {
        label: "Riverine Lineage",
        note: "Crafted to echo our coastal shell crowns so headwear and cuffs speak the same language.",
        icon: "crown",
      },
    ],
    colors: [
      { name: "Coastal Shell White", hex: "#efe9de" },
      { name: "Polished Silver", hex: "#cfd4da" },
    ],
    colorsNote: "Natural coastal shells vary subtly in ribbing — each set is hand-paired in the atelier.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Prepared in our Okrika atelier — dispatched in a lined Studs & Cuffs presentation box.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813295/WhatsApp_Image_2026-11-02_at_10.23.38_AMwqq2_tf3ezo.jpg",
        label: "The Set",
        alt: "Natural white ribbed cockle-shell studs on silver posts connected by a fine silver curb chain on dark antique green leather",
      },
    ],
  },
  {
    id: "aurora-orb-stud-set",
    slug: "aurora-orb-stud-set",
    name: "Aurora Borealis Orb Stud & Cuff Set",
    line: "Iridescent violet-gold crystal spheres — gold posts & chain",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813295/WhatsApp_Image_2026-11-02_at_10.23.38_AMasasa_ongh2q.jpg",
    badge: "New",
    alt: "Iridescent aurora borealis crystal-pavé spheres with warm gold stud backs and chain link resting on crimson velvet",
    short:
      "Hand-set iridescent aurora crystal spheres with gold-tone posts and linked placket chain for evening presence.",
    opening: "Every gesture at the wrist should catch the light like a crown.",
    worlds: {
      kicker: "One detail, two wardrobes.",
      delta: {
        title: "In the Delta — the ceremonial collar chain",
        body: "Designed as a luminous modern heirloom for Agbada, Senator, and Etibo collars — bridging traditional placket jewellery with faceted crystal fire.",
      },
      world: {
        title: "In the world — faceted evening fire",
        body: "Peacock-violet, emerald, and warm amber reflections shift across every pavé orb as you move through candlelit rooms.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With deep wine, midnight, or ivory Senator attire and beaded crowns at weddings and title nights.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With French-cuff dress shirts and velvet dinner jackets for awards galas and milestone celebrations.",
      },
    },
    details: [
      {
        label: "Aurora Pavé Spheres",
        note: "Micro-faceted iridescent crystals densely hand-set around solid spherical cores for 360-degree brilliance.",
        icon: "sparkles",
      },
      {
        label: "Complete 4-Piece Suite",
        note: "Includes the hero chest orb linked by chain to its companion stud plus a matched pair of cuff studs.",
        icon: "package",
      },
      {
        label: "Brushed Gold Hardware",
        note: "Warm gold-tone stud posts and flat backing discs built for secure, comfortable all-evening wear.",
        icon: "gem",
      },
      {
        label: "For Him & Her",
        note: "Proportioned to dress menswear plackets, French cuffs, or statement evening blouses.",
        icon: "star",
      },
    ],
    colors: [
      { name: "Aurora Peacock", hex: "#4a2c6b" },
      { name: "Warm Gold", hex: "#d4b16a" },
    ],
    colorsNote: "Pictured in Aurora Peacock & Warm Gold.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Prepared in our Okrika atelier — dispatched in a lined Studs & Cuffs presentation box.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813295/WhatsApp_Image_2026-11-02_at_10.23.38_AMasasa_ongh2q.jpg",
        label: "The Set",
        alt: "Iridescent aurora borealis crystal-pavé spheres with warm gold stud backs and chain link resting on crimson velvet",
      },
    ],
  },
  {
    id: "ruby-aurora-chain-stud",
    slug: "ruby-aurora-chain-stud",
    name: "Ruby-Crested Aurora Chain Stud",
    line: "Violet-blue crystal orb — prong-set ruby stones, silver chain",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813295/WhatsApp_Image_2026-11-02_at_10.23.38_AM4r4_yypjpo.jpg",
    badge: "1 of 1",
    alt: "Large iridescent violet-blue crystal orb studded with prong-set ruby red cabochons and linked by a silver chain to a companion crystal sphere on crimson velvet",
    short:
      "Statement aurora crystal orb crowned with prong-set crimson rubies and a trailing crystal chain.",
    opening: "Sovereignty lives in the smallest metal and stone you wear.",
    worlds: {
      kicker: "One detail, two wardrobes.",
      delta: {
        title: "In the Delta — a jewel at the throat",
        body: "Echoing the jewelled crowns of our Imperial Register, this oversized collar orb pairs royal crimson cabochons with deep iridescent crystal.",
      },
      world: {
        title: "In the world — couture collar ornament",
        body: "An architectural jewel closure designed to anchor embroidered tunics, mandarin collars, and evening lapels.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With our Crimson Regalia Adé or Scarlet Manilla Crown over silk or wool Senator garments.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "As a bold collar-chain brooch or mandarin-collar clasp with dark evening tailoring.",
      },
    },
    details: [
      {
        label: "Prong-Set Ruby Cabochons",
        note: "Deep crimson stones individually claw-set across the crystal sphere for unmistakable royal fire.",
        icon: "gem",
      },
      {
        label: "Iridescent Pavé Core",
        note: "Hundreds of midnight-violet and cobalt crystals catching ambient light around the globe.",
        icon: "sparkles",
      },
      {
        label: "Silver Link & Drop",
        note: "Secured by a fine silver-tone ball chain leading to a faceted companion crystal sphere.",
        icon: "wand",
      },
      {
        label: "Balanced Weight",
        note: "Hollow-engineered core keeps the hero orb dramatic in silhouette without pulling at fine fabric.",
        icon: "feather",
      },
    ],
    colors: [
      { name: "Royal Ruby", hex: "#b01e28" },
      { name: "Cobalt Aurora", hex: "#2d3268" },
    ],
    colorsNote: "Pictured in Royal Ruby & Cobalt Aurora.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Prepared in our Okrika atelier — dispatched in a lined Studs & Cuffs presentation box.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813295/WhatsApp_Image_2026-11-02_at_10.23.38_AM4r4_yypjpo.jpg",
        label: "The Set",
        alt: "Large iridescent violet-blue crystal orb studded with prong-set ruby red cabochons and linked by a silver chain to a companion crystal sphere on crimson velvet",
      },
    ],
  },
  {
    id: "ruby-aurora-placket-set",
    slug: "ruby-aurora-placket-set",
    name: "Ruby & Aurora Royal Placket Set",
    line: "Ruby-accented hero orb — gold chain, matched cuff studs",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813294/WhatsApp_Image_2026-11-02_at_10.23.37_AM233_htg4yb.jpg",
    badge: "Signature",
    alt: "Ruby-studded iridescent crystal orb tethered by a gold chain to a smaller orb alongside matching gold-post crystal cuff studs on crimson velvet",
    short:
      "Gold-chained ruby-and-aurora hero stud paired with matched iridescent crystal cuff studs.",
    opening: "Dressed from throat to cuff in one unbroken lineage.",
    worlds: {
      kicker: "One detail, two wardrobes.",
      delta: {
        title: "In the Delta — the complete chief's closure",
        body: "Harmonises the chest placket chain and wrist studs so every movement during greetings, blessings, and dance carries cohesive polish.",
      },
      world: {
        title: "In the world — warm gold & jewel tone",
        body: "Golden chains and posts frame peacock-iridescent crystal spheres with ruby accents for celebratory evening wear.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With crimson, gold, or black Etibo and George regalia at chieftaincy installations and weddings.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With double-cuff evening shirts and dark tuxedos when standard metal links feel too quiet.",
      },
    },
    details: [
      {
        label: "Ruby-Set Hero Orb",
        note: "Oversized central chest stud embellished with red jewel cabochons over aurora crystal pavé.",
        icon: "crown",
      },
      {
        label: "Gold Curb Tether",
        note: "Long gold-tone chain linking the collar jewel cleanly across the upper chest placket.",
        icon: "sparkles",
      },
      {
        label: "Matched Cuff Studs",
        note: "Two companion aurora crystal cuff studs on sturdy gold-tone posts for crisp sleeve fastening.",
        icon: "gem",
      },
      {
        label: "Presentation Ready",
        note: "Delivered seated in black velvet for effortless gifting and safe travel between events.",
        icon: "package",
      },
    ],
    colors: [
      { name: "Crimson Ruby", hex: "#b01e28" },
      { name: "Burnished Gold", hex: "#d4b16a" },
    ],
    colorsNote: "Pictured in Crimson Ruby & Burnished Gold.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Prepared in our Okrika atelier — dispatched in a lined Studs & Cuffs presentation box.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813294/WhatsApp_Image_2026-11-02_at_10.23.37_AM233_htg4yb.jpg",
        label: "The Set",
        alt: "Ruby-studded iridescent crystal orb tethered by a gold chain to a smaller orb alongside matching gold-post crystal cuff studs on crimson velvet",
      },
    ],
  },
  {
    id: "obsidian-chain-stud-set",
    slug: "obsidian-chain-stud-set",
    name: "Obsidian Faceted Chain Stud Set",
    line: "Jet-black crystal sphere & cube — antique gold chain",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813294/WhatsApp_Image_2026-11-02_at_10.23.37_AM232gtg_va858e.jpg",
    badge: "New",
    alt: "Jet-black faceted crystal sphere linked by a gold curb chain to a black crystal cube stud on crimson velvet",
    short:
      "Jet-black faceted crystal sphere tethered by a gold chain to a geometric obsidian crystal cube.",
    opening: "Dark crystal cut to catch light without a single wasted gleam.",
    worlds: {
      kicker: "One detail, two wardrobes.",
      delta: {
        title: "In the Delta — obsidian restraint",
        body: "Crafted to pair directly with our Noir Scrollwork Cap and Obsidian Adé — pairing monochrome jet sparkle with warm Niger Delta gold.",
      },
      world: {
        title: "In the world — black-tie geometry",
        body: "Sphere meets cube across a heavy gold link chain, bringing architectural contrast to crisp white or midnight evening shirts.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With jet-black, charcoal, or crisp ivory Senator and Etibo tunics for executive and formal occasions.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With white wing-collar tuxedo shirts, black silk lapels, and bespoke eveningwear worldwide.",
      },
    },
    details: [
      {
        label: "Jet Faceted Orb",
        note: "Densely set black hematite-cut crystals that gleam like polished obsidian under warm lighting.",
        icon: "gem",
      },
      {
        label: "Geometric Cube Companion",
        note: "A faceted square crystal-encrusted cube anchor creating sharp contrast against the round hero orb.",
        icon: "box",
      },
      {
        label: "Heavy Gold Link Chain",
        note: "Substantial gold-tone cable chain giving crisp drape and unmistakable presence at the collar.",
        icon: "layers",
      },
      {
        label: "Tonal Mastery",
        note: "Designed as the natural partner to Imperial Treasures' monochrome black velvet caps.",
        icon: "crown",
      },
    ],
    colors: [
      { name: "Jet Obsidian", hex: "#0b0c10" },
      { name: "Imperial Gold", hex: "#d4b16a" },
    ],
    colorsNote: "Pictured in Jet Obsidian & Imperial Gold.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Prepared in our Okrika atelier — dispatched in a lined Studs & Cuffs presentation box.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813294/WhatsApp_Image_2026-11-02_at_10.23.37_AM232gtg_va858e.jpg",
        label: "The Set",
        alt: "Jet-black faceted crystal sphere linked by a gold curb chain to a black crystal cube stud on crimson velvet",
      },
    ],
  },
  {
    id: "imperial-citrine-cross-set",
    slug: "imperial-citrine-cross-set",
    name: "Imperial Citrine-Cross Stud & Cuff Set",
    line: "Olive-gold crystal spheres — teardrop citrine cross, gold chain",
    img: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813293/WhatsApp_Image_2026-11-02_at_10.23.37_AM232_rmblq1.jpg",
    badge: "House Signature",
    alt: "Olive-gold crystal-pavé spheres crowned with a four-stone teardrop yellow citrine cross, gold chains, and matching gold-post cuff studs on black velvet",
    short:
      "Olive-gold pavé orbs crowned with four teardrop citrine stones in a royal cross — complete collar and cuff suite.",
    opening: "The emblem of the house crown, translated to the wrist and collar.",
    worlds: {
      kicker: "One detail, two wardrobes.",
      delta: {
        title: "In the Delta — the royal cross emblem",
        body: "Inspired by the amber-cross finial of The Sovereign Adé — four golden citrine teardrops radiate from the centre of each main orb.",
      },
      world: {
        title: "In the world — gilded state jewellery",
        body: "Warm olive-gold iridescence and honeyed citrine stones bring imperial warmth to ivory, emerald, and black tailoring.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With gold-trimmed Agbada, emerald or black Etibo, and our Imperial Aureate Crown at coronations and milestone feasts.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With classic black-tie or cream dinner jackets for state banquets, honoree dinners, and formal galas.",
      },
    },
    details: [
      {
        label: "Teardrop Citrine Cross",
        note: "Four pear-cut golden citrine crystals set in a symmetrical cross over the olive-gold pavé globe.",
        icon: "star",
      },
      {
        label: "Olive-Gold Crystal Pavé",
        note: "Rich bronze, moss-gold, and champagne crystals layered for deep antique luminescence.",
        icon: "sparkles",
      },
      {
        label: "Multi-Chain Placket Suite",
        note: "Complete ensemble of linked collar orbs and matched gold-post cuff studs for unified dressing.",
        icon: "crown",
      },
      {
        label: "Heirloom Craft",
        note: "Finished to sit securely in its presentation box and travel across generations.",
        icon: "package",
      },
    ],
    colors: [
      { name: "Citrine Amber", hex: "#d9a426" },
      { name: "Olive Bronze", hex: "#5c5b2b" },
      { name: "Imperial Gold", hex: "#d4b16a" },
    ],
    colorsNote: "Pictured in Citrine Amber & Olive Bronze on gold hardware.",
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Prepared in our Okrika atelier — dispatched in a lined Studs & Cuffs presentation box.",
    gallery: [
      {
        src: "https://res.cloudinary.com/dsgk1zlj1/image/upload/v1793813293/WhatsApp_Image_2026-11-02_at_10.23.37_AM232_rmblq1.jpg",
        label: "The Set",
        alt: "Olive-gold crystal-pavé spheres crowned with a four-stone teardrop yellow citrine cross, gold chains, and matching gold-post cuff studs on black velvet",
      },
    ],
  },
  {
    id: "sc-sovereign-cufflinks",
    slug: "sc-sovereign-cufflinks",
    name: "The Sovereign Cufflinks",
    line: "Gold-tone, crown emblem — hand-polished",
    img: "/products/accessories/sc-cufflinks.png",
    badge: "Signature",
    alt: "Pair of round gold-tone cufflinks with an embossed crown emblem on black velvet",
    short:
      "Hand-polished gold-tone cufflinks crowned with the house emblem. Presence in every cuff.",
    opening: "A discreet seal of the house at the edge of every sleeve.",
    worlds: {
      kicker: "One detail, two wardrobes.",
      delta: {
        title: "In the Delta — the house crest",
        body: "Carries the embossed Imperial Treasures crown into everyday leadership and ceremonial gatherings alike.",
      },
      world: {
        title: "In the world — boardroom precision",
        body: "Clean circular geometry in brushed and mirror-polished gold tone, suited to Savile Row and Lagos tailoring.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With tailored Senator cuffs and kaftans when understated metalwork is preferred.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With crisp French-cuff shirts in boardrooms, diplomatic briefings, and formal evenings.",
      },
    },
    details: [
      { label: "Embossed Crown Crest", note: "Deep-relief house crown motif struck cleanly into the face.", icon: "crown" },
      { label: "Mirror-Bevel Edge", note: "Hand-buffed outer rim that frames the satin-brushed centre.", icon: "sparkles" },
      { label: "Swivel Whale-Back", note: "Weighted toggle mechanism built for effortless one-hand fastening.", icon: "box" },
      { label: "Gift-Ready Case", note: "Arrives in a velvet-lined Studs & Cuffs keepsake box.", icon: "package" },
    ],
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Prepared in our Okrika atelier — dispatched in a lined Studs & Cuffs presentation box.",
    gallery: [
      {
        src: "/products/accessories/sc-cufflinks.png",
        label: "The Pair",
        alt: "Pair of round gold-tone cufflinks with an embossed crown emblem on black velvet",
      },
    ],
  },
  {
    id: "sc-delta-studs",
    slug: "sc-delta-studs",
    name: "Delta Cowrie Studs",
    line: "Gold studs, cowrie shell accent — for her",
    img: "/products/accessories/sc-studs.png",
    badge: "New",
    alt: "Pair of small gold stud earrings with a cowrie shell accent on black velvet",
    short:
      "Gold studs with a cowrie accent — a quiet piece of the Delta, worn close.",
    opening: "Heritage worn close to the ear, delicate enough for every day.",
    worlds: {
      kicker: "One detail, two wardrobes.",
      delta: {
        title: "In the Delta — the cowrie blessing",
        body: "Cowries have long symbolised grace, abundance, and coastal heritage across Rivers State.",
      },
      world: {
        title: "In the world — modern coastal gold",
        body: "Sculpted miniature cowrie forms cast in warm gold tone for effortless daily or evening elegance.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With George wrappers, lace, and coral necklaces at traditional marriages and family celebrations.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With tailored blazers, silk dresses, and eveningwear as a refined cultural signature.",
      },
    },
    details: [
      { label: "Sculpted Cowrie Form", note: "Fine coastal shell detailing framed in warm gold metal.", icon: "shell" },
      { label: "Feather-Light Comfort", note: "Balanced for effortless wear from morning ceremony to late reception.", icon: "feather" },
      { label: "Secure Butterfly Clasp", note: "Precision post and comfort-fit clasp for reliable hold.", icon: "gem" },
      { label: "For Women & Gifting", note: "Presented in our signature Studs & Cuffs box.", icon: "package" },
    ],
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Prepared in our Okrika atelier — dispatched in a lined Studs & Cuffs presentation box.",
    gallery: [
      {
        src: "/products/accessories/sc-studs.png",
        label: "The Pair",
        alt: "Pair of small gold stud earrings with a cowrie shell accent on black velvet",
      },
    ],
  },
  {
    id: "sc-executive-tie-bar",
    slug: "sc-executive-tie-bar",
    name: "The Executive Tie Bar",
    line: "Gold-tone, engraved crown motif",
    img: "/products/accessories/sc-tiebar.png",
    alt: "Slim gold-tone tie bar with an engraved crown motif clasped on a black silk tie",
    short:
      "A gold tie bar engraved with the crown — the finishing touch for boardroom and gala.",
    opening: "Sharp lines hold the room before you speak.",
    worlds: {
      kicker: "One detail, two wardrobes.",
      delta: {
        title: "In the Delta — the modern statesman",
        body: "Designed for diaspora founders, executives, and dignitaries who carry Okrika craftsmanship into global rooms.",
      },
      world: {
        title: "In the world — tailored discipline",
        body: "Slim bevelled gold bar engraved cleanly with the Imperial Treasures crown.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "With contemporary tailored native-collar shirts or modern ceremonial coats.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "With silk ties and structured suiting for board meetings, keynotes, and black-tie dinners.",
      },
    },
    details: [
      { label: "Engraved Crown Motif", note: "Crisp house crown engraving balanced along a slim gold bar.", icon: "crown" },
      { label: "Tension Slide Clasp", note: "Smooth interior grip holds silk ties neatly without snagging.", icon: "ruler" },
      { label: "Hand-Polished Finish", note: "Warm satin-and-mirror finish resistant to dulling.", icon: "sparkles" },
      { label: "Matched Pairing", note: "Coordinates effortlessly with The Sovereign Cufflinks.", icon: "briefcase" },
    ],
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Prepared in our Okrika atelier — dispatched in a lined Studs & Cuffs presentation box.",
    gallery: [
      {
        src: "/products/accessories/sc-tiebar.png",
        label: "The Piece",
        alt: "Slim gold-tone tie bar with an engraved crown motif clasped on a black silk tie",
      },
    ],
  },
  {
    id: "sc-royal-set",
    slug: "sc-royal-set",
    name: "The Royal Presentation Set",
    line: "Cufflinks + studs in a black-and-gold box",
    img: "/products/accessories/sc-giftset.png",
    badge: "Gift ready",
    alt: "Open black lacquer presentation box with gold velvet lining holding gold cufflinks and stud earrings",
    short:
      "Cufflinks and studs seated in a lacquered presentation box. For the ones you honour.",
    opening: "Two signatures in one case — made to be given with pride.",
    worlds: {
      kicker: "One detail, two wardrobes.",
      delta: {
        title: "In the Delta — the honour gift",
        body: "Created for groomsmen, chieftaincy honorees, fathers, and couples celebrating milestone unions.",
      },
      world: {
        title: "In the world — heirloom presentation",
        body: "Black lacquer exterior opening to plush gold velvet — ready to present without extra wrapping.",
      },
    },
    wear: {
      heritage: {
        title: "Wear it heritage",
        body: "Together as a couple's wedding suite pairing traditional dress and ceremonial attire.",
      },
      corporate: {
        title: "Wear it corporate",
        body: "As an executive gift or matched black-tie ensemble for galas and anniversaries.",
      },
    },
    details: [
      { label: "Lacquered Keepsake Box", note: "High-gloss black presentation chest lined in gold-toned velvet.", icon: "package" },
      { label: "Cufflinks & Studs Suite", note: "Curated pairing of house cufflinks and matching studs.", icon: "gem" },
      { label: "Certificate of Origin", note: "Includes the Imperial Treasures house card and care notes.", icon: "crown" },
      { label: "Worldwide Dispatch", note: "Cushioned and insured door-to-door from Rivers State.", icon: "globe" },
    ],
    closing: "Crafted for Presence. Worn Worldwide.",
    availability: "Made to Order",
    leadTime: "Prepared in our Okrika atelier — dispatched in a lined Studs & Cuffs presentation box.",
    gallery: [
      {
        src: "/products/accessories/sc-giftset.png",
        label: "The Boxed Suite",
        alt: "Open black lacquer presentation box with gold velvet lining holding gold cufflinks and stud earrings",
      },
    ],
  },
];

export const ACCESSORIES: Accessory[] = SEED_ACCESSORIES;
