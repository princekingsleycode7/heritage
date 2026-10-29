/**
 * Generate product photography for "Studs and Cuffs by Imperial Treasures" —
 * the accessories subsidiary. Brand look: black velvet, gold-tone metal,
 * warm studio light (matches the crowns' art direction).
 * Output: /home/z/my-project/public/products/accessories/
 * Run: bun /home/z/my-project/scripts/gen-accessories.mjs
 */
import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT = "/home/z/my-project/public/products/accessories";
fs.mkdirSync(OUT, { recursive: true });

const SHOTS = [
  {
    out: "sc-cufflinks.png",
    prompt:
      "Luxury product photography of a pair of round polished gold-tone cufflinks, each embossed with a regal crown emblem, resting on deep black velvet with soft folds, warm golden studio spotlight, dark background, high-end menswear accessories, photorealistic, sharp focus, high quality, detailed",
  },
  {
    out: "sc-studs.png",
    prompt:
      "Luxury jewelry photography of a pair of small round gold stud earrings, each accented with a tiny white cowrie shell at the center, resting on deep black velvet, warm golden studio light, dark elegant background, photorealistic, sharp focus, high quality, detailed",
  },
  {
    out: "sc-tiebar.png",
    prompt:
      "Luxury product photography of a slim rectangular gold-tone tie bar with an engraved royal crown motif, clasped on a folded black silk tie, deep black background with warm golden studio lighting, high-end menswear accessories, photorealistic, sharp focus, high quality, detailed",
  },
  {
    out: "sc-giftset.png",
    prompt:
      "Luxury product photography of an open black lacquer presentation box lined with gold velvet, holding a pair of gold crown-emblem cufflinks and a pair of gold cowrie stud earrings nestled in satin, warm golden studio spotlight, dark background, premium gift set, photorealistic, sharp focus, high quality, detailed",
  },
];

async function genOne(zai, shot, retries = 3) {
  const outPath = path.join(OUT, shot.out);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 10000) {
    console.log(`SKIP ${shot.out} (already exists)`);
    return true;
  }
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await zai.images.generations.create({
        prompt: shot.prompt,
        size: "864x1152",
      });
      const b64 = response?.data?.[0]?.base64;
      if (!b64) throw new Error("empty response");
      fs.writeFileSync(outPath, Buffer.from(b64, "base64"));
      console.log(`OK ${shot.out} (${(fs.statSync(outPath).size / 1024) | 0} KB)`);
      return true;
    } catch (e) {
      console.error(`  attempt ${attempt} failed for ${shot.out}: ${e.message}`);
      if (attempt < retries) await new Promise((r) => setTimeout(r, 3000 * attempt));
    }
  }
  console.error(`GIVE UP ${shot.out}`);
  return false;
}

const zai = await ZAI.create();
const queue = [...SHOTS];
const workers = Array.from({ length: 2 }, async () => {
  while (queue.length) {
    await genOne(zai, queue.shift());
  }
});
await Promise.all(workers);
const missing = SHOTS.filter((s) => !fs.existsSync(path.join(OUT, s.out)));
console.log(missing.length ? `INCOMPLETE — missing: ${missing.map((m) => m.out).join(", ")}` : "ALL DONE");
