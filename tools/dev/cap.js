// node cap.js name1,name2 ...  -> /tmp/c_<name>.jpg ; shots defined in SHOTS
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const SHOTS = {
  table: ["S.power=true;for(const k in ROOMS)ROOMS[k].on=1;lights();DBG.tp(2.0,4.94,1,Math.PI/2,-0.45)", 3000],
  table2: ["DBG.tp(1.0,6.0,1,Math.PI*0.75,-0.5)", 2500],
  intr: ["S.power=true;for(const k in ROOMS)ROOMS[k].on=1;lights();aiPlace('liv_e');AI.st='IDLE';AI.speed=0;DBG.tp(4.9,6.9,0,0.05,0.12)", 4000],
  look: ["NPC.root.visible=false;AI.visible=false;DBG.tp(2.6,6.4,0,0.3,-1.15)", 3000],
  car1: ["S.power=true;lights();DBG.tp(PARK.x+4.2,PARK.z+3.6,0,0.85,-0.12)", 3500],
  car2: ["DBG.tp(PARK.x-4.6,PARK.z+3.4,0,-0.9,-0.1)", 3000],
  car3: ["DBG.tp(PARK.x+.6,PARK.z+2.3,0,0.35,-0.35)", 3000],
  sink: ["S.power=true;for(const k in ROOMS)ROOMS[k].on=1;lights();DBG.tp(10.68,HD-1.55,0,Math.PI,-0.62)", 3500],
  down1: ["DBG.tp(PARK.x-2.75,PARK.z+.9,0,-.75,-1.0)", 2500],
  down2: ["DBG.tp(PARK.x-2.75,PARK.z+.9,0,-.75,-1.4)", 2500],
  facade: ["DBG.tp(HOUSE_FRONT.x,HOUSE_FRONT.z,0,HOUSE_FRONT.yaw,0.12)", 3500],
};
(async () => { const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
 const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const ev = s => p.evaluate(s), sleep = t => p.waitForTimeout(t); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()) });
 await p.goto('http://localhost:8765/index.html'); await p.waitForFunction('window.READY', null, { timeout: 150000 }); await ev("OPT.micMode='sim'"); await p.click('#mlist .mi'); await sleep(1500);
 const want = (process.argv[2] || '').split(',');
 if (want.includes('exit')) { await ev('finishIntro(false)'); for (const t of [1200, 1800, 1800, 2500]) { await sleep(t); await p.screenshot({ path: `/tmp/c_exit${t}_${Date.now()%1000}.jpg`, quality: 75 }) } }
 else { await ev('finishIntro(true)'); await sleep(6000) }
 if (process.env.PRE) console.log(await ev(process.env.PRE));
 for (const n of want) if (SHOTS[n]) { await ev(SHOTS[n][0]); await sleep(SHOTS[n][1]); await p.screenshot({ path: `/tmp/c_${n}.jpg`, quality: 75 }) }
 if (process.env.JS) { await ev(process.env.JS); if (process.env.HOLD) for (const k of process.env.HOLD.split(',')) await p.keyboard.down(k); await sleep(+(process.env.W || 3000)); await p.screenshot({ path: '/tmp/c_js.jpg', quality: 75 }) }
 console.log('errs', errs.slice(0, 5)); await b.close() })();
