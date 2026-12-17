import { launch } from "puppeteer-core";
import { expect, it } from "vite-plus/test";

/** Point PUZZLES_DOCS_URL at Nuxt dev. A production preview passes even with a broken dev bundle. */
const docs = process.env["PUZZLES_DOCS_URL"];
const executablePath = process.env["CHROME_BIN"];

it.runIf(docs)(
  "renders the source post beside its screenshot in Nuxt dev",
  async () => {
    const browser = await launch(executablePath ? { executablePath } : { channel: "chrome" });
    try {
      const page = await browser.newPage();
      await page.goto(new URL("/collections/natasha-otomoski", docs).href, {
        waitUntil: "networkidle2",
        timeout: 60_000,
      });
      await page.click('button[aria-label$="blockladder-2019-01-12.md"]');
      await page.waitForSelector(".file-capture img", { visible: true });
      const heading = await page.waitForSelector(".file-reading h1", { visible: true });
      expect(await heading?.evaluate((element) => element.textContent)).toContain("1BTC puzzle");
    } finally {
      await browser.close();
    }
  },
  90_000,
);
