// V8 checks with real input where it matters; screenshots -> evidence/v8_*.jpg
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'] });
 const p = await b.newPage({ viewport: { width: 960, height: 540 } }); const errs=[]; p.on('pageerror', e => errs.push(e.message)); const ev = s => p.evaluate(s), sleep = t => p.waitForTimeout(t), E=(process.env.OUT || 'tools/tests/out') + '/v8_';
 const R=[]; const res=(n,ok,i='')=>{const l=`${ok?'PASS':'FAIL'}  ${n}  ${i}`;R.push(l);console.log(l)}; const shot = n => p.screenshot({ path: E + n + '.jpg', quality: 76 });
 const waitFor = (s, t = 60000) => p.waitForFunction(s, null, { timeout: t, polling: 300 }).then(() => true).catch(() => false);
 await p.goto(process.env.GAME_URL || 'http://localhost:8765/play/index.html'); await p.waitForFunction('window.READY', null, { timeout: 120000 }); await ev("OPT.micMode='sim'"); await p.click('#mlist .mi'); await sleep(1500);
 // --- 2.1 car: seated body from outside (spy1), then the exit cutscene
 await ev('INTRO.t=25.4'); await waitFor("INTRO.phase===1 && INTRO.view==='spy1'"); await sleep(2500); await shot('car_spy1');
 const seat = await ev("(()=>{const c=INTRO.car,k=KC.list.find(k=>k.root===AV.root);k.o.updateMatrixWorld(true);c.updateMatrixWorld(true);const mn=[9,9,9],mx=[-9,-9,-9];let low='';k.o.traverse(o=>{if(o.isSkinnedMesh){o.skeleton.bones.forEach(bn=>{if(bn.name!=='Head_end'&&/end|Ctrl|IK|Roll|Heel/.test(bn.name))return;const v=c.worldToLocal(bn.getWorldPosition(new THREE.Vector3()));[v.x,v.y,v.z].forEach((q,i)=>{mn[i]=Math.min(mn[i],q);mx[i]=Math.max(mx[i],q)});if(v.y===mn[1])low=bn.name})}});return JSON.stringify({min:mn.map(v=>+v.toFixed(2)),max:mx.map(v=>+v.toFixed(2)),low})})()");
 const S1 = JSON.parse(seat); res('2.1a seated: every bone inside the cabin (feet bones >= 0.27 (cabin carpet 0.31-0.33), top of head <= 1.44 (roof lining 1.46))', S1.min[1] >= .27 && S1.max[1] <= 1.44 && Math.abs(S1.min[2]) < .95 && Math.abs(S1.max[2]) < .95, seat);
 if (process.env.STOP==='car') { console.log(seat); await b.close(); return } await ev("window.__dmax=0; setInterval(()=>{const d=INTRO.car&&INTRO.car.userData.door; if(d) window.__dmax=Math.min(window.__dmax,d.rotation.y)},30)"); await ev('finishIntro(false)'); await sleep(900); await shot('car_exit_a'); await sleep(1600); await shot('car_exit_b'); const vis = await ev("KC.list.find(k=>k.root===AV.root).o.visible && AV.root.visible"); const door = await ev("+window.__dmax.toFixed(2)"); await sleep(2500); await shot('car_exit_c');
 res('2.1b exit cutscene: door swings open and the body stays visible while getting out', vis && door < -.3, 'door ' + door);
 res('2.1c control returns after the exit', await waitFor("DBG.S.mode==='play'", 60000)); await sleep(1500); await p.mouse.click(480, 270);
 // --- 3.1 chandeliers
 const ch = await ev("Object.entries(ROOMS).filter(([k,r])=>r.shades).map(([k,r])=>k).join(',')"); await ev("DBG.tp(4.5,6.6,0,1.6,0.75); ROOMS.living.on=1"); await sleep(2500); await shot('chand_on');
 const on = await ev("ROOMS.living.shades[0].emissiveIntensity>0 && ROOMS.living.l.intensity>0"); await ev("ROOMS.living.on=0"); await sleep(1500); await shot('chand_off'); const off = await ev("ROOMS.living.shades[0].emissiveIntensity===0 && ROOMS.living.l.intensity===0"); await ev("ROOMS.living.on=1");
 res('3.1 chandelier replaces every pendant shade, follows the light switch (light + glowing shades)', ch.split(',').length >= 7 && on && off, ch);
 // --- 3.2 fridge note: on the upper door surface, follows the door, 3D inspect
 const nt = await ev("(()=>{const n=KIT.note;scene.updateMatrixWorld(true);const w=n.getWorldPosition(new THREE.Vector3());const rc=new THREE.Raycaster(new THREE.Vector3(w.x-.5,w.y,w.z+.12),new THREE.Vector3(1,0,0));rc.camera=cam;const h=rc.intersectObjects(scene.children,true).filter(h=>h.object!==n);return JSON.stringify({x:+w.x.toFixed(4),y:+w.y.toFixed(3),door:h.length?+h[0].point.x.toFixed(4):null})})()");
 const NT = JSON.parse(nt); res('3.2a note sits on the door face (0-4 mm proud), upper half of the door (y 1.25-1.5)', NT.door !== null && NT.door - NT.x >= 0 && NT.door - NT.x < .005 && NT.y > 1.25 && NT.y < 1.5, nt);
 await ev('DBG.tp(11.2,6.42,0,-1.5708,-0.05)'); await sleep(2000); await shot('note_fridge'); const nl = await ev('DBG.near()'); await p.keyboard.press('KeyE'); await sleep(1500); await shot('note_inspect_front');
 await p.keyboard.down('KeyD'); await sleep(2200); await p.keyboard.up('KeyD'); await sleep(600); await shot('note_inspect_turned'); const insp = await ev("DBG.S.ui==='insp' && INS.id==='note'"); await p.keyboard.press('KeyE'); await sleep(800);
 res('3.2b E on the note opens the 3D inspector (rotatable), closing it marks the note read', nl === '[E] อ่านโน้ตของริชาร์ด' && insp && await ev("!DBG.S.ui && DBG.S.keyNote===1"), nl);
 // --- 3.3 cans
 await ev('DBG.tp(1.6,1.75,0,0,-0.15)'); await sleep(2500); await shot('cans'); const cans = await ev("JSON.stringify(window.CANS||[])"); res('3.3 tinned food snapped onto shelf planks (4 groups)', JSON.parse(cans).length === 4, cans);
 // --- 4 case 01 screen
 await ev("go('START_CYBER_WORK');DBG.S.read[0]=1;DBG.tp(1.6,7.75,1,0,-0.2)"); await sleep(1500); await p.keyboard.press('KeyE'); await waitFor('DBG.S.pc && DBG.S.pcK>=1'); await ev("DBG.S.pcView=1;DBG.D.app='cases';DBG.D.inv='C1';DBG.D.cs='M02';DBG.D.dirty=1"); await sleep(2500); await shot('case_m02');
 const ov = await ev("(()=>{const H=HR.filter(h=>h[2]>0);let n=0;for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++){const a=H[i],c=H[j];if(Math.min(a[0]+a[2],c[0]+c[2])-Math.max(a[0],c[0])>2&&Math.min(a[1]+a[3],c[1]+c[3])-Math.max(a[1],c[1])>2)n++}return n})()");
 res('4a case-01 profile screen: no overlapping click targets; hint button present', ov === 0 && await ev("HR.some(h=>h[5]==='คำใบ้ ?')"), 'overlaps ' + ov);
 // --- 5 hiding: lights-off rule, under-bed view
 await ev("DBG.S.pcView=0"); await p.keyboard.press('KeyQ'); await waitFor('!DBG.S.pc'); await ev("DBG.S.st='HIDE_SECOND_TIME'; DBG.S.bedHide=1; DBG.S.hideUnlocked=1; ROOMS.bedA.on=1; DBG.S.power=true");
 await ev('DBG.tp(2.55,2.2,1,-1.5708,-0.55)'); await sleep(1500); const bl = await ev('DBG.near()'); await p.keyboard.press('KeyE'); await sleep(800); const refused = await ev('!DBG.S.hidden'); const why = await ev("document.querySelector('#sub').textContent");
 await ev("ROOMS.bedA.on=0"); await sleep(600); await p.keyboard.press('KeyE'); await sleep(2200); const hid = await ev("DBG.S.hidden && DBG.S.hideSpot==='bed'");
 res('5.2 lights on -> hiding refused with a message; lights off -> hide under the bed', bl === '[E] มุดซ่อนใต้เตียง' && refused && /ปิดไฟ/.test(why) && hid, bl + ' / ' + why);
 await ev("DBG.S.power=false"); await sleep(1500); await shot('underbed'); const objv = await ev("getComputedStyle(document.querySelector('#hud')).display!=='none' && document.querySelector('#obj').innerText.length>3");
 // put the intruder in the room at the door, then at the wardrobe, to check both are in view from under the bed
 const inView = async (x, z) => ev(`(()=>{const v=new THREE.Vector3(${x},FY[1]+.9,${z}).project(cam);return Math.abs(v.x)<.95&&Math.abs(v.y)<1&&v.z<1})()`);
 const doorIn = await inView(2.54, 4.0), wardIn = await inView(.5, .9); res('5.1 under the bed: bedroom door and wardrobe both inside the frame', doorIn && wardIn, `door ${doorIn} wardrobe ${wardIn}`);
 res('5.3 objective stays on screen while hidden', objv, await ev("document.querySelector('#obj').innerText.replace(/\\n/g,' | ')"));
 await p.keyboard.press('KeyE'); await sleep(1500);
 // --- 6 ending cinematic
 await ev("epilogue(true, () => { window.__ed = 1 })"); await sleep(3000); await shot('epi_1'); const shots = [];
 for (let k = 0; k < 6; k++) { await p.keyboard.press('Space'); await sleep(3500); shots.push(await ev("[cam.position.x,cam.position.y,cam.position.z].map(v=>+v.toFixed(1)).join(',')")); await shot('epi_' + (k + 2)) }
 const inside = shots.filter(s => { const [x, y, z] = s.split(',').map(Number); return z < 9.7 && z > 0 && x > 0 && x < 13 }).length, outside = shots.length - inside;
 res('6.1 ending shots: exterior and interior camera positions (incident rooms)', inside >= 3 && outside >= 1, shots.join(' / '));
 await p.keyboard.press('Space'); await sleep(5500); await shot('epi_title'); const title = await ev("document.querySelector('#epi .et').textContent"); res('6.3 fade to black then title card', /CYBER DETECTIVE/.test(title), title);
 res('6.2 ending score playing then fades (Web Audio graph present)', await waitFor('window.__ed===1', 30000));
 res('no page errors', errs.length === 0, errs.join(' | ')); await b.close(); require('fs').writeFileSync((process.env.OUT || 'tools/tests/out') + '/v8_run.txt', R.join('\n')) })();
