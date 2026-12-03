const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => { const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
 const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const ev = s => p.evaluate(s), sleep = t => p.waitForTimeout(t); const errs = []; p.on('pageerror', e => errs.push(e.message));
 await p.goto('http://localhost:8765/index.html'); await p.waitForFunction('window.READY', null, { timeout: 150000 }); await ev("OPT.micMode='sim'"); await p.click('#mlist .mi');
 await ev("INTRO.t=40;INTRO.chatDone=1"); await p.waitForFunction('INTRO.phase===2', null, { timeout: 400000 }); await sleep(700); await p.screenshot({ path: '/tmp/c_ph1.jpg' }); await sleep(900); await p.screenshot({ path: '/tmp/c_ph1b.jpg' });
 await p.keyboard.press('KeyE'); await sleep(4500); await p.screenshot({ path: '/tmp/c_ph2.jpg' }); console.log(await ev("document.querySelector('#call').className+' | '+document.querySelector('#call .cs').textContent"));
 await p.waitForFunction('INTRO.phase===4', null, { timeout: 600000 }); await sleep(600); await p.screenshot({ path: '/tmp/c_ph3.jpg' }); console.log(await ev("document.querySelector('#call').className+' | '+document.querySelector('#call .cs').textContent"));
 await sleep(2600); console.log(await ev("document.querySelector('#call').className")); console.log('errs', errs.slice(0, 3)); await b.close() })();
