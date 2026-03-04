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
await page.goto("http://localhost:3000", { waitUntil: "load", timeout: 30000 });

// Let Three.js render a few frames
await new Promise((r) => setTimeout(r, 5000));
await page.screenshot({ path: path.join(outDir, "screenshot-orb-new.png") });

await new Promise((r) => setTimeout(r, 2500));
await page.screenshot({ path: path.join(outDir, "screenshot-orb-new2.png") });

await browser.close();
console.log("Done");
