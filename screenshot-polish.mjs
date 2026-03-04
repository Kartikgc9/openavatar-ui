import puppeteer from "puppeteer-core";
import path from "path";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const outDir = "D:\\AI-AVATARS\\open-avatar";

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
await page.goto("http://localhost:3000", { waitUntil: "networkidle2", timeout: 60000 });

// Wait for Three.js and CSS to fully load
await new Promise((r) => setTimeout(r, 7000));

// Hero
await page.screenshot({ path: path.join(outDir, "ss-hero-v2.png") });

// Features
await page.evaluate(() => window.scrollTo(0, 1800));
await new Promise((r) => setTimeout(r, 1500));
await page.screenshot({ path: path.join(outDir, "ss-features-v2.png") });

// Memory + Agents
await page.evaluate(() => window.scrollTo(0, 3000));
await new Promise((r) => setTimeout(r, 1500));
await page.screenshot({ path: path.join(outDir, "ss-memory-agents-v2.png") });

// Gamification
await page.evaluate(() => window.scrollTo(0, 4400));
await new Promise((r) => setTimeout(r, 1500));
await page.screenshot({ path: path.join(outDir, "ss-gamification-v2.png") });

// Metrics + CTA
await page.evaluate(() => window.scrollTo(0, 5800));
await new Promise((r) => setTimeout(r, 1500));
await page.screenshot({ path: path.join(outDir, "ss-metrics-cta-v2.png") });

await browser.close();
console.log("Done — polish screenshots saved");
