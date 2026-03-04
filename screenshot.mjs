import puppeteer from "puppeteer-core";
import path from "path";
import { fileURLToPath } from "url";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const outDir = "D:\\AI-AVATARS\\open-avatar";

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle0", timeout: 30000 });
await new Promise((r) => setTimeout(r, 4000));

// Hero
await page.screenshot({ path: path.join(outDir, "screenshot-hero.png") });

// Mid (ThreeLayer + FeatureGrid)
await page.evaluate(() => window.scrollTo(0, 1000));
await new Promise((r) => setTimeout(r, 1000));
await page.screenshot({ path: path.join(outDir, "screenshot-mid.png") });

// Memory section
await page.evaluate(() => window.scrollTo(0, 2200));
await new Promise((r) => setTimeout(r, 1000));
await page.screenshot({ path: path.join(outDir, "screenshot-memory.png") });

await browser.close();
console.log("Done — screenshots in", outDir);
