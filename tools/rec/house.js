const { open, rec, adv } = require('./lib');
(async () => { const { b, p, ev, errs } = await open(); const small = () => p.setViewportSize({ width: 320, height: 180 }), big = () => p.setViewportSize({ width: 1280, height: 720 });
 const skip = async s => { await small(); await adv(p, s, 20); await big(); await adv(p, .1, 20) };
 await p.click('#mlist .mi'); await p.waitForTimeout(1200); await ev('finishIntro(false)'); await ev('window.__go()'); await skip(14); console.log('mode', await ev('S.mode'));
 const dark = "S.power=false; for (const k in ROOMS) ROOMS[k].on=0; lights && lights();";
 // 1 living room at dusk, lights on, slow pan
 await ev("S.power=true; ROOMS.living.on=1; ROOMS.hall&&(ROOMS.hall.on=1); lights(); DBG.tp(4.6,8.6,0,0.9,-0.05)"); await adv(p, .5, 20);
 await rec(p, 'living', 110, { each: i => { P.yaw = 0.9 + i * 0.008 } });
 // 2 sit at the computer
 await ev("ROOMS.comp.on=1; lights(); DBG.tp(1.6,7.75,1,0,-0.2)"); await adv(p, .6, 20); await p.keyboard.press('KeyE'); await rec(p, 'pc', 100); await p.keyboard.press('KeyQ'); await skip(2);
 // 3 blackout hallway, flashlight, he comes up the landing toward you
 await ev(dark + " S.flash=1; DBG.tp(2.4,4.94,1,-1.5708,0.02); aiPlace('land'); aiSet('STALK'); AI.speed=1.1; aiGo('hall_m',1.1,()=>{aiSet('TAUNT');AI.wait=99})"); await adv(p, .3, 20);
 await rec(p, 'hall', 150); 
 // 4 inside the wardrobe: he walks into the bedroom and stops at the doors
 await ev("S.flash=0; S.hideUnlocked=1; DBG.tp(1.95,.9,1,1.5708,0); enterHide('ward'); aiPlace('hall_w'); aiSet('STALK'); AI.speed=1.0; const d=navDoor('hall_w','bedA'); if(d) d.open=true; aiGo('ward_t',1.0,()=>{aiSet('TAUNT');AI.wait=99;AI.yaw=Math.atan2(HIDE.x-AI.x,HIDE.z-AI.z)})"); await skip(1.5);
 await rec(p, 'ward', 160, { meta: "AI.st" }); await ev('exitHide()'); await skip(1);
 // 5 under the bed: the stranger taunts the wardrobe, yanks it open, finds nothing
 await ev("HIDE.open=0; S.st='HIDE_SECOND_TIME'; S.policeT=999; S.bedHide=1; DBG.tp(2.55,2.2,1,-1.5708,-.55); enterHide('bed'); aiPlace('hall_w'); AI.visible=true; const d=navDoor('hall_w','bedA'); if(d) d.open=true;"); await skip(1.2);
 console.log('bed', await ev('S.hidden+" "+S.hideSpot+" ws="+S.ws'));
 await rec(p, 'bed', 360, { meta: "JSON.stringify([HIDE.open, AI.st, document.querySelector('#sub').textContent])" });
 console.log('after bed', await ev('AI.st+" open="+HIDE.open'), 'errs', errs.slice(0, 3)); await b.close() })();
