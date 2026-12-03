const { open, rec, adv } = require('./lib');
(async () => { const { b, p, ev, errs } = await open(); const small = () => p.setViewportSize({ width: 320, height: 180 }), big = () => p.setViewportSize({ width: 1280, height: 720 });
 await p.click('#mlist .mi'); await p.waitForTimeout(800); await ev('window.__go()'); await adv(p, .3, 24);
 await ev('INTRO.t=2'); await rec(p, 'drv_pov', 100); await ev('INTRO.t=9.2'); await rec(p, 'drv_side', 110); await ev('INTRO.t=17.2'); await rec(p, 'drv_wide', 130);
 await ev('INTRO.t=25.4'); await small(); for (let i = 0; i < 400 && !(await ev("INTRO.view==='spy1'")); i++) await adv(p, .05, 20); await big(); console.log('spy1', await ev('INTRO.phase+" "+INTRO.view'));
 await rec(p, 'spy1', 125); await small();
 for (let i = 0; i < 3000 && !(await ev('INTRO.phase>=2')); i++) { await adv(p, .1, 20); if (await ev('!!(INTRO.chat&&INTRO.chat.picking&&!INTRO.chatDone)')) { await p.keyboard.press(i % 2 ? 'Digit2' : 'Digit1') } }
 console.log('phase', await ev('INTRO.phase')); await adv(p, 1, 20); await p.keyboard.press('KeyE');
 for (let i = 0; i < 3000 && !(await ev("INTRO.view==='spy2'")) && (await ev('INTRO.phase')) < 4; i++) { await adv(p, .1, 20); await ev('if(INTRO.phase===3&&INTRO.view!=="spy2")INTRO.lineT=Math.min(INTRO.lineT||0,.3)') }
 await big(); console.log('spy2', await ev('INTRO.phase+" "+INTRO.view')); await rec(p, 'spy2', 125); await small();
 for (let i = 0; i < 3000 && (await ev('INTRO.phase')) < 4; i++) { await adv(p, .1, 20); await ev('INTRO.lineT=Math.min(INTRO.lineT||0,.3)') }
 await ev('finishIntro(false)'); for (let i = 0; i < 200 && (await ev('INTRO.phase')) !== 6; i++) await adv(p, .05, 20); await big(); console.log('exit', await ev('INTRO.phase'));
 await rec(p, 'exit', 150); console.log('errs', errs.slice(0, 3)); await b.close() })();
