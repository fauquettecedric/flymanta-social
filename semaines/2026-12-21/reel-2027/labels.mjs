import { createRequire } from "module"; import path from "path";
const require = createRequire(path.resolve("../../../package.json")); const { chromium } = require("playwright");
const b = await chromium.launch({ args:["--no-sandbox","--allow-file-access-from-files"] });
const p = await b.newPage({ viewport:{ width:1080, height:1920 } });
await p.goto("file://"+path.resolve("labels.html")); await p.waitForTimeout(800);
for (const el of await p.locator(".l[id]").all()) { const id=await el.getAttribute("id"); await el.screenshot({ path:`${process.argv[2]}/${id}.png`, omitBackground:true }); }
await b.close();
