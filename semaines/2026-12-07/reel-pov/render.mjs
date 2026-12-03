import { createRequire } from "module"; import { spawn } from "child_process"; import fs from "fs";
const require = createRequire("/home/claude/flymanta-journeys/package.json");
const { chromium } = require("playwright");
const D="/home/claude/flymanta-social/semaines/2026-12-07/reel-pov/";
const b = await chromium.launch({ executablePath:"/usr/bin/google-chrome", args: ["--no-sandbox","--allow-file-access-from-files"] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto("file://"+D+"reel.html"); await p.waitForTimeout(800);
if (process.argv[2]==="stills") { for (const t of [1.5,4.8,8.2,11.0,13.3,16.6,19.5]) { await p.evaluate(t=>render(t),t); await p.screenshot({path:`/tmp/pov-${t}.jpg`,type:"jpeg",quality:70}); } await b.close(); process.exit(0); }
const scenes=[[0,315],[315,630]];
for (const [i,[a,z]] of scenes.entries()) { if (process.argv[2]==="only1" && i!==1) continue;
  const tmp=`/tmp/pov${i}.tmp.mp4`;
  const ff=spawn("ffmpeg",["-y","-loglevel","error","-f","image2pipe","-framerate","30","-c:v","mjpeg","-i","-","-c:v","libx264","-crf","18","-preset","veryfast","-pix_fmt","yuv420p","-r","30",tmp]);
  for (let f=a; f<z; f++) { await p.evaluate(t=>render(t), f/30); ff.stdin.write(await p.screenshot({ type:"jpeg", quality:92 })); }
  ff.stdin.end(); const code=await new Promise(r=>ff.on("close",r)); if (code!==0) throw new Error("ffmpeg "+code);
  fs.renameSync(tmp,`/tmp/pov${i}.mp4`);
}
await b.close();
