import { createRequire } from "module";
const require = createRequire("/home/claude/flymanta-journeys/package.json");
const { chromium } = require("playwright");
const L = {
 "01":{hook:"10 jours au Portugal…<br><em>par où commencer&nbsp;?</em>"},
 "03":{t:"Jour 1 · Lisbonne",p:"Tramways jaunes<br>et rues pavées"},
 "04":{t:"Jour 2 · Lisbonne",p:"Coucher de soleil<br>sur le Tage"},
 "05":{t:"Jour 4 · Sintra",p:"Le palais de Pena<br>dans la brume"},
 "06":{t:"≈ 2 h de route · Jours 5-6",p:"Cap sur Évora<br>et l'Alentejo"},
 "07":{t:"Jours 5-6 · Alentejo",p:"Évora et les<br>villages blancs"},
 "08":{t:"Jour 7 · Algarve",p:"Falaises dorées<br>et eaux turquoise"},
 "09":{t:"Jour 8 · Benagil",p:"La grotte,<br>en bateau"},
 "10":{t:"Jour 9 · Côte sauvage",p:"Baignade au<br>coucher du soleil"},
};
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox","--allow-file-access-from-files"] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto("file:///home/claude/film/build/labels.html"); await p.waitForTimeout(500);
for (const [k,o] of Object.entries(L)) { await p.evaluate(o=>show(o), o); await p.waitForTimeout(150); await p.screenshot({ path:`lab-${k}.png`, omitBackground:true }); }
await b.close();
