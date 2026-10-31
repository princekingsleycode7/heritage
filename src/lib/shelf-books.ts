/**
 * THE CLIENT ARCHIVE — the 3D book shelf below the Drop row.
 *
 * Every hardcover wears one piece of Imperial Treasures photography as its
 * cover: hero, community, lookbook, the full crown register, the gallery
 * restages and the Studs & Cuffs subsidiary — each picture used exactly once,
 * in front-to-back shelf order (index 0 is the front book, bottom right).
 * The last three volumes are the "extras", bound from the two provided
 * cover sheets (public/shelf/sheet-a.webp, sheet-b.webp — 2336×1744,
 * 6×3 cells of 2:3 covers separated by black gutters).
 */

export type SheetCell = {
  x: number;
  y: number;
  w: number;
  h: number;
  spine: string;
  title: string;
};

/** 6×3 cell boxes (px) for both provided sheets, trimmed against the gutters. */
export const SHEET_CELLS: Record<"a" | "b", SheetCell[]> = {
  a: [
    { x: 6, y: 0, w: 386, h: 575, spine: "#2c4f63", title: "The Last Harbor" },
    { x: 401, y: 0, w: 376, h: 575, spine: "#195433", title: "Bright Rivers" },
    { x: 787, y: 0, w: 377, h: 575, spine: "#c62420", title: "The Quiet Room" },
    { x: 1175, y: 0, w: 379, h: 575, spine: "#f4f3ef", title: "Still Life" },
    { x: 1564, y: 0, w: 377, h: 575, spine: "#2d86cf", title: "The Salt Between Us" },
    { x: 1949, y: 0, w: 383, h: 575, spine: "#f7d547", title: "The Brighter Side" },
    { x: 6, y: 583, w: 386, h: 573, spine: "#494e68", title: "City of Ash" },
    { x: 401, y: 583, w: 376, h: 573, spine: "#f2ecde", title: "The Weight of Tomorrow" },
    { x: 787, y: 583, w: 377, h: 573, spine: "#7893a3", title: "Vanishing Light" },
    { x: 1175, y: 583, w: 379, h: 573, spine: "#0c0b0b", title: "The Glass Garden" },
    { x: 1564, y: 583, w: 377, h: 573, spine: "#ddd0c1", title: "Fragments of Us" },
    { x: 1949, y: 583, w: 383, h: 573, spine: "#013eb0", title: "Blue Hours" },
    { x: 6, y: 1164, w: 386, h: 578, spine: "#f2f1ed", title: "The Silent Bell" },
    { x: 401, y: 1164, w: 376, h: 578, spine: "#0a291c", title: "All That Remains" },
    { x: 787, y: 1164, w: 377, h: 578, spine: "#c61111", title: "The Red Departure" },
    { x: 1175, y: 1164, w: 379, h: 578, spine: "#7f7263", title: "A Brighter Tomorrow" },
    { x: 1564, y: 1164, w: 377, h: 578, spine: "#ae4716", title: "North of Nowhere" },
    { x: 1949, y: 1164, w: 383, h: 578, spine: "#021f42", title: "Paper Moons" },
  ],
  b: [
    { x: 3, y: 2, w: 383, h: 574, spine: "#d1cd8c", title: "The Orchard Year" },
    { x: 394, y: 2, w: 381, h: 574, spine: "#000621", title: "Signal" },
    { x: 784, y: 2, w: 381, h: 574, spine: "#b8acd3", title: "Small Hours" },
    { x: 1172, y: 2, w: 381, h: 574, spine: "#e6bd7e", title: "The Cartographer's Daughter" },
    { x: 1562, y: 2, w: 381, h: 574, spine: "#076368", title: "Wild Salt" },
    { x: 1952, y: 2, w: 382, h: 574, spine: "#ad8357", title: "Low Tide" },
    { x: 3, y: 586, w: 383, h: 572, spine: "#cfa94d", title: "The Long Field" },
    { x: 394, y: 586, w: 381, h: 572, spine: "#497f9d", title: "Houses of Glass" },
    { x: 784, y: 586, w: 381, h: 572, spine: "#02878a", title: "Open Water" },
    { x: 1172, y: 586, w: 381, h: 572, spine: "#170402", title: "Nine Lanterns" },
    { x: 1562, y: 586, w: 381, h: 572, spine: "#09150b", title: "The Understory" },
    { x: 1952, y: 586, w: 382, h: 572, spine: "#f57664", title: "Velvet Static" },
    { x: 3, y: 1167, w: 383, h: 574, spine: "#f3f3f3", title: "Lessons in Gravity" },
    { x: 394, y: 1167, w: 381, h: 574, spine: "#2a2929", title: "The Archive" },
    { x: 784, y: 1167, w: 381, h: 574, spine: "#3fb1b9", title: "Summer, Elsewhere" },
    { x: 1172, y: 1167, w: 381, h: 574, spine: "#6b1405", title: "Ember & Bone" },
    { x: 1562, y: 1167, w: 381, h: 574, spine: "#ceba9f", title: "A Map of Quiet Things" },
    { x: 1952, y: 1167, w: 382, h: 574, spine: "#1c565e", title: "Northern Lights Hotel" },
  ],
};

export const SHEET_URLS: Record<"a" | "b", string> = {
  a: "/shelf/sheet-a.webp",
  b: "/shelf/sheet-b.webp",
};

export type ShelfBook =
  | { kind: "image"; src: string; spine: string; label: string }
  | { kind: "sheet"; sheet: "a" | "b"; cell: number; spine: string; label: string };

