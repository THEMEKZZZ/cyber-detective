const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => { const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
 const p = await b.newPage({ viewport: { width: 960, height: 540 } }); const ev = s => p.evaluate(s), sleep = t => p.waitForTimeout(t), E='/home/claude/proj/evidence/'+(process.argv[2]||'door')+'_';
 await p.goto('http://localhost:8765/index.html'); await p.waitForFunction('window.READY', null, { timeout: 120000 }); await p.click('#mlist .mi'); await sleep(1200); await ev('finishIntro(true)'); await p.waitForFunction("DBG.S.mode==='play'"); await sleep(1500);
 await ev("document.querySelectorAll('#hud,#obj,#ntf,#hint,#phb').forEach(e=>e.style.visibility='hidden')");
 const d = await ev("(()=>{const i=DBG.DOORS.findIndex(d=>d.l===0&&d.ax==='x'&&Math.abs(d.z-HD)<.1);return i})()");
 for (const [n, x, z, yaw, pit, open] of [['out_closed', 3.7, 12.4, 0, -0.3, 0], ['in_closed', 3.7, 7.6, Math.PI, -0.45, 0], ['in_open', 3.0, 7.4, Math.PI - .3, -0.45, 1], ['low', 4.6, 8.4, Math.PI + .6, -0.7, 0]]) {
   await ev(`(()=>{const d=DBG.DOORS[${d}];d.open=${!!open};d.a=${open ? 'd.max||1.6' : 0}})()`); await ev(`DBG.tp(${x},${z},0,${yaw},${pit})`); await sleep(2500); await p.screenshot({ path: E + n + '.jpg', quality: 78 }) }
 await b.close() })();
