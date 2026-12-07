const { open, rec, adv } = require('./lib');
(async () => { const { b, p, ev, errs } = await open(); const small = () => Promise.resolve(), big = () => p.setViewportSize({ width: 1280, height: 720 });
 const skip = async s => { await small(); await adv(p, s, 20); await big(); await adv(p, .1, 20) };
 await p.click('#mlist .mi'); await p.waitForTimeout(1200); await ev('finishIntro(false)'); await ev('window.__go()'); await skip(14); console.log('mode', await ev('S.mode'));
 // blackout, UPS keeps the PC alive; the player is held on the CCTV wall while the stranger walks from the meter box to the front door
 await ev("DBG.tp(1.6,7.75,1,0,-0.2)"); await adv(p, .5, 20); await p.keyboard.press('KeyE'); await adv(p, 1.5, 20);
 await ev("S.ups=1; S.power=true; setPower(false); S.forceCam=1; S.defense=1; intruderEnters(1)"); await skip(2.0);
 console.log('pc', await ev('S.pc+" view="+S.pcView+" sel="+S.sel+" ai="+AI.st'));
 await rec(p, 'cctv', 520, { meta: 'JSON.stringify([S.sel, AI.st, S.pickHeard||0])' });
 console.log('end', await ev('S.sel+" "+AI.st+" pick="+S.pickHeard'), 'errs', errs.slice(0, 3)); await b.close() })();