/** Front → back. 37 house photographs, then 3 sheet extras. */
export const SHELF_BOOKS: ShelfBook[] = [
  { kind: "image", src: "/hero/diaspora-royalty.jpg", spine: "#4a3820", label: "Diaspora Royalty — the house portrait" },
  { kind: "image", src: "/community/set-01.jpg", spine: "#5c1a1a", label: "The community — coronation, set one" },
  { kind: "image", src: "/community/set-02.jpg", spine: "#6b5426", label: "The community — homage, set two" },
  { kind: "image", src: "/community/set-03.jpg", spine: "#6b1405", label: "The community — king and queen, set three" },
  { kind: "image", src: "/community/set-04.jpg", spine: "#7f1d1d", label: "The community — the palace visit, set four" },
  { kind: "image", src: "/lookbook/lb-woman.jpg", spine: "#3a2f1a", label: "Nefertíti Drape — Atlanta" },
  { kind: "image", src: "/lookbook/lb-kente-man.png", spine: "#195433", label: "Kente Portrait — Accra to New York" },
  { kind: "image", src: "/lookbook/story-craft.jpg", spine: "#0e0c08", label: "Gold in Hand — Rivers State" },
  { kind: "image", src: "/products/bolar-1.jpg", spine: "#5c1a1a", label: "The Imperial Bolar — Imperial Red" },
  { kind: "image", src: "/products/bolar-2.jpg", spine: "#021f42", label: "The Imperial Bolar — Royal Blue" },
  { kind: "image", src: "/products/bolar-3.jpg", spine: "#0e0c08", label: "The Imperial Bolar — Classic Black" },
  { kind: "image", src: "/products/ade-sovereign.jpg", spine: "#1d3b66", label: "The Sovereign Adé" },
  { kind: "image", src: "/products/ade-ancestor.jpg", spine: "#d8cdb4", label: "Ivory Ancestor Crown" },
  { kind: "image", src: "/products/ade-coral.jpg", spine: "#cfc4a9", label: "Coral Rite Crown" },
  { kind: "image", src: "/products/ade-crimson.jpg", spine: "#6b1405", label: "Crimson Regalia Adé" },
  { kind: "image", src: "/products/ade-jade.jpg", spine: "#195433", label: "Jade Heirloom Adé" },
  { kind: "image", src: "/products/ade-royal.jpg", spine: "#2c2416", label: "The Royal Adé Cap" },
  { kind: "image", src: "/products/sankofa-crown.jpg", spine: "#10131c", label: "Sankofa, Starfield" },
  { kind: "image", src: "/products/oba-emblem.jpg", spine: "#4a3820", label: "The Obá Court" },
  { kind: "image", src: "/products/zuri-velvet.jpg", spine: "#1c1c22", label: "Zuri Velvet" },
  { kind: "image", src: "/products/iyawo-ivory.jpg", spine: "#b8a87e", label: "Iyawo Ivory Kufi" },
  { kind: "image", src: "/products/osun-bronze.jpg", spine: "#6e4a1f", label: "Osun Bronze" },
  { kind: "image", src: "/products/nefertiti-kufi.jpg", spine: "#131313", label: "Nefertiti Kufi" },
  { kind: "image", src: "/products/accessories/sc-cufflinks.png", spine: "#2c2416", label: "The Sovereign Cufflinks" },
  { kind: "image", src: "/products/accessories/sc-studs.png", spine: "#8a6d3b", label: "Delta Cowrie Studs" },
  { kind: "image", src: "/products/accessories/sc-tiebar.png", spine: "#3a2f1a", label: "The Executive Tie Bar" },
  { kind: "image", src: "/products/accessories/sc-giftset.png", spine: "#131313", label: "The Royal Presentation Set" },
  { kind: "image", src: "/products/gallery/sovereign-angle.png", spine: "#16243d", label: "The Sovereign Adé — three-quarter view" },
  { kind: "image", src: "/products/gallery/ancestor-angle.png", spine: "#55452c", label: "Ivory Ancestor — three-quarter view" },
  { kind: "image", src: "/products/gallery/coral-angle.png", spine: "#a89a7c", label: "Coral Rite — three-quarter view" },
  { kind: "image", src: "/products/gallery/crimson-angle.png", spine: "#401018", label: "Crimson Regalia — three-quarter view" },
  { kind: "image", src: "/products/gallery/jade-angle.png", spine: "#274a33", label: "Jade Heirloom — three-quarter view" },
  { kind: "image", src: "/products/gallery/sovereign-detail.png", spine: "#12264d", label: "The Sovereign Adé — beadwork, up close" },
  { kind: "image", src: "/products/gallery/ancestor-detail.png", spine: "#cfc4a9", label: "Ivory Ancestor — beadwork, up close" },
  { kind: "image", src: "/products/gallery/coral-detail.png", spine: "#8f836b", label: "Coral Rite — shells, up close" },
  { kind: "image", src: "/products/gallery/crimson-detail.png", spine: "#54121c", label: "Crimson Regalia — crystal, up close" },
  { kind: "image", src: "/products/gallery/jade-detail.png", spine: "#334028", label: "Jade Heirloom — beadwork, up close" },
  { kind: "sheet", sheet: "a", cell: 17, spine: "#021f42", label: "Paper Moons — the provided extra" },
  { kind: "sheet", sheet: "b", cell: 6, spine: "#cfa94d", label: "The Long Field — the provided extra" },
  { kind: "sheet", sheet: "a", cell: 9, spine: "#0c0b0b", label: "The Glass Garden — the provided extra" },
];
