/* Visual check: home page after removing the archive shelf */
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);

  // Drop section bottom — where the shelf used to sit
  await page.evaluate(() => {
    document.querySelector("#drop")?.scrollIntoView({ behavior: "instant", block: "start" });
    window.scrollBy(0, window.innerHeight * 1.6);
  });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: "/tmp/render/home-after-shelf-removal.jpg", quality: 70, type: "jpeg" });

  await browser.close();
  console.log("done");
})();
