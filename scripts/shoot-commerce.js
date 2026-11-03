/* Visual check: WhatsApp inquiry flow + section reorder */
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  // ── home: Royal History now before Heritage? ──
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const order = await page.evaluate(() => {
    const ids = [
      "drop", "royal-history", "heritage", "lookbook", "rack",
      "studs-and-cuffs", "voices", "join",
    ];
    return ids.map((id) => {
      const el = document.getElementById(id);
      return { id, top: el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : -1 };
    });
  });
  console.log("SECTION ORDER:", JSON.stringify(order));

  // ── shop page: grid + register list ──
  await page.goto("http://localhost:3000/shop", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.evaluate(() => {
    const el = document.querySelector(".group.relative");
    document.querySelectorAll("section")[1]?.scrollIntoView({ behavior: "instant", block: "start" });
  });
  await page.mouse.move(300, 400); // hover first card
  await page.waitForTimeout(900);
  await page.screenshot({ path: "/tmp/render/shop-grid.jpg", quality: 70, type: "jpeg" });

  // register list
  await page.evaluate(() => {
    const h = [...document.querySelectorAll("h2")].find((x) => x.textContent.includes("Numbered"));
    h?.scrollIntoView({ behavior: "instant", block: "start" });
  });
  await page.waitForTimeout(900);
  await page.screenshot({ path: "/tmp/render/shop-list.jpg", quality: 70, type: "jpeg" });

  // ── product detail ──
  await page.goto("http://localhost:3000/shop/sovereign-ade", { waitUntil: "networkidle" });
  await page.waitForTimeout(1300);
  await page.screenshot({ path: "/tmp/render/detail-top.jpg", quality: 70, type: "jpeg" });

  // mobile detail — enquiry bar
  const mob = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mob.goto("http://localhost:3000/shop/sovereign-ade", { waitUntil: "networkidle" });
  await mob.waitForTimeout(1300);
  await mob.screenshot({ path: "/tmp/render/detail-mobile.jpg", quality: 70, type: "jpeg" });

  // ── nav menu with WhatsApp order button ──
  const page2 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page2.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page2.waitForTimeout(800);
  await page2.getByLabel("Open menu").click();
  await page2.waitForTimeout(900);
  await page2.screenshot({ path: "/tmp/render/menu.jpg", quality: 70, type: "jpeg" });

  await browser.close();
  console.log("done");
})();
