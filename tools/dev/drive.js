const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => { const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
 const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const ev = s => p.evaluate(s), sleep = t => p.waitForTimeout(t); const errs = []; p.on('pageerror', e => errs.push(e.message));
 await p.goto('http://localhost:8765/index.html'); await p.waitForFunction('window.READY', null, { timeout: 150000 }); await ev("OPT.micMode='sim'"); await p.click('#mlist .mi');
 const W = () => ev("JSON.stringify({t:INTRO.t.toFixed(1),ph:INTRO.phase,v:INTRO.view,spin:INTRO.car&&INTRO.car.userData.wheels?INTRO.car.userData.wheels[0].sp.rotation.z.toFixed(2):null,steer:INTRO.car&&INTRO.car.userData.wheels?INTRO.car.userData.wheels[0].st.rotation.y.toFixed(3):null})");
 for (const [t, n] of [[9000, 'd1'], [6000, 'd2']]) { await sleep(t); console.log(n, await W()); await p.screenshot({ path: `/tmp/c_${n}.jpg`, quality: 75 }) }
 await ev('finishIntro(false)'); for (const [t, n] of [[1500, 'x1'], [1500, 'x2']]) { await sleep(t); console.log(n, await ev("JSON.stringify({ph:INTRO.phase,door:INTRO.car.userData.door.rotation.y.toFixed(2)})")); await p.screenshot({ path: `/tmp/c_${n}.jpg`, quality: 75 }) }
 console.log('errs', errs.slice(0, 3)); await b.close() })();
