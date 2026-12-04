// Targeted check: PC readability (no bloom), guide outline targets, and the "ช่วยเฉลย" help in case 01.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const ev = s => p.evaluate(s), sleep = ms => p.waitForTimeout(ms);
  const waitFor = async (s, t = 20000) => { const e = Date.now() + t; while (Date.now() < e) { if (await ev(s)) return true; await sleep(250) } return false };
  const click = async tag => { const ok = await ev(`(()=>{const h=HR.find(h=>h[5]===${JSON.stringify(tag)});if(!h)return false;const cx=h[0]+h[2]/2,cy=h[1]+h[3]/2;const pt=new THREE.Vector3((cx/800-.5)*SW,(.5-cy/600)*SH,0);scMain.localToWorld(pt);pt.project(cam);DBG.vc(pt.x,pt.y);return true})()`); if (!ok) return false; await sleep(700); await p.mouse.down(); await p.mouse.up(); await sleep(700); return true };
  const R = (n, ok, info = '') => console.log((ok ? 'PASS ' : 'FAIL ') + n + (info ? '  ' + info : ''));
  await p.goto((process.env.GAME_URL || 'http://localhost:8765/test/index.html')); await p.waitForFunction('window.READY', null, { timeout: 120000 });
  await ev("OPT.micMode='sim'"); await p.click('#mlist .mi'); await sleep(1500); await ev('finishIntro()'); await waitFor("S.st==='ENTER_HOUSE'", 30000); await sleep(3000);
  await ev("S.keyNote=1;S.key=1;DOORS[5].lock=0;go('START_CYBER_WORK')"); await sleep(1500);
  await ev('DBG.tp(1.6,7.75,1,0,-0.2)'); await sleep(1300); await p.keyboard.press('KeyE'); R('sit', await waitFor('DBG.S.pc && DBG.S.pcK>=1', 40000), await ev("JSON.stringify({st:S.st,mode:S.mode,ui:S.ui,hint:document.querySelector('#hint').innerText,P:[P.x.toFixed(2),P.z.toFixed(2),plLevel()]})"));
  await ev('DBG.S.pcView=1'); await sleep(2500);
  R('bloom off at PC', await ev('postM.uniforms.bl.value<.05'), await ev('postM.uniforms.bl.value.toFixed(2)'));
  const gt = () => ev('guideTarget()');
  R('guide -> mail app', (await gt()) === 'app:mail', await gt()); await p.screenshot({ path: 'pc_1.jpg', quality: 80 });
  await click('app:mail'); await sleep(500); R('guide -> Martha email', (await gt()) === 'mail:0', await gt()); await p.screenshot({ path: 'pc_2.jpg', quality: 80 });
  await click('mail:0'); await sleep(500); await click('< กลับ'); R('guide -> cases app', (await gt()) === 'app:cases', await gt());
  await click('app:cases'); R('guide -> start case', (await gt()) === 'เริ่มคดี >', await gt()); await click('เริ่มคดี >');
  R('in M02, no help yet', await ev("DBG.D.cs==='M02' && !HR.some(h=>h[5]==='ช่วยเฉลย')"));
  await click('คำใบ้ ?'); await click('คำใบ้ ?'); await ev('D.dirty=1'); await sleep(600);
  R('help after 2 hints', await ev("HR.some(h=>h[5]==='ช่วยเฉลย')")); await click('ช่วยเฉลย'); await sleep(300); await p.screenshot({ path: 'pc_3.jpg', quality: 80 });
  await click('ส่งผลการตรวจ'); R('M02 solved via help', await ev("!!S.done.M02"), await ev('DBG.D.cs'));
  // M06 by time: pretend 41 s passed
  await ev('D.csT0-=41000;D.dirty=1'); await sleep(600); R('help after 40 s (M06)', await ev("D.cs==='M06' && HR.some(h=>h[5]==='ช่วยเฉลย')"));
  await click('ช่วยเฉลย'); await click('ส่งผลการเปรียบเทียบ'); R('M06 solved', await ev('!!S.done.M06'));
  await ev('D.csT0-=41000;D.dirty=1'); await sleep(600); await click('ช่วยเฉลย'); await sleep(400); await p.screenshot({ path: 'pc_4.jpg', quality: 80 });
  const pairs = await ev('POST_OK.slice(0,2)'); for (const [a, c] of pairs) { await click('post:' + a); await click('post:' + c) }
  R('M07 solved after reveal', await ev('!!S.done.M07'));
  await ev('D.csT0-=41000;D.dirty=1'); await sleep(600); await click('ช่วยเฉลย'); await click('ยืนยันข้อสรุป'); R('V1 solved -> case 01 closed', await waitFor('!!S.done.C1', 5000));
  R('no errors', !errs.length, JSON.stringify(errs.slice(0, 3))); await b.close();
})();
