/**
 * Generate the missing product-detail gallery shots for the 5 non-Bolar
 * crowns. Each shot uses the product's main image as the edit reference.
 *   - "<slug>-angle.png"  : three-quarter view restaged on a new surface
 *   - "<slug>-detail.png" : macro close-up of the signature beadwork
 * Output: /home/z/my-project/public/products/gallery/
 * Run: bun /home/z/my-project/scripts/gen-gallery.mjs
 */
import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT = "/home/z/my-project/public/products/gallery";
const PUB = "/home/z/my-project/public/products";
fs.mkdirSync(OUT, { recursive: true });

const SHOTS = [
  {
    out: "sovereign-angle.png",
    src: `${PUB}/ade-sovereign.jpg`,
    prompt:
      "Keep this exact royal blue velvet beaded crown with gold beadwork and amber cross finial completely unchanged. Photograph it from a three-quarter angle view, resting on deep red velvet under a warm golden spotlight, dark luxury studio background, high-end product photography, sharp focus.",
  },
  {
    out: "sovereign-detail.png",
    src: `${PUB}/ade-sovereign.jpg`,
    prompt:
      "Extreme macro close-up photograph of this same royal blue velvet crown: focus tightly on the hand-knotted gold beadwork and the faceted amber cross finial, intricate bead texture filling the frame, shallow depth of field, warm studio light, luxury product photography, keep the crown colors and materials identical.",
  },
  {
    out: "ancestor-angle.png",
    src: `${PUB}/ade-ancestor.jpg`,
    prompt:
      "Keep this exact white beaded royal crown with shell appliqué motifs and its matching beaded staff completely unchanged. Photograph it from a three-quarter angle on dark grey fur, soft ceremonial lighting, dark luxury studio background, high-end product photography, sharp focus.",
  },
  {
    out: "ancestor-detail.png",
    src: `${PUB}/ade-ancestor.jpg`,
    prompt:
      "Extreme macro close-up photograph of this same white royal crown: focus on the ivory seed beads and the cowrie shell appliqué motifs, dense hand-strung bead texture filling the frame, shallow depth of field, soft warm light, luxury product photography, keep the materials identical.",
  },
  {
    out: "coral-angle.png",
    src: `${PUB}/ade-coral.jpg`,
    prompt:
      "Keep this exact white coral-beaded royal crown with openwork shell finial and fur brim completely unchanged. Photograph it from a three-quarter angle on a dark velvet pedestal, dramatic warm side light, deep charcoal studio background, high-end product photography, sharp focus.",
  },
  {
    out: "coral-detail.png",
    src: `${PUB}/ade-coral.jpg`,
    prompt:
      "Extreme macro close-up photograph of this same white coral crown: focus on the hand-set seashells and the openwork shell finial, shell texture filling the frame, shallow depth of field, warm studio light, luxury product photography, keep the materials identical.",
  },
  {
    out: "crimson-angle.png",
    src: `${PUB}/ade-crimson.jpg`,
    prompt:
      "Keep this exact crimson velvet beaded crown with jewelled cross, teardrop crystal and rhinestone band completely unchanged. Photograph it from a three-quarter angle on black velvet, a dramatic spotlight catching the crystals, dark luxury studio background, high-end product photography, sharp focus.",
  },
  {
    out: "crimson-detail.png",
    src: `${PUB}/ade-crimson.jpg`,
    prompt:
      "Extreme macro close-up photograph of this same crimson velvet crown: focus on the cut-crystal jewelled cross and the rhinestone band catching light, sparkle and facets filling the frame, shallow depth of field, luxury product photography, keep the colors and materials identical.",
  },
  {
    out: "jade-angle.png",
    src: `${PUB}/ade-jade.jpg`,
    prompt:
      "Keep this exact pale jade beaded royal crown with orb finial and matching beaded staff completely unchanged. Photograph it from a three-quarter angle resting on its royal-blue tasselled presentation chest, warm gallery lighting, dark luxury studio background, high-end product photography, sharp focus.",
  },
  {
    out: "jade-detail.png",
    src: `${PUB}/ade-jade.jpg`,
    prompt:
      "Extreme macro close-up photograph of this same pale jade crown: focus on the sea-foam jade seed beadwork and the beaded orb finial, dense bead texture filling the frame, shallow depth of field, soft warm light, luxury product photography, keep the materials identical.",
  },
];

const toDataUrl = (p) => {
  const b64 = fs.readFileSync(p).toString("base64");
  return `data:image/jpeg;base64,${b64}`;
};

async function editOne(zai, shot, retries = 3) {
  const outPath = path.join(OUT, shot.out);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 10000) {
    console.log(`SKIP ${shot.out} (already exists)`);
    return true;
  }
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await zai.images.generations.edit({
        prompt: shot.prompt,
        images: [{ url: toDataUrl(shot.src) }],
        size: "1024x1024",
      });
      const b64 = response?.data?.[0]?.base64;
      if (!b64) throw new Error("empty response");
      fs.writeFileSync(outPath, Buffer.from(b64, "base64"));
      console.log(`OK ${shot.out} (${(fs.statSync(outPath).size / 1024) | 0} KB)`);
      return true;
    } catch (e) {
      console.error(`  attempt ${attempt} failed for ${shot.out}: ${e.message}`);
      if (attempt < retries) await new Promise((r) => setTimeout(r, 2500 * attempt));
    }
  }
  console.error(`GIVE UP ${shot.out}`);
  return false;
}

const zai = await ZAI.create();
const queue = [...SHOTS];
const workers = Array.from({ length: 3 }, async () => {
  while (queue.length) {
    await editOne(zai, queue.shift());
  }
});
await Promise.all(workers);
const missing = SHOTS.filter((s) => !fs.existsSync(path.join(OUT, s.out)));
console.log(missing.length ? `INCOMPLETE — missing: ${missing.map((m) => m.out).join(", ")}` : "ALL DONE");
