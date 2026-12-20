// node render.mjs <durée en s> depuis ce dossier : vidéo muette muet.mp4 (scènes encodées à part puis concaténées)
import { createRequire } from "module"; import { spawn, execFileSync } from "child_process"; import fs from "fs"; import path from "path";
const require = createRequire(path.resolve("../../../package.json"));
const { chromium } = require("playwright");
const dur=+process.argv[2]; const N=Math.round(dur*30); const cut=[0,Math.round(N/3),Math.round(2*N/3),N];
const b = await chromium.launch({ args: ["--no-sandbox","--allow-file-access-from-files"] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto("file://" + path.resolve("reel.html")); await p.waitForTimeout(800);
for (let i=0;i<3;i++) {
  const tmp=`scene${i}.tmp.mp4`;
  const ff=spawn("ffmpeg",["-y","-loglevel","error","-f","image2pipe","-framerate","30","-c:v","mjpeg","-i","-","-c:v","libx264","-crf","18","-preset","veryfast","-pix_fmt","yuv420p","-r","30",tmp]);
  for (let f=cut[i]; f<cut[i+1]; f++) { await p.evaluate(t=>render(t), f/30); ff.stdin.write(await p.screenshot({ type:"jpeg", quality:92 })); }
  ff.stdin.end(); const code=await new Promise(r=>ff.on("close",r)); if (code!==0) throw new Error("ffmpeg "+code);
  fs.renameSync(tmp,`scene${i}.mp4`);
}
await b.close();
fs.writeFileSync("list.txt","file scene0.mp4\nfile scene1.mp4\nfile scene2.mp4\n");
execFileSync("ffmpeg",["-y","-loglevel","error","-f","concat","-i","list.txt","-c","copy","muet.mp4"]);
for (const f of ["scene0.mp4","scene1.mp4","scene2.mp4","list.txt"]) fs.unlinkSync(f);
