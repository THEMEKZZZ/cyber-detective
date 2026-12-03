const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => { const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required'] });
 const ctx = await b.newContext({ viewport: { width: 480, height: 270 }, permissions: ['microphone'] }); const p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGEERROR ' + e.message));
 await p.goto('http://localhost:8765/index.html'); await p.waitForFunction('window.READY', null, { timeout: 120000 }); await p.click('#mlist .mi'); await p.waitForTimeout(500);
 await p.evaluate('DBG.DOORS[6].lock=0;DBG.tp(11.9,7.1,1,0,0);enterHide()'); await p.waitForTimeout(500); await p.click('#mOk'); await p.waitForFunction('DBG.MIC.active', null, { timeout: 15000 });
 const out = []; for (let i = 0; i < 15; i++) { out.push(await p.evaluate('[AC.state, micDb().toFixed(1), DBG.MIC.lvl.toFixed(2), (DBG.MIC.stream.getAudioTracks()[0]||{}).readyState, (DBG.MIC.stream.getAudioTracks()[0]||{}).muted]')); await p.waitForTimeout(200) }
 console.log(JSON.stringify(out)); await b.close() })();
