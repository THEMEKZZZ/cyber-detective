// raw CCTV feeds for the website widget (cctv/camXX.jpg, 960x620): the camera's VHS screen shader rendered on its own, without the on-screen labels
const { open, adv } = require('./lib'); const fs = require('fs');
(async () => { const { b, p, ev, errs } = await open(); const small = () => Promise.resolve(), big = () => p.setViewportSize({ width: 1280, height: 720 });
 const skip = async s => { await small(); await adv(p, s, 20); await big(); await adv(p, .1, 20) };
 await p.click('#mlist .mi'); await p.waitForTimeout(1200); await ev('finishIntro(false)'); await ev('window.__go()'); await skip(14);
 await ev("DBG.tp(1.6,7.75,1,0,-0.2)"); await adv(p, .5, 20); await p.keyboard.press('KeyE'); await adv(p, 1.5, 20); await ev('S.pcView=2'); await adv(p, 1, 20);
 fs.mkdirSync('web', { recursive: true });
 for (const [i, name, js] of [[0, 'cam01', ''], [5, 'cam06', ''], [7, 'cam08', ''], [8, 'cam09', "aiPlace('lurk_c'); AI.visible=true; NPC.root.visible=true; aiSet('OBSERVING'); AI.wait=99; AI.yaw=Math.atan2(CC[8].position.x-AI.x, CC[8].position.z-AI.z)"]]) {
   if (js) await ev(js); await ev(`camSel(${i})`); await adv(p, 1.2, 20);
   const d = await ev(`(()=>{ const W=960,H=620, rt=new T.WebGLRenderTarget(W,H), sc=new T.Scene(), oc=new T.OrthographicCamera(-1,1,1,-1,0,1);
     const cv=document.createElement('canvas'); cv.width=cv.height=4; const m=VHS.clone(); m.uniforms.tO.value=new T.CanvasTexture(cv); m.uniforms.tF.value=VHS.uniforms.tF.value; m.uniforms.t.value=VHS.uniforms.t.value; m.uniforms.fl.value=0;
     sc.add(new T.Mesh(new T.PlaneGeometry(2,2), m)); ren.setRenderTarget(rt); ren.render(sc, oc); const px=new Uint8Array(W*H*4); ren.readRenderTargetPixels(rt,0,0,W,H,px); ren.setRenderTarget(null);
     const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d'), im=x.createImageData(W,H);
     for (let y=0;y<H;y++) im.data.set(px.subarray((H-1-y)*W*4,(H-y)*W*4), y*W*4); x.putImageData(im,0,0); return c.toDataURL('image/jpeg',.86) })()`);
   fs.writeFileSync(`web/${name}.jpg`, Buffer.from(d.split(',')[1], 'base64')); console.log(name) }
 console.log('errs', errs.slice(0, 3)); await b.close() })();
