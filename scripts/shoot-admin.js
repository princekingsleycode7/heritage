/* UI e2e: create a product through the form, then delete it. */
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const shots = "/tmp/render";
  require("fs").mkdirSync(shots, { recursive: true });

  // login
  await page.goto("http://localhost:3000/admin", { waitUntil: "networkidle" });
  await page.fill("#admin-password", "imperial-admin");
  await page.click("button[type=submit]");
  await page.waitForTimeout(1500);

  // open form
  await page.click("text=Add product");
  await page.waitForTimeout(800);

  // 1 — save without image → inline error expected
  await page.fill('input[placeholder^="e.g. The Onyx"]', "The Onyx Sovereign Adé");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(300);
  await page.click("text=Add to the Register");
  await page.waitForTimeout(600);
  const hasError = await page.locator('p[role="alert"]').count();
  console.log("inline image error shown:", hasError > 0);
  await page.screenshot({ path: `${shots}/admin-form-error.jpg`, quality: 70, type: "jpeg" });

  // 2 — fill image by URL, open colourways, add one, then save
  await page.fill('input[placeholder*="paste an image URL"]', "/products/ade-crimson.jpg");
  await page.click("text=5 — Colourways");
  await page.waitForTimeout(600);
  await page.click("text=Add colourway");
  await page.waitForTimeout(300);
  await page.fill('input[placeholder^="e.g. Imperial Red"]', "Onyx Black");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(300);
  await page.click("text=Add to the Register");
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${shots}/admin-after-create.jpg`, quality: 70, type: "jpeg" });
  const inList = await page.locator('li:has-text("The Onyx Sovereign Adé")').count();
  console.log("product in register list:", inList > 0);

  // 3 — verify it is live on the shop
  await page.goto("http://localhost:3000/shop", { waitUntil: "networkidle" });
  const onShop = await page.locator('text=The Onyx Sovereign Adé').count();
  console.log("product visible on /shop:", onShop > 0);

  // 4 — delete it from the desk
  await page.goto("http://localhost:3000/admin", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const row = page.locator('li:has-text("The Onyx Sovereign Adé")');
  await row.locator('button:has-text("Delete")').click();
  await page.waitForTimeout(400);
  await row.locator('button:has-text("Confirm?")').click();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${shots}/admin-after-delete.jpg`, quality: 70, type: "jpeg" });
  const stillListed = await page.locator('li:has-text("The Onyx Sovereign Adé")').count();
  console.log("product removed from list:", stillListed === 0);

  await browser.close();
  console.log("done");
})();
