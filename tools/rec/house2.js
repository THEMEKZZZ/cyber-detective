const { open, rec, adv } = require('./lib');
(async () => { const { b, p, ev, errs } = await open(); const small = () => p.setViewportSize({ width: 320, height: 180 }), big = () => p.setViewportSize({ width: 1280, height: 720 });
 const skip = async s => { await small(); await adv(p, s, 20); await big(); await adv(p, .1, 20) };
 await p.click('#mlist .mi'); await p.waitForTimeout(1200); await ev('finishIntro(false)'); await ev('window.__go()'); await skip(14); console.log('mode', await ev('S.mode'));
 const dark = "S.power=false; for (const k in ROOMS) ROOMS[k].on=0; lights && lights();"; await ev(dark);
 // 4 inside the wardrobe: he walks into the bedroom and stops at the doors
 await ev("S.flash=0; S.hideUnlocked=1; DBG.tp(1.95,.9,1,1.5708,0); enterHide('ward'); aiPlace('hall_w'); aiSet('STALK'); AI.wait=0; AI.speed=1.0; const d=navDoor('hall_w','bedA'); if(d) d.open=true; aiGo('ward_t',1.0,()=>{aiSet('TAUNT');AI.wait=99;AI.yaw=Math.atan2(HIDE.x-AI.x,HIDE.z-AI.z)})"); await skip(1.5);
 await rec(p, 'ward', 160, { meta: "AI.st" }); await ev('exitHide()'); await skip(1);
 // 5 under the bed: the stranger taunts the wardrobe, yanks it open, finds nothing
 await ev("HIDE.open=0; S.st='HIDE_SECOND_TIME'; S.policeT=999; S.bedHide=1; DBG.tp(2.55,2.2,1,-1.5708,-.55); enterHide('bed'); aiPlace('hall_w'); AI.visible=true; AI.wait=0; aiSet('IDLE'); const d=navDoor('hall_w','bedA'); if(d) d.open=true;"); await skip(1.2);
 console.log('bed', await ev('S.hidden+" "+S.hideSpot+" ws="+S.ws'));
 await rec(p, 'bed', 440, { meta: "JSON.stringify([HIDE.open, AI.st, document.querySelector('#sub').textContent])" });
 console.log('after bed', await ev('AI.st+" open="+HIDE.open'), 'errs', errs.slice(0, 3)); await b.close() })();
