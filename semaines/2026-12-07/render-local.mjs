import { createRequire } from "module"; import path from "path";
const require = createRequire("/home/claude/flymanta-journeys/package.json");
const { chromium } = require("playwright");
const [html, out] = process.argv.slice(2);
const b = await chromium.launch({ executablePath:"/usr/bin/google-chrome", args: ["--no-sandbox", "--allow-file-access-from-files"] });
const p = await b.newPage({ viewport: { width: 1800, height: 1500 }, deviceScaleFactor: 2 });
await p.goto("file://" + path.resolve(html)); await p.waitForTimeout(800);
for (const el of await p.locator(".s[id]").all()) { const id = await el.getAttribute("id"); await el.screenshot({ path: path.join(out, id + ".png") }); }
await b.close();
