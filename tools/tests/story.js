// Story playthrough: intro -> ending -> restart, plus checkpoint/game-over/restart path. Real key/mouse input for interactions;
// teleports replace walking between rooms; SIMSTEPS fast-forwards simulation time (AI walking, timers) because SwiftShader runs ~1 fps.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 800, height: 450 } }); const R = [], errs = [];
  const res = (id, ok, info = '') => { const l = `${ok ? 'PASS' : 'FAIL'}  ${id}  ${info}`; R.push(l); console.log(l) };
  p.on('pageerror', e => errs.push('PAGEERROR ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/404|TUNNEL|ERR_/.test(m.text())) errs.push('ERR ' + m.text()) });
  const ev = s => p.evaluate(s), sleep = t => p.waitForTimeout(t), waitFor = (s, t = 90000) => p.waitForFunction(s, null, { timeout: t, polling: 300 }).then(() => true).catch(() => false);
  const shot = n => p.screenshot({ path: `st_${n}.jpg`, quality: 70 }), st = () => ev('DBG.S.st'), obj = () => ev("document.querySelector('#obj').innerText.replace(/\\n/g,' | ')");
  const click = async (tag, which = 1) => { const ok = await ev(`(()=>{const L=${which === 1 ? 'HR' : 'CHR'};const h=L.find(h=>h[5]===${JSON.stringify(tag)}||(typeof h[5]==='string'&&h[5].includes(${JSON.stringify(tag)})));if(!h)return false;const W=${which === 1 ? 800 : 512},H=${which === 1 ? 600 : 384};const cx=h[0]+h[2]/2,cy=h[1]+h[3]/2;const s=${which === 1 ? 'scMain' : 'scCam'};const pt=new THREE.Vector3((cx/W-.5)*SW,(.5-cy/H)*SH,0);s.localToWorld(pt);pt.project(cam);DBG.vc(pt.x,pt.y);return true})()`); if (!ok) return false; await sleep(700); await p.mouse.down(); await p.mouse.up(); await sleep(600); return true };
  const focus = async w => { await ev(`DBG.S.pcView=${w}`); await waitFor('DBG.S.pcK>=1'); await sleep(1200) };
  const pressE = async (x, z, l, yaw, pitch) => { if (x !== undefined) await ev(`DBG.tp(${x},${z},${l},${yaw},${pitch})`); await sleep(1300); const lab = await ev('DBG.near()'); await p.keyboard.press('KeyE'); await sleep(700); return lab };
  const aim = async lab => ev(`(()=>{const it=DBG.IT.find(i=>{try{return i.lab()===${JSON.stringify(lab)}}catch(e){return false}});if(!it)return 0;const dx=it.x-DBG.P.x,dz=it.z-DBG.P.z,dy=it.y-(DBG.PY+1.62);DBG.P.yaw=Math.atan2(-dx,-dz);DBG.P.pitch=Math.atan2(dy,Math.hypot(dx,dz));return 1})()`);
  const ffq = tag => ev(`DBG.S.q.forEach(e=>{if(!${JSON.stringify(tag)}||e.tag===${JSON.stringify(tag)})e.t=DBG.S.t})`);
  const sit = async () => { await ev('DBG.tp(1.6,7.75,1,0,-0.2)'); await sleep(1300); await p.keyboard.press('KeyE'); return waitFor('DBG.S.pc && DBG.S.pcK>=1', 40000) };
  const stand = async () => { await ev('DBG.S.pcView=0'); await p.keyboard.press('KeyQ'); await waitFor('!DBG.S.pc && DBG.S.pcK<=0.01', 30000); await sleep(400) };
  const SPOIL = /ผู้บุกรุก|ซ่อน|ตำรวจ|ไฟดับ|ฉุกเฉิน|โจร/;
  const objLog = []; const noteObj = async tag => { const o = await obj(); objLog.push(tag + ': ' + o); return o };
  await p.goto(process.env.GAME_URL || 'http://localhost:8765/play/index.html'); await p.waitForFunction('window.READY', null, { timeout: 120000 }); await p.waitForSelector('#mlist .mi');
  await ev("OPT.micMode='sim'"); await p.click('#mlist .mi'); await sleep(1500);
  // 1-3 intro
  res('01 new game starts the driving cinematic', await ev("DBG.S.mode==='intro' && INTRO.phase===0"));
  await ev('INTRO.t=25.4'); await waitFor('INTRO.phase===1 && !!INTRO.chat'); await sleep(1500); await shot('00_chat'); let picks = 0;
  for (let k = 0; k < 12 && !(await ev('!!INTRO.chatDone')); k++) { await waitFor('INTRO.chatDone || INTRO.chat.picking', 40000); if (await ev('!INTRO.chatDone')) { await p.keyboard.press(k % 2 ? 'Digit2' : 'Digit1'); picks++; await sleep(600) } }
  res('01b parked: texting Mom and Jake first (replies picked with keys 1/2)', picks === 4 && await ev('S.msgs.mom.filter(m=>m.from==="me").length===2 && S.msgs.jake.filter(m=>!m.old&&m.from==="me").length===2'), picks + ' replies');
  await waitFor('INTRO.phase===2'); await shot('01_call'); res('02 phone rings with incoming-call UI', await ev("document.querySelector('#call').innerText.includes('ริชาร์ด')"));
  await p.keyboard.press('KeyE'); await sleep(800); res('03 call answered, dialogue subtitles', await waitFor("INTRO.phase===3 && document.querySelector('#sub').textContent.includes('ริชาร์ด')", 20000), await ev("document.querySelector('#sub').textContent"));
  const lines = []; for (let i = 0; i < 9 && await ev('INTRO.phase===3'); i++) { lines.push(await ev("document.querySelector('#sub').textContent")); await ev('INTRO.lineT=0'); await sleep(1200) }
  res('04 dialogue covers job / instructions / computer / fridge note', ['กะดึก', 'คอมพิวเตอร์', 'ตู้เย็น', 'ทำตาม'].every(k => lines.join(' ').includes(k)), lines.length + ' lines');
  await waitFor("document.querySelector('#hint').textContent==='[E] ลงจากรถ'", 20000); await p.keyboard.press('KeyE'); await waitFor("DBG.S.mode==='play'", 20000); await sleep(1500);
  res('05 out of the car in normal control, first objective only', (await st()) === 'ENTER_HOUSE' && (await noteObj('ENTER')).includes('เข้าไปในบ้าน'), await obj());
  // 6-12 house start
  await ev('DBG.tp(3.7,8.6,0,0,0)'); await waitFor("DBG.S.st==='READ_FRIDGE_NOTE'"); await sleep(3500); res('06 entering the house -> read the fridge note', (await noteObj('NOTE')).includes('โน้ตบนตู้เย็น'), await obj());
  const nl = await pressE(11.4, 6.45, 0, -1.57, 0.05); await sleep(1200); res('07 [E] อ่านโน้ตของริชาร์ด opens the 3D note inspector', nl === '[E] อ่านโน้ตของริชาร์ด' && await ev("DBG.S.ui==='insp'"), nl + ' ui=' + await ev('DBG.S.ui')); await p.mouse.move(480,270); await p.mouse.down(); await p.mouse.move(640,270,{steps:6}); await p.mouse.up(); await sleep(500); await shot('07_note');
  await p.keyboard.press('Escape'); await sleep(900); await ev('DBG.S.paused=false;document.querySelector("#pause").style.display="none"');
  res('08 note closed -> find the grey coat', await waitFor("DBG.S.st==='FIND_GREY_COAT'"), await obj()); await sleep(3000); await noteObj('COAT');
  res('09 checkpoint saved at FIND_GREY_COAT', await ev("JSON.parse(localStorage.getItem('cd4cp')).st==='FIND_GREY_COAT'"));
  const wl = await pressE(1.9, 0.78, 1, 1.57, -0.1); await sleep(1500); res('10 wardrobe opens', wl === '[E] เปิดตู้เสื้อผ้า', wl);
  await aim('[E] เก็บกุญแจ'); const cl = await pressE(); res('11 grey coat -> office key', cl === '[E] เก็บกุญแจ' && await ev('DBG.S.key===1'), cl); res('11b key opens the 360° inspection', await ev("DBG.S.ui==='insp'")); await shot('11_inspect'); await p.keyboard.press('KeyE'); await sleep(800);
  await ev('window.SIMSTEPS=8'); await waitFor("DBG.S.st==='UNLOCK_OFFICE'"); await ev('window.SIMSTEPS=1'); await sleep(3000); await noteObj('UNLOCK');
  const ol = await pressE(3.445, 5.2, 1, Math.PI, 0); res('12 office unlocked with the key', ol === '[E] ใช้กุญแจไขประตู' && await waitFor("DBG.S.st==='START_CYBER_WORK'"), ol);
  // 13-16 cyber work
  await sleep(3000); await noteObj('WORK'); res('13 sit at the computer', await sit());
  await focus(1); await click('app:mail'); await click('mail:0'); await sleep(600); await click('< กลับ'); await click('X');
  await sleep(1500); res('14 objective advances to case work after Marta mail', (await noteObj('CASES')).includes('คดี 01'), await obj());
  await click('app:cases'); await sleep(800); await shot('14_caselist'); await click('เริ่มคดี >'); await sleep(800); await shot('14_c1_step1');
  for (const i of [1, 3, 5]) await click('prof:' + i); await click('ส่งผลการตรวจ'); const c1a = await ev('DBG.D.cs');
  for (const i of [1, 2, 4]) await click('cmp:' + i); await click('ส่งผลการเปรียบเทียบ'); await sleep(2500);
  for (const i of [0, 2, 4, 5]) await click('post:' + i); await sleep(800); const c1c = await ev('DBG.D.cs'); await shot('14_c1_v1');
  await ev("window.__ntf=[];new MutationObserver(()=>document.querySelectorAll('#ntf .nt').forEach(n=>{const t=n.innerText.replace(/\\n/g,' ');if(!__ntf.includes(t))__ntf.push(t)})).observe(document.querySelector('#ntf'),{childList:true,subtree:true})"); await click('V1:2'); await click('ยืนยันข้อสรุป'); const wrongV = await ev('!DBG.S.done.V1'); await click('V1:0'); await click('ยืนยันข้อสรุป');
  res('15 case 01 (4 steps) solved through the Cyber Detective UI; step list advances by itself', await ev('!!(DBG.S.done.M02&&DBG.S.done.M06&&DBG.S.done.M07&&DBG.S.done.V1&&DBG.S.done.C1)') && c1a === 'M06' && c1c === 'V1' && wrongV, 'after M02 -> ' + c1a + ', after M07 -> ' + c1c + ', wrong verdict rejected=' + wrongV);
  const tC1 = await ev('DBG.S.t'); res('15b objective moves on as soon as case 01 closes (no timer)', await waitFor("DBG.S.st==='PIZZA_MESSAGE'||DBG.S.st==='PIZZA_BREAK'", 15000), 'sim s after close: ' + ((await ev('DBG.S.t')) - tC1).toFixed(1));
  await waitFor("__ntf.some(t=>t.includes('ริชาร์ด'))", 15000); await shot('16_msg');
  res('16 employer message arrives as a notification toast -> pizza objective', await ev("__ntf.some(t=>t.includes('ริชาร์ด')&&t.includes('พิซซ่า'))") && await waitFor("DBG.S.st==='PIZZA_BREAK'", 20000) && await waitFor("document.querySelector('#obj').innerText.includes('พิซซ่า')", 15000) && (await noteObj('PIZZA')).includes('พิซซ่า'), await ev("__ntf.join(' || ')"));
  // 17-23 pizza flow (12 interactions, none skippable)
  await stand(); await click('X').catch(() => { });
  await ev('KIT.open=false'); const f1 = await pressE(11.2, 6.6, 0, -1.57, -0.55); await sleep(1500);
  await ev('DBG.tp(11.4,6.35,0,-1.57,-0.7)'); await sleep(1200); const f2 = await pressE(); await sleep(600); if (await ev("DBG.S.ui==='insp'")) { await p.keyboard.press('KeyE'); await sleep(700) } res('17 fridge opened, pizza box taken', f1 === '[E] เปิดตู้เย็น' && f2.includes("หยิบกล่องพิซซ่า") && await ev('DBG.S.pz===3'), f1 + ' / ' + f2);
  await ev('DBG.tp(11.2,6.6,0,-1.57,-0.55)'); await sleep(900); await aim('[E] ปิดตู้เย็น'); await pressE();
  const mw = []; await ev('DBG.tp(9.9,8.6,0,0,-0.35)'); for (let i = 0; i < 3; i++) { await aim(await ev("(()=>{const it=DBG.IT.find(i=>i.x===9.9&&i.l===0);return it.lab()})()")); mw.push(await pressE()) }
  res('18 microwave: open, put pizza in, close', await ev('DBG.S.pz===4') && !(await ev('KIT.mw.open')), mw.join(' / '));
  mw.push(await pressE()); res('19 start heating', await ev('DBG.S.pz===5'), mw[3]); res('19b obj shows waiting step', (await noteObj('HEAT')).includes('รอ'), await obj());
  await ev('KIT.mw.t=0.2'); await waitFor('DBG.S.pz===6'); mw.push(await pressE()); mw.push(await pressE()); res('20 open + take hot pizza', await ev('DBG.S.pz===7'), mw.slice(4).join(' / '));
  const tb = await pressE(9.4, 6.4, 0, 0, -0.45); res('21 sit at the kitchen table to eat', tb === '[E] นั่งกินพิซซ่าที่โต๊ะ' && await ev('DBG.S.pz===8'), tb); await sleep(1500); await shot('21_eat');
  const vis = () => ev('KIT.slices.filter(w=>w.visible).length'); const v0 = await vis(), seenN = []; await ev('window.SIMSTEPS=3');
  for (let k = 0; k < 3; k++) { await p.keyboard.down('KeyE'); await waitFor(`DBG.S.eat.n>=${k + 1}`, 60000); if (k === 0) await shot('21_eat_ring'); await p.keyboard.up('KeyE'); await waitFor('DBG.S.eat.anim<=0', 30000); seenN.push(await vis()) }
  await ev('window.SIMSTEPS=1'); await shot('21_eat_after3');
  res('21b hold E fills the ring; each full turn eats one slice and the slice leaves the plate', v0 === 6 && seenN.join() === '5,4,3', v0 + ' -> ' + seenN.join(','));
  const stayed = await ev('DBG.S.seated===1'); await p.keyboard.press('Space'); await sleep(1500);
  res('21c Space stands up only after the slices are eaten', stayed && await ev('!DBG.S.seated && DBG.S.pz===9'));
  res('22 eating finishes -> return to work objective', await waitFor("DBG.S.st==='RETURN_TO_WORK'", 40000) && await waitFor("document.querySelector('#obj').innerText.includes('กลับไปทำงานที่คอมพิวเตอร์')", 20000), await obj());
  res('23 photo of you eating was taken (live render)', await ev("!!PHOTO.up2 && PHOTO.up2.width===320"));
  // 24-27 suspicious email, uploads, CCTV
  await sit(); await waitFor("DBG.S.st==='SUSPICIOUS_EMAIL'"); await ffq('mail'); await waitFor('DBG.S.mailOn.sus'); await sleep(1500);
  await focus(1); await click('app:mail'); await click('mail:5'); await click('< กลับ'); await click('mail:6'); await sleep(1200); await shot('24_mailphoto');
  res('24 two new mails, one with a photo of the house taken from across the street', await ev('DBG.S.read[5] && DBG.S.read[6] && !!PHOTO.mail'));
  await click('< กลับ'); await click('X'); res('24b -> report the photo to Richard (objective)', await waitFor("DBG.S.st==='REPORT_EMPLOYER'", 15000) && (await obj()).includes('รายงานริชาร์ด'), await obj());
  await p.keyboard.press('KeyP'); await sleep(800); await ev("PH.thread='richard';PH.scroll=0;phoneDraw()"); await sleep(500); await p.keyboard.press('Digit1'); await sleep(1500); await shot('24c_report');
  const sentImg = await ev("!!DBG.S.msgs.richard.slice(-1)[0].img"); await ev('window.SIMSTEPS=4'); const rich = await waitFor("DBG.S.msgs.richard.slice(-1)[0].t.includes('ขึ้นเครื่อง')", 60000); await waitFor("!!PH.replies.jake && PH.replies.jake[0][0]==='เล่าให้เจคฟัง'", 30000); await ev('window.SIMSTEPS=1'); await shot('24d_richard');
  res('24c photo sent to Richard; he says it is probably someone nearby and boards his flight', sentImg && rich && (await ev("DBG.S.msgs.richard.slice(-1)[0].t")).includes('คนแถวนั้น'), await ev("DBG.S.msgs.richard.slice(-1)[0].t.slice(0,60)"));
  await ev("PH.thread='jake';PH.scroll=0;phoneDraw()"); await sleep(500); await p.keyboard.press('Digit1'); await ev('window.SIMSTEPS=4'); const jk = await waitFor("DBG.S.msgs.jake.slice(-1)[0].t.includes('ที่ซ่อน')", 60000); await ev('window.SIMSTEPS=1'); await sleep(1000); await shot('24e_jake');
  res('24d Jake advises: lock up, do not confront, hide (wardrobe / under the bed), press SOS', jk && /SOS/.test(await ev("DBG.S.msgs.jake.slice(-1)[0].t")), (await ev("DBG.S.msgs.jake.slice(-1)[0].t")).slice(0, 80)); await p.keyboard.press('KeyP'); await sleep(600);
  await waitFor("DBG.S.st==='CCTV_INVESTIGATION'"); await ffq('up'); await waitFor('DBG.S.uploads'); await sleep(1500);
  await click('app:files'); await sleep(800); await shot('25_folder'); await click('CAM1_000312.jpg'); await sleep(1200); await shot('25_up1'); await click('< กลับ'); await click('IMG_2231.jpg'); await sleep(1200); await shot('25_up2'); await click('< กลับ'); await click('X');
  res('25 unexpected Camera Uploads folder: CCTV screenshot + backyard photo opened', await ev('DBG.S.upSeen.up1 && DBG.S.upSeen.up2'), await obj());
  await focus(2); const camsBefore = await ev('CHR.filter(h=>/^cam/.test(h[5])).map(h=>h[5]).join(",")');
  for (const c of [1, 5, 6, 8, 9]) { await click('cam' + c, 2); await sleep(1500); if (c === 8 || c === 9 || c === 6) await shot('26_cam' + c) }
  res('26 11 CCTV views incl. stairs (CAM 7 hidden) + 5 exterior cams checked', camsBefore.split(',').length === 11 && !camsBefore.includes('cam7,'), camsBefore);
  res('27 -> intruder approaching (checkpoint)', await waitFor("DBG.S.st==='INTRUDER_APPROACHING'") && await ev("JSON.parse(localStorage.getItem('cd4cp')).st==='INTRUDER_APPROACHING'"));
  res('27b objectives before this point never mentioned the threat', !objLog.some(o => SPOIL.test(o)), objLog.filter(o => SPOIL.test(o)).join(' || '));
  await focus(2); await click('cam2', 2); await ev('window.SIMSTEPS=6'); await waitFor('DBG.AI.lurk===1 && DBG.AI.node==="lurk_a"', 60000); await ev('window.SIMSTEPS=1'); await click('cam1', 2); await sleep(700); await shot('27_cam1_lurk'); res('27c he sneaks in and lurks across the street, seen on CAM 1', await ev('DBG.AI.visible && DBG.AI.st==="OBSERVING" && DBG.AI.lurk===1 && DBG.AI.node==="lurk_a"'));
  await ev('window.SIMSTEPS=12'); await ffq('walk'); const lurkSeen = new Set(R.some(l => l.startsWith('PASS  27c')) ? ['lurk_a'] : []), motionCams = new Set();
  await ev('window.SIMSTEPS=12'); for (let i = 0; i < 160 && (await ev('DBG.S.apPh')) !== 'gone'; i++) { const m = await ev('[DBG.S.motion&&DBG.S.motion.cam, DBG.S.apPh==="lurk"&&!DBG.S.lurkMove&&DBG.AI.act&&DBG.AI.node]'); if (m[0] !== null && m[0] !== false) motionCams.add(m[0]); if (m[1] && !lurkSeen.has(m[1])) { lurkSeen.add(m[1]); const cn = { lurk_a: 'cam1', porch: 'cam6', lurk_b: 'cam8', lurk_s: 'cam5', lurk_c: 'cam9' }[m[1]]; await ev('window.SIMSTEPS=1'); await click(cn, 2); await sleep(2000); if (m[1] !== 'lurk_a') await shot('28_' + m[1]); await ev('window.SIMSTEPS=12') } await sleep(500) }
  res('28 he walks camera to camera: 5 purposeful stops, each on a different exterior camera', ['lurk_a', 'porch', 'lurk_b', 'lurk_s', 'lurk_c'].every(n => lurkSeen.has(n)) && motionCams.size >= 2, [...lurkSeen].join(',') + ' cams ' + [...motionCams].join(','));
  await ev('window.SIMSTEPS=1'); await sleep(1500); res('28b he leaves; objective: keep working (no power cut yet)', (await ev('DBG.S.apPh')) === 'gone' && (await obj()).includes('ทำงานต่อ') && await ev('DBG.S.power'), await obj());
  await sleep(4000); res('28c still no power cut while you have not done more work', await ev('DBG.S.power && DBG.S.apPh==="gone"'));
  await focus(1); await click('app:mail'); for (const [i, v] of [[1, 'เป็นฟิชชิง'], [2, 'เป็นฟิชชิง']]) { await click('mail:' + i); await click(v); await click('< กลับ') } await click('X');
  res('28d two more pieces of work done -> he comes back for the meter', await waitFor("DBG.S.apPh==='cut'", 30000), await obj());
  await ev('window.SIMSTEPS=12');
  res('29 power failure; computer stays on via UPS', await waitFor("DBG.S.st==='POWER_FAILURE'", 60000) && await ev('!DBG.S.power && DBG.S.pc'), await st());
  await ev('window.SIMSTEPS=1'); await focus(2); await sleep(2000); await shot('29_ups'); res('29b objective: first take the torch from the desk drawer', (await obj()).includes('ไฟฉาย') && (await obj()).includes('ลิ้นชัก'), await obj());
  await stand(); res('29c storeroom door is closed when the power goes', await ev('!DOORS[1].open')); const dl = await pressE(0.8, 7.5, 1, 0, -0.75); await sleep(900); const tl = await pressE(0.8, 7.5, 1, 0, -0.75); res('29d torch taken from the desk drawer', dl === '[E] เปิดลิ้นชักโต๊ะ' && tl === '[E] หยิบไฟฉาย' && await ev('DBG.S.hasTorch===1'), dl + ' / ' + tl); await shot('29d_drawer'); res('29e objective then: repair the breaker panel downstairs', (await obj()).includes('ซ่อมแผงไฟ'), await obj());
  const pl = await pressE(5.0, 2.08, 0, -1.57, -0.1); res('30 breaker panel opens the wiring repair', pl === '[E] เปิดแผงไฟหลักเพื่อซ่อม' && await ev("DBG.S.ui==='wire'"), pl);
  const box = await p.locator('#wc').boundingBox(), sx = v => box.x + v / 640 * box.width, sy = v => box.y + v / 400 * box.height, W = await ev('__wirePos()');
  for (let i = 0; i < 5; i++) { await p.mouse.move(sx(W[i][0][0]), sy(W[i][0][1])); await p.mouse.down(); await p.mouse.move(sx(W[i][1][0]), sy(W[i][1][1]), { steps: 6 }); await p.mouse.up(); await sleep(250) }
  await shot('30_wires'); await p.click('#wlever'); await waitFor('DBG.S.power===true', 20000); if (await ev('DBG.S.paused')) { await p.mouse.click(400, 225); await sleep(800) } await ev('DBG.S.paused=false;document.querySelector("#pause").style.display="none"');
  res('30b all wires + lever -> power back -> objective: back to work upstairs', await waitFor("DBG.S.st==='BACK_TO_WORK' || document.querySelector('#obj').innerText.includes('กลับขึ้นไปทำงาน')", 120000) && (await ev('DBG.S.st')) === 'BACK_TO_WORK', await obj());
  await ev('window.SIMSTEPS=4'); const wph = await waitFor("DBG.S.msgs.unknown.some(m=>m.img)", 60000); await ev('window.SIMSTEPS=1'); await p.keyboard.press('KeyP'); await sleep(700); await ev("PH.thread='unknown';PH.scroll=0;phoneDraw()"); await sleep(900); await shot('30b_windowphoto'); await p.keyboard.press('KeyP'); await sleep(500);
  res('30b1 a photo of you fixing the panel, taken through the storeroom window, arrives on your phone', wph);
  await p.keyboard.press('KeyF'); await sleep(700); res('30b2 flashlight works in the dark (F)', await ev('DBG.S.flash && fl.visible && fl.intensity>0')); await p.keyboard.press('KeyF');
  const kl = await pressE(5.25, 1.35, 0, -1.57, 0); res('30c back-room key on the hook beside the panel', kl === '[E] หยิบกุญแจที่แขวนไว้' && await ev('DBG.S.backKey===1'), kl); if (await ev("DBG.S.ui==='insp'")) { await p.keyboard.press('KeyE'); await sleep(700) }
  if (await ev('DBG.S.paused')) { await p.mouse.click(400, 225); await sleep(800) } await ev('DBG.S.paused=false;document.querySelector("#pause").style.display="none"'); if (await ev("DBG.S.ui==='phone'")) { await p.keyboard.press('KeyP'); await sleep(500) } if (await ev("DBG.S.ui==='insp'")) { await p.keyboard.press('Escape'); await sleep(500) } console.log('pre-sit', await ev("JSON.stringify({ui:DBG.S.ui,paused:DBG.S.paused,hidden:DBG.S.hidden,seated:DBG.S.seated,lock:!!document.pointerLockElement})")); const sat = await sit(); console.log('post-sit', await ev("JSON.stringify({near:DBG.near(),ui:DBG.S.ui,pc:DBG.S.pc,P:[DBG.P.x,DBG.P.z],l:plLevel()})")); await ev('window.SIMSTEPS=6'); const cut2 = await waitFor("DBG.S.st==='INTRUDER_ENTERED'", 180000); await ev('window.SIMSTEPS=1'); res('30c2 back at the PC, work starts -> before it is done the power is cut again', await ev('DBG.S.pc') && cut2, await st());
  await ffq('cut'); await waitFor('DBG.S.mainCut'); await ffq('enter'); await waitFor('DBG.S.forceCam'); await sleep(1500);
  res('30c2 power cut: forced to watch CCTV (camera wall, no lock-pick line yet)', await ev("DBG.S.pc && DBG.S.pcView===2 && !DBG.S.pickHeard"), await ev("JSON.stringify({pc:DBG.S.pc,v:DBG.S.pcView,sel:DBG.S.sel,pick:DBG.S.pickHeard})"));
  await p.keyboard.press('KeyQ'); await sleep(600); res('30c2b Q cannot leave the camera while he walks to the door', await ev("DBG.S.pc && DBG.S.pcView===2"));
  await ev('window.SIMSTEPS=6'); await sleep(2500); await ev('window.SIMSTEPS=1'); await sleep(1200); await shot('30c_cctv_walk'); const camW = await ev('DBG.S.sel');
  await ev('window.SIMSTEPS=15'); await waitFor('DBG.S.pickHeard===1', 90000); await ev('window.SIMSTEPS=1'); await sleep(1500); await shot('30c_cctv_door');
  res('30c2c camera follows him to the front door, lock picking starts only when he is there', await ev("DBG.S.sel===5 && Math.hypot(DBG.AI.x-DOORS[0].x,DBG.AI.z-DOORS[0].z)<2.5"), 'cam during walk ' + camW + ' / at door ' + await ev('DBG.S.sel'));
  await ffq('self'); await waitFor('!DBG.S.forceCam'); await sleep(1200); await shot('30d_selftalk'); res('30c3 lock being picked + inner voice: hide, then control returns', await ev("DBG.S.pickHeard===1 && !DBG.S.forceCam") && (await ev("document.querySelector('#sub').innerText")).includes('ซ่อน'), await ev("document.querySelector('#sub').innerText")); await stand();
  res('30d he cuts the main line; objective: hide', (await obj()).includes('ซ่อนตัว') && !(await ev('DBG.S.power')), await obj());
  res('30e panel can no longer be repaired', (await ev('DBG.IT.find(i=>{try{return i.lab().includes("แผงไฟหลัก")}catch(e){return false}}).lab()')).includes('ถูกตัด'));
  const hl = await pressE(1.9, 0.78, 1, 1.57, 0); await waitFor('DBG.S.hidden'); res('31 hide in the wardrobe (first time)', hl === '[E] ซ่อนในตู้เสื้อผ้า' && await ev('DBG.S.hidden'), hl);
  await ev('window.SIMSTEPS=15'); res('32 he enters and searches upstairs/bedroom first', await waitFor("DBG.S.st==='INTRUDER_SEARCHING'", 60000));
  await ev(`(()=>{const A=DBG.AI;let v=A.node;window.__aiv=[v];Object.defineProperty(A,'node',{get(){return v},set(x){v=x;window.__aiv.push(x)},configurable:true})})()`); const visited = new Set(); let dead = false; for (let i = 0; i < 120; i++) { const s = await ev('[DBG.AI.node,DBG.S.st,DBG.S.mode,DBG.AI.st]'); visited.add(s[0]); if (s[2] === 'dead') { dead = true; break } if (s[1] === 'RETURN_TO_COMPUTER') break; if (s[0] === 'bedA' && !visited.has('shotA')) { visited.add('shotA'); await ev('window.SIMSTEPS=1'); await sleep(2500); await shot('32_from_wardrobe'); await ev('window.SIMSTEPS=15') } await sleep(700) }
  await ev('window.SIMSTEPS=1'); (await ev('window.__aiv')).forEach(n => visited.add(n)); res('33 he searched bedroom + wardrobe, then went downstairs', !dead && ['comp', 'bedA', 'ward'].every(n => visited.has(n)) && (await st()) === 'RETURN_TO_COMPUTER', [...visited].join(',') + ' dead=' + dead);
  res('33b first hide: only two searches upstairs (computer room, bedroom/wardrobe), not the other bedrooms', !['bedB', 'bedC', 'hall_e'].some(n => visited.has(n)), [...visited].join(','));
  if (dead) { console.log(R.join('\n')); console.log('errs', errs); await b.close(); return }
  res('34 checkpoint at RETURN_TO_COMPUTER', await ev("JSON.parse(localStorage.getItem('cd4cp')).st==='RETURN_TO_COMPUTER'"));
  await p.keyboard.press('KeyE'); await sleep(1200); res('35 leave the wardrobe', !(await ev('DBG.S.hidden')));
  res('36 sit at the computer (UPS) -> emergency objective', await sit() && await waitFor("DBG.S.st==='EMERGENCY_SIGNAL'"), await obj());
  await focus(1); await click('app:sos'); await sleep(800); await click('ยืนยัน'); await click('ยืนยัน'); await shot('37_sos');
  const holdOk = await ev(`(()=>{const h=HR.find(h=>h[5]==='sos:hold');if(!h)return false;const cx=h[0]+h[2]/2,cy=h[1]+h[3]/2;const pt=new THREE.Vector3((cx/800-.5)*SW,(.5-cy/600)*SH,0);scMain.localToWorld(pt);pt.project(cam);DBG.vc(pt.x,pt.y);return true})()`);
  await sleep(800); await p.mouse.down(); await sleep(2500); const partial = await ev('DBG.D.sosHold'); await p.mouse.up(); await sleep(1200); const after = await ev('DBG.D.sosHold');
  res('37 SOS: releasing early does not send (hold required)', holdOk && partial > 0 && !(await ev('DBG.S.sosSent')), `held ${partial && partial.toFixed(2)} -> released ${after && after.toFixed(2)}`);
  await p.mouse.down(); await ev('window.SIMSTEPS=6'); res('38 holding 3 s sends the signal + confirmation', await waitFor('!!DBG.S.sosSent', 60000)); await p.mouse.up(); await ev('window.SIMSTEPS=1'); await sleep(1200); await shot('38_sent');
  res('39 objective: rush back to the wardrobe', await waitFor("DBG.S.st==='HIDE_SECOND_TIME'") && await waitFor("document.querySelector('#obj').innerText.includes('ใต้เตียง')", 15000), await obj());
  await stand(); const wl2 = await pressE(1.9, 0.78, 1, 1.57, 0); res('40 wardrobe refused this time (he will come back to check it)', !(await ev('DBG.S.hidden')) && wl2 !== null, wl2 + ' -> still not hidden');
  const bl = await pressE(2.55, 2.2, 1, -1.5708, -0.55); await sleep(1500); await shot('40_underbed'); res('40b hide under the bed in the same room', bl === '[E] มุดซ่อนใต้เตียง' && await ev("DBG.S.hidden && DBG.S.hideSpot==='bed'") && (await obj()).includes('รอตำรวจ'), bl + ' / ' + await obj());
  await ev("window.DBGLOG=[]; window.__subs=[]; setInterval(()=>{const t=document.querySelector('#sub').innerText; if(t && window.__subs[window.__subs.length-1]!==t) window.__subs.push(t)},150)");
  const doorOpen = await ev("(()=>{const d=navDoor('hall_w','bedA');return d?d.open:'none'})()"); await ev('window.SIMSTEPS=4');
  res('41 bedroom door ' + doorOpen + ' -> he heads straight into the bedroom, no detour', await waitFor("DBG.AI.node==='bedA' || DBG.AI.node==='ward'", 90000) && !(await ev("window.DBGLOG.includes('CHECKING_ROOM')")), await ev('DBG.AI.node + " " + window.DBGLOG.join(">")'));
  await ev('window.SIMSTEPS=6'); const opened = await waitFor("DBG.AI.st==='OPENING_WARDROBE'", 120000); await ev('window.SIMSTEPS=1'); await sleep(1800); await shot('41b_wardrobe_check'); await ev('window.SIMSTEPS=6');
  const tauntBefore = await ev("window.__subs.filter(t=>t.includes('ชายแปลกหน้า')).join(' / ')");
  res('41a before opening, the stranger talks as if he knows you are in the wardrobe', /ตู้นี้/.test(tauntBefore), tauntBefore);
  res('41b he yanks the wardrobe open: empty; you stay hidden under the bed', opened && await waitFor("DBG.AI.st!=='OPENING_WARDROBE'", 60000) && await ev("DBG.S.mode==='play' && DBG.S.hidden"), await ev('DBG.AI.st + " " + DBG.S.mode'));
  res('41c he grumbles, then walks out of the bedroom before the police come', await waitFor("DBG.S.ws===2 || DBG.S.st==='POLICE_ARRIVAL'", 90000) && await ev("DBG.S.ws===2 && roomAt(1,DBG.AI.x,DBG.AI.z)!=='bedA'") && /ไม่มีใคร/.test(await ev("window.__subs.join(' / ')")), await ev("window.__subs.filter(t=>t.includes('ชายแปลกหน้า')).slice(-2).join(' / ')"));
  await ev('window.SIMSTEPS=15'); res('42a wardrobe opened exactly once', (await ev("window.DBGLOG.filter(x=>x==='OPENING_WARDROBE').length")) === 1, await ev("window.DBGLOG.join('>')")); res('42 police arrive (sirens, red/blue lights)', await waitFor("DBG.S.st==='POLICE_ARRIVAL' || DBG.S.mode==='dead'", 120000) && (await ev("DBG.S.mode")) === 'play', await ev('DBG.S.mode'));
  await ev('window.SIMSTEPS=4'); res('43 intruder apprehended (scripted, non-graphic)', await waitFor('DBG.S.arrested', 90000)); await ev('window.SIMSTEPS=1'); await sleep(2500); await shot('43_police');
  res('44 objective: come out from under the bed', (await obj()).includes('ออกจากใต้เตียง'), await obj());
  await p.keyboard.press('KeyE'); await sleep(1200); res('44b epilogue: the character tells what happened after (narrated lines)', await waitFor("!!document.querySelector('#epi .el') && getComputedStyle(document.querySelector('#epi')).display==='block' && document.querySelector('#epi .el').textContent.includes('คุณ:')", 150000)); await sleep(1500); await shot('44b_epilogue');
  const epiTxt = []; for (let k = 0; k < 7; k++) { epiTxt.push(await ev("(document.querySelector('#epi .el')||{}).innerText||''")); if (k === 3) await shot('44c_epilogue_richard'); if (process.env.EPI_FULL) await sleep(9000); /* end of the camera drift */ await shot('44e_epi_' + k); await p.keyboard.press('Space'); await sleep(1300) }
  res('44c epilogue covers the boss, Richard, Mom and Jake', ['มาร์ธา', 'ริชาร์ด', 'แม่', 'เจค'].every(w => epiTxt.some(t => t.includes(w))), epiTxt.length + ' lines'); res('45 ending screen (after the epilogue)', await waitFor("getComputedStyle(document.querySelector('#end')).display==='flex'", 150000), await ev("document.querySelector('#endTitle').textContent")); await sleep(800); await shot('45_end');
  res('46 state log ran in order without repeats', await ev("DBG.S.stLog.every((s,i,a)=>a.indexOf(s)===i) && DBG.S.stLog.slice(-1)[0]==='ENDING'"), await ev("DBG.S.stLog.join('>')"));
  await p.click('#eNew'); await p.waitForFunction('window.READY', null, { timeout: 120000 }).catch(() => { }); await sleep(2500);
  res('47 restart from ending -> new game (intro again)', await waitFor("DBG.S.mode==='intro' || !!document.querySelector('#resume') && getComputedStyle(document.querySelector('#resume')).display!=='none'", 60000), await ev('DBG.S.mode'));
  console.log('\nOBJECTIVES:\n' + objLog.join('\n')); console.log('\nerrors:', JSON.stringify(errs)); await b.close() })();
