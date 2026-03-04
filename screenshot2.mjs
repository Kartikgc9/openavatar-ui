import puppeteer from "puppeteer-core";
import path from "path";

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
await new Promise((r) => setTimeout(r, 3000));

// Agent Network
await page.evaluate(() => window.scrollTo(0, 3600));
await new Promise((r) => setTimeout(r, 1200));
await page.screenshot({ path: path.join(outDir, "screenshot-agents.png") });

// Gamification
await page.evaluate(() => window.scrollTo(0, 4600));
await new Promise((r) => setTimeout(r, 1200));
await page.screenshot({ path: path.join(outDir, "screenshot-gamification.png") });

// Metrics + CTA
await page.evaluate(() => window.scrollTo(0, 6000));
await new Promise((r) => setTimeout(r, 1200));
await page.screenshot({ path: path.join(outDir, "screenshot-metrics-cta.png") });

await browser.close();
console.log("Done");
