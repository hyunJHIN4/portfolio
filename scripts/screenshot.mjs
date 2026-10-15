#!/usr/bin/env node
/**
 * Reusable Playwright screenshot helper for local CSS/layout debugging.
 *
 * Usage:
 *   node scripts/screenshot.mjs [options]
 *
 * Options:
 *   --url <url>        Page to load (default: http://localhost:5173/portfolio/)
 *   --out <path>       Output screenshot file (default: screenshots/screenshot.png)
 *   --width <px>       Viewport width (default: 1280)
 *   --height <px>       Viewport height (default: 800)
 *   --full-page        Capture the full scrollable page (default: true)
 *   --no-full-page      Capture only the viewport
 *   --wait <ms>         Extra time to wait after load before capturing (default: 500)
 *
 * Also prints any console messages and failed network requests from the
 * page to stdout, which is useful for spotting 404s on fonts/images.
 *
 * NOTE: In this container, Playwright's bundled Chromium needs shared libs
 * that `playwright install --with-deps` normally installs via apt/sudo.
 * Since sudo isn't available here, those libs were downloaded as .deb
 * files (via `apt-get download`, which doesn't require root) and extracted
 * without installing into .tools/debs/extracted. Run this script via
 * `scripts/screenshot.sh` (or set LD_LIBRARY_PATH yourself) so Chromium can
 * find them, and make sure the local Node 20 toolchain
 * (.tools/node-v20.18.1-linux-x64/bin) is on PATH, since Playwright
 * requires Node >= 20 and this container's system Node is v18.
 */
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

function parseArgs(argv) {
  const opts = {
    url: "http://localhost:5173/portfolio/",
    out: "screenshots/screenshot.png",
    width: 1280,
    height: 800,
    fullPage: true,
    wait: 500,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--url") opts.url = argv[++i];
    else if (a === "--out") opts.out = argv[++i];
    else if (a === "--width") opts.width = parseInt(argv[++i], 10);
    else if (a === "--height") opts.height = parseInt(argv[++i], 10);
    else if (a === "--full-page") opts.fullPage = true;
    else if (a === "--no-full-page") opts.fullPage = false;
    else if (a === "--wait") opts.wait = parseInt(argv[++i], 10);
    else if (a === "--help" || a === "-h") {
      console.log(
        "Usage: node scripts/screenshot.mjs [--url URL] [--out PATH] [--width PX] [--height PX] [--full-page|--no-full-page] [--wait MS]",
      );
      process.exit(0);
    }
  }
  return opts;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const outPath = path.resolve(process.cwd(), opts.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: opts.width, height: opts.height },
  });
  const page = await context.newPage();

  const consoleMessages = [];
  const failedRequests = [];

  page.on("console", (msg) => {
    consoleMessages.push(`[console:${msg.type()}] ${msg.text()}`);
  });
  page.on("pageerror", (err) => {
    consoleMessages.push(`[pageerror] ${err.message}`);
  });
  page.on("requestfailed", (request) => {
    failedRequests.push(
      `[requestfailed] ${request.url()} - ${request.failure()?.errorText ?? "unknown error"}`,
    );
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      failedRequests.push(`[http ${response.status()}] ${response.url()}`);
    }
  });

  console.log(`Navigating to ${opts.url} (viewport ${opts.width}x${opts.height})...`);
  await page.goto(opts.url, { waitUntil: "networkidle", timeout: 30000 });

  if (opts.wait > 0) {
    await page.waitForTimeout(opts.wait);
  }

  await page.screenshot({ path: outPath, fullPage: opts.fullPage });
  console.log(`Screenshot saved to ${outPath}`);

  console.log("\n--- Console messages ---");
  if (consoleMessages.length === 0) {
    console.log("(none)");
  } else {
    consoleMessages.forEach((m) => console.log(m));
  }

  console.log("\n--- Failed requests / HTTP errors ---");
  if (failedRequests.length === 0) {
    console.log("(none)");
  } else {
    failedRequests.forEach((m) => console.log(m));
  }

  await browser.close();
}

main().catch((err) => {
  console.error("Screenshot script failed:", err);
  process.exit(1);
});
