const { chromium } = require('/home/claude/cyber-detective/node_modules/playwright'); const fs = require('fs');
const VCLOCK = () => { const rP = performance.now.bind(performance), rD = Date.now, rR = window.requestAnimationFrame.bind(window); let vt = 0, q = []; window.__virt = false;
  performance.now = () => window.__virt ? vt : rP(); Date.now = () => window.__virt ? 1.7e12 + vt : rD();
  window.requestAnimationFrame = cb => { if (window.__virt) { q.push(cb); return q.length } return rR(cb) };
  const rST = window.setTimeout.bind(window), rSI = window.setInterval.bind(window), rCT = window.clearTimeout.bind(window), rCI = window.clearInterval.bind(window); let tm = [], tid = 1e6;
  window.setTimeout = (f, d, ...a) => { if (!window.__virt) return rST(f, d, ...a); const id = ++tid; tm.push({ id, at: vt + (d || 0), f, a }); return id };
  window.setInterval = (f, d, ...a) => { if (!window.__virt) return rSI(f, d, ...a); const id = ++tid; tm.push({ id, at: vt + Math.max(1, d || 0), f, a, iv: Math.max(1, d || 0) }); return id };
  window.clearTimeout = id => { if (id > 1e6) tm = tm.filter(t => t.id !== id); else rCT(id) }; window.clearInterval = id => { if (id > 1e6) tm = tm.filter(t => t.id !== id); else rCI(id) };
  window.__go = () => { vt = rP(); window.__virt = true };
  window.__step = ms => { const end = vt + ms; for (let g = 0; g < 500; g++) { tm.sort((a, b) => a.at - b.at); const t = tm[0]; if (!t || t.at > end) break; vt = t.at; if (t.iv) t.at += t.iv; else tm.shift(); try { typeof t.f === 'function' ? t.f(...t.a) : 0 } catch (e) { console.error(e) } }
    vt = end; const c = q; q = []; for (const f of c) f(vt) };
  window.__grab = (ms, qual) => { window.__step(ms); const c = window.ren ? ren.domElement : document.querySelector('canvas'); return c.toDataURL('image/jpeg', qual || .9) } };
async function open(w = 1280, h = 720) { const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--disable-gpu-watchdog', '--disable-gpu-process-crash-limit'] });
  const p = await b.newPage({ viewport: { width: w, height: h } }); await p.addInitScript(VCLOCK); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8765/play/index.html?rec=1'); await p.waitForFunction('window.READY', null, { timeout: 150000 }); await p.waitForSelector('#mlist .mi'); await p.evaluate("OPT.micMode='sim'");
  return { b, p, errs, ev: s => p.evaluate(s) } }
async function rec(p, dir, n, { fps = 24, start = 0, each, meta } = {}) { fs.mkdirSync(dir, { recursive: true }); const ms = 1000 / fps; const M = [];
  for (let i = 0; i < n; i++) { if (each) await p.evaluate(each, i); const d = await p.evaluate(([m]) => window.__grab(m, .9), [ms]); fs.writeFileSync(`${dir}/f${String(start + i).padStart(5, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); if (meta) M.push(await p.evaluate(meta)) } if (meta) fs.writeFileSync(`${dir}/meta.json`, JSON.stringify(M)) }
/* advance in small chunks: hundreds of renders inside one evaluate() stall the GPU process and lose the WebGL context (black frames) */
async function adv(p, sec, fps = 24) { let n = Math.round(sec * fps); while (n > 0) { const k = Math.min(n, 10); await p.evaluate(([n, ms]) => { for (let i = 0; i < n; i++) window.__step(ms) }, [k, 1000 / fps]); n -= k } }
module.exports = { open, rec, adv };
