// Rendu d'un Reel HTML (fonction render(t) dans la page) : node reels/render.mjs <dossier> stills 1,2.5,…  |  node reels/render.mjs <dossier> video <durée> [scènes a-b,b-c…]
import { createRequire } from "module"; import { spawn } from "child_process"; import fs from "fs"; import path from "path";
const require = createRequire("/home/claude/flymanta-journeys/package.json");
const { chromium } = require("playwright");
const [dir, mode, arg, scenesArg] = process.argv.slice(2);
const D = path.resolve(dir);
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--allow-file-access-from-files"] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto("file://" + D + "/reel.html"); await p.waitForTimeout(1200);
if (mode === "stills") {
  for (const t of arg.split(",").map(Number)) { await p.evaluate((t) => render(t), t); await p.waitForTimeout(60); await p.screenshot({ path: `/tmp/${path.basename(D)}-${t}.jpg`, type: "jpeg", quality: 70 }); }
} else {
  const dur = Number(arg), fps = 30, total = Math.round(dur * fps);
  const cuts = scenesArg ? scenesArg.split(",").map((s) => s.split("-").map((x) => Math.round(Number(x) * fps))) : [[0, total]];
  const parts = [];
  for (const [i, [a, z]] of cuts.entries()) {
    const out = `/tmp/${path.basename(D)}-part${i}.mp4`, tmp = out.replace(".mp4", ".tmp.mp4");
    parts.push(out);
    if (fs.existsSync(out) && process.env.ONLY && !process.env.ONLY.split(",").includes(String(i))) continue;
    const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", "30", tmp]);
    for (let f = a; f < z; f++) { await p.evaluate((t) => render(t), f / fps); ff.stdin.write(await p.screenshot({ type: "jpeg", quality: 92 })); }
    ff.stdin.end(); const code = await new Promise((r) => ff.on("close", r)); if (code !== 0) throw new Error("ffmpeg " + code);
    fs.renameSync(tmp, out);
  }
  fs.writeFileSync(`/tmp/${path.basename(D)}-list.txt`, parts.map((f) => `file '${f}'`).join("\n"));
}
await b.close();
