const { open, rec, adv } = require('./lib');
(async () => { const { b, p, ev, errs } = await open(); const small = () => p.setViewportSize({ width: 320, height: 180 }), big = () => p.setViewportSize({ width: 1280, height: 720 });
 await p.click('#mlist .mi'); await p.waitForTimeout(1200); await ev('finishIntro(false)'); await ev('window.__go()'); await small(); await adv(p, 14, 20);
 console.log('mode', await ev('S.mode'));
 await ev("policeArrive(); S.q = S.q.filter(e => e.tag !== 'flee'); AI.visible = false; aiSet('IDLE'); if (window.NPC && NPC.root) NPC.root.visible = false; epilogue(true, () => {})");
 let T = 0; const step = async (sec, fps) => { await adv(p, sec, fps); T += sec };
 for (let i = 0; i < 7; i++) { await small(); await step(i === 0 ? 1.2 : 10.5 * i + 1.2 - T, 20); await big(); await rec(p, 'epi' + i, 150, { each: () => { if (window.AI) AI.visible = false } }); T += 150 / 24; console.log('shot', i, 'cam', await ev('cam.position.toArray().map(v=>v.toFixed(1)).join(",")')) }
 console.log('errs', errs.slice(0, 3)); await b.close() })();
