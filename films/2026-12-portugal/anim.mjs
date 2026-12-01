import { createRequire } from "module"; import { spawn } from "child_process"; import fs from "fs";
const require = createRequire("/home/claude/flymanta-journeys/package.json");
const { chromium } = require("playwright");
const only = process.argv[2];
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox","--allow-file-access-from-files"] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto("file:///home/claude/film/build/anim.html"); await p.waitForTimeout(800);
if (only==="stills") { for (const [sc,t] of [["A",1.2],["A",3.9],["B",3]]) { await p.evaluate(([s,t])=>render(s,t),[sc,t]); await p.screenshot({path:`still-${sc}-${t}.jpg`,type:"jpeg",quality:80}); } await b.close(); process.exit(0); }
for (const [sc,id,dur] of [["A","02",4],["B","11",7]]) {
  const tmp=`s${id}.tmp.mp4`;
  const ff=spawn("ffmpeg",["-y","-loglevel","error","-f","image2pipe","-framerate","30","-c:v","mjpeg","-i","-","-c:v","libx264","-crf","18","-preset","veryfast","-pix_fmt","yuv420p","-r","30",tmp]);
  for (let f=0; f<dur*30; f++) { await p.evaluate(([s,t])=>render(s,t),[sc,f/30]); ff.stdin.write(await p.screenshot({ type:"jpeg", quality:92 })); }
  ff.stdin.end(); const code=await new Promise(r=>ff.on("close",r)); if (code!==0) throw new Error("ffmpeg "+code);
  fs.renameSync(tmp,`s${id}.mp4`);
}
await b.close();
