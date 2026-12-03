// Checkpoint -> caught -> Game Over -> retry from checkpoint -> clean state; and Game Over -> new game.
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 800, height: 450 } }); const errs = []; const res = (id, ok, info = '') => console.log(`${ok ? 'PASS' : 'FAIL'}  ${id}  ${info}`);
  p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  const ev = s => p.evaluate(s), sleep = t => p.waitForTimeout(t), waitFor = (s, t = 90000) => p.waitForFunction(s, null, { timeout: t, polling: 300 }).then(() => true).catch(() => false);
  await p.goto('http://localhost:8765/index.html'); await p.waitForFunction('window.READY', null, { timeout: 120000 });
  // a RETURN_TO_COMPUTER checkpoint as the director writes it (snapshot of a mid-game state)
  await p.waitForSelector('#mlist .mi'); await ev("OPT.micMode='sim'"); await p.click('#mlist .mi'); await sleep(1200); await ev('INTRO.t=99;finishIntro(true)'); await waitFor("DBG.S.mode==='play'");
  await ev("Object.assign(DBG.S,{key:1,keyNote:1,pz:9});DBG.DOORS[5].lock=0;DBG.S.done.M01='0:1';DBG.S.done.M02='0:2';for(const s of ['READ_FRIDGE_NOTE','FIND_GREY_COAT','COLLECT_KEY','UNLOCK_OFFICE','START_CYBER_WORK','PIZZA_MESSAGE','PIZZA_BREAK','RETURN_TO_WORK','SUSPICIOUS_EMAIL','CCTV_INVESTIGATION','INTRUDER_APPROACHING','POWER_FAILURE','INTRUDER_ENTERED','HIDE_FIRST_TIME','INTRUDER_SEARCHING','INTRUDER_DOWNSTAIRS']) DBG.S.st=s; go('RETURN_TO_COMPUTER', true); saveCheckpoint()");
  res('cp written', await ev("JSON.parse(localStorage.getItem('cd4cp')).st==='RETURN_TO_COMPUTER'"));
  await ev("restartFrom('cp')"); await p.waitForFunction('window.READY', null, { timeout: 120000 }); await sleep(1500); await p.click('#resume'); await sleep(2500);
  const r1 = await ev("JSON.stringify({mode:DBG.S.mode,st:DBG.S.st,power:DBG.S.power,ups:DBG.S.ups,ai:DBG.AI.st,ail:DBG.AI.l,key:DBG.S.key})"); res('load checkpoint -> RETURN_TO_COMPUTER, power out, UPS, he is downstairs', /"st":"RETURN_TO_COMPUTER"/.test(r1) && /"power":false/.test(r1) && /"ail":0/.test(r1), r1);
  // walk into his view downstairs
  await ev('DBG.tp(9.0,5.5,0,0,0); DBG.AI.x=9.0; DBG.AI.z=8.2; DBG.AI.l=0; DBG.AI.yaw=Math.PI; DBG.AI.path=[]; DBG.AI.wait=0;'); await ev('window.SIMSTEPS=6');
  res('he sees you, chases, catches -> Game Over screen', await waitFor("getComputedStyle(document.querySelector('#gameover')).display==='flex'", 120000) && await ev("DBG.S.mode==='dead'||DBG.AI.st==='GAME_OVER'"), await ev('DBG.AI.st'));
  await ev('window.SIMSTEPS=1'); await sleep(1500); await p.screenshot({ path: 'go_screen.jpg', quality: 70 });
  await p.click('#goCp'); await p.waitForFunction('window.READY', null, { timeout: 120000 }); await sleep(1500); await p.click('#resume'); await sleep(2500);
  const r2 = await ev("JSON.stringify({mode:DBG.S.mode,st:DBG.S.st,hidden:!!DBG.S.hidden,mic:DBG.MIC.active,ai:DBG.AI.st,sos:!!DBG.S.sosSent,obj:document.querySelector('#obj').innerText})");
  res('retry from checkpoint: clean RETURN_TO_COMPUTER state', /"st":"RETURN_TO_COMPUTER"/.test(r2) && /"hidden":false/.test(r2) && /"sos":false/.test(r2) && /"mode":"play"/.test(r2), r2);
  await ev('DBG.tp(9.0,5.5,0,0,0); DBG.AI.x=9.0; DBG.AI.z=8.2; DBG.AI.l=0; DBG.AI.yaw=Math.PI; DBG.AI.path=[]; DBG.AI.wait=0; window.SIMSTEPS=6');
  await await waitFor("getComputedStyle(document.querySelector('#gameover')).display==='flex'", 120000); await p.click('#goNew'); await p.waitForFunction('window.READY', null, { timeout: 120000 }); await sleep(1500); await p.click('#resume'); await sleep(2500);
  res('Game Over -> new game restarts from the intro', await waitFor("DBG.S.mode==='intro'", 30000), await ev('DBG.S.mode+" "+DBG.S.st'));
  console.log('errors', JSON.stringify(errs)); await b.close() })();
