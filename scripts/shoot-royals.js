/* Visual check v2: locate the royal panels by their unique text */
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  const findByText = async (text) =>
    page.locator(`article:has-text("${text}")`).first();

  // ── panel 01 — Jaja ──
  const jaja = await findByText("Opobo");
  await jaja.evaluate((el) =>
    el.scrollIntoView({ behavior: "instant", block: "center" })
  );
  await page.waitForTimeout(1400);
  await page.screenshot({ path: "/tmp/render/panel-jaja.jpg", quality: 70, type: "jpeg" });

  // ── panel 02 — Ogube ──
  const ogube = await findByText("Amanyanabo");
  await ogube.evaluate((el) =>
    el.scrollIntoView({ behavior: "instant", block: "center" })
  );
  await page.waitForTimeout(1400);
  await page.screenshot({ path: "/tmp/render/panel-ogube.jpg", quality: 70, type: "jpeg" });

  // ── mobile ogube panel ──
  const mob = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mob.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await mob.waitForTimeout(1000);
  const mobOgube = mob.locator('article:has-text("Amanyanabo")').first();
  await mobOgube.evaluate((el) =>
    el.scrollIntoView({ behavior: "instant", block: "start" })
  );
  await mob.waitForTimeout(1400);
  await mob.screenshot({ path: "/tmp/render/panel-ogube-mobile.jpg", quality: 70, type: "jpeg" });

  await browser.close();
  console.log("done");
})();
