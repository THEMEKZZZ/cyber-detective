const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 800, height: 450 } }); const errs = []; p.on('pageerror', e => errs.push(e.message)); const ev = s => p.evaluate(s), sleep = ms => p.waitForTimeout(ms);
  await p.goto((process.env.GAME_URL || 'http://localhost:8765/test/index.html')); await p.waitForFunction('window.READY', null, { timeout: 120000 });
  await ev("OPT.micMode='sim'"); await p.click('#mlist .mi'); await sleep(1500); await ev('finishIntro()'); await p.waitForFunction("S.st==='ENTER_HOUSE'", null, { timeout: 30000 }); await sleep(2500);
  await ev("[P.x,P.z]=hideAt(1.1);PY=FY[1];S.hidden=1;S.hideSpot='ward';S.hideAnim=1;AI.visible=NPC.root.visible=true;AI.l=1;AI.x=3.4;AI.z=2.6;AI.y=FY[1];aiSet('SEARCHING');AI.path=[];AI.wait=5;AI.searchMode=0");
  console.log('room ai/player', await ev("roomAt(1,AI.x,AI.z)+' / '+roomAt(1,P.x,P.z)"));
  await sleep(1500); console.log('quiet: mode', await ev('S.mode'), 'loudT', await ev('(S.loudT||0).toFixed(2)'));
  for (let i = 0; i < 30; i++) { await ev('simMouse=900'); await sleep(100) } console.log('after 3s loud: warn', await ev('S.heardWarn'), 'coming', await ev('S.comingT'), 'sub', await ev("document.querySelector('#sub').innerText"));
  for (let i = 0; i < 60 && (await ev('S.mode')) === 'play'; i++) await sleep(250);
  await sleep(2500); await p.screenshot({ path: 'noise_jumpscare.jpg', quality: 80 }); console.log('final mode', await ev('S.mode'), 'go', await ev("document.querySelector('#goReason').innerText"), 'errors', JSON.stringify(errs.slice(0, 3))); await b.close();
})();
