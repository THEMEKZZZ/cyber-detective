/* ---------- the player's own body: seen by CCTV cameras, photos and cutscenes (layer 2), never by the first-person camera ----------
   Same rig as the intruder (so it animates the same way), re-dressed: grey hoodie, dark-blue jeans, white sneakers, bare head with short hair. */
const AV = { root: null, J: null, ph: 0, mode: 'stand', lx: 0, lz: 0 };
function buildAvatar() {
  const r = buildIntruder(), J = r.J; J.torch.parent.remove(J.torch); scene.remove(r.root); // no torch for us
  const hoodie = fabT('#59616b'), jeans = M(tex(64, (g, w) => { g.fillStyle = '#2c3a52'; g.fillRect(0, 0, w, w); for (let i = 0; i < w; i += 2) { g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(i, 0, 1, w) } grain(g, w, w, 300) }), 1), skin = MC(0xc8946e, .7), shoe = MC(0xd8d6ce, .6), hair = MC(0x1c1612, .9);
  const under = (o, j) => { for (let q = o; q; q = q.parent) if (q === j) return true; return false };
  r.root.traverse(o => { if (!o.isMesh) return; const m = o.material, hex = m.color && m.color.getHex();
    if (under(o, J.head)) { if (m.map) o.material = skin; return }                 // balaclava -> face
    if (hex === 0x0d0d0e || hex === 0x16171a) { o.material = skin; return }        // gloves, neck
    if (hex === 0x17120e) { o.material = shoe; return }                             // boots -> sneakers
    if (m.map) o.material = under(o, J.spine) ? hoodie : jeans });
  [...J.handR.children].forEach(o => { if (o.isMesh && o.material !== skin) J.handR.remove(o) }); // no flashlight in our hand
  // short hair + ears + hood bunched at the neck
  const hc = P3(J.head, new T.SphereGeometry(.104, 14, 10, 0, Math.PI * 2, 0, Math.PI * .55), hair, 0, .145, -.012); hc.scale.set(1, .9, 1.12);
  for (const s of [-1, 1]) P3(J.head, new T.SphereGeometry(.022, 8, 6), skin, s * .098, .14, 0);
  P3(J.spine, new T.TorusGeometry(.13, .05, 6, 14), hoodie, 0, .56, -.03, Math.PI / 2 + .2);
  J.lids.forEach(l => l.material = MC(0xa8785a, .8));
  r.root.traverse(o => { o.layers.set(2); if (o.isMesh) o.castShadow = false }); r.root.visible = false; r.root.userData.dyn = 1; scene.add(r.root); AV.root = r.root; AV.J = J; return r
}
/* pose: 'stand' (walk cycle from speed), 'sit' (chair), 'type' (sit + hands on keyboard), 'drive' (sit + hands on wheel), 'eat' */
function avPose(mode, speed, dt) { const J = AV.J; if (!J) return; AV.ph += dt * speed * 4.2; const ph = AV.ph, sp = Math.min(1, speed / 1.4);
  const reset = j => j.rotation.set(0, 0, 0); [J.hipL, J.hipR, J.knL, J.knR, J.shL, J.shR, J.elL, J.elR, J.spine, J.neck].forEach(reset); J.hips.rotation.set(0, 0, 0);
  if (mode === 'stand') { const run = Math.min(1, Math.max(0, (speed - 2.5) / 1.0)), idle = 1 - sp, t = performance.now() / 1000, br = Math.sin(t * 1.6), A = 1 + run * .5, st = AV.stair || 0, s1 = Math.sin(ph);
    /* walk / run cycle; climbing stairs lifts the swinging leg higher; idle = slow breathing + weight shift */
    J.hips.position.y = .95 + Math.abs(Math.cos(ph)) * (.03 + .035 * run) * sp - run * .04 + br * .004 * idle; J.hips.rotation.z = Math.sin(t * .7) * .015 * idle;
    J.hipL.rotation.x = s1 * .5 * sp * A + st * Math.min(0, s1) * .55; J.hipR.rotation.x = -s1 * .5 * sp * A - st * Math.max(0, s1) * .55;
    J.knL.rotation.x = Math.max(0, -Math.sin(ph - .9)) * (.9 + .5 * run) * sp + st * Math.max(0, -s1) * .7; J.knR.rotation.x = Math.max(0, Math.sin(ph - .9)) * (.9 + .5 * run) * sp + st * Math.max(0, s1) * .7;
    J.spine.rotation.x = .2 * run + .05 * st + br * .015 * idle; J.spine.rotation.y = -s1 * .06 * sp; // lean into a run, counter-twist against the stride
    J.shL.rotation.x = -s1 * .4 * sp * A; J.shR.rotation.x = s1 * .4 * sp * A; J.elL.rotation.x = J.elR.rotation.x = -.2 - .2 * sp - .8 * run; J.shL.rotation.z = -.06 - br * .01 * idle; J.shR.rotation.z = .06 + br * .01 * idle;
    J.neck.rotation.x = Math.max(-.5, Math.min(.6, -(AV.pitch || 0) * .7)) - .2 * run; J.neck.rotation.y = Math.max(-.5, Math.min(.5, (AV.turn || 0) * .12)); // head follows where we look / turn
    if (AV.reach > 0) { const k = Math.sin(Math.PI * Math.min(1, 1 - AV.reach / .75)); J.shR.rotation.x = J.shR.rotation.x * (1 - k) - 1.15 * k; J.elR.rotation.x = J.elR.rotation.x * (1 - k) - .35 * k; J.shR.rotation.z = .06 - .15 * k; J.spine.rotation.x += .06 * k } // reach for a handle / switch
    if (S.hasTorch) { if (S.flash) { J.shL.rotation.x = Math.max(-1.6, Math.min(-.25, -.9 - (AV.pitch || 0) * .75)); J.elL.rotation.x = -.55; J.shL.rotation.z = -.3 } else { J.shL.rotation.x = -.3; J.elL.rotation.x = -.9; J.shL.rotation.z = -.1 } } // torch hand (shows on the right in first person): aimed where you look while on, carried low while off
    return }
  J.hips.position.y = .5; J.hipL.rotation.x = J.hipR.rotation.x = -1.45; J.knL.rotation.x = J.knR.rotation.x = 1.45; J.hipL.rotation.z = .05; J.hipR.rotation.z = -.05; J.spine.rotation.x = .08;
  if (mode === 'type') { J.shL.rotation.x = J.shR.rotation.x = -.75; J.elL.rotation.x = J.elR.rotation.x = -.9; J.shL.rotation.z = .12; J.shR.rotation.z = -.12; J.neck.rotation.x = .12; const t = performance.now() / 120; J.elL.rotation.x += Math.sin(t) * .03; J.elR.rotation.x += Math.cos(t * 1.3) * .03 }
  else if (mode === 'drive') { J.hips.position.y = .8; J.hipL.rotation.x = J.hipR.rotation.x = -1.5; J.knL.rotation.x = J.knR.rotation.x = .45; J.spine.rotation.x = -.26; J.neck.rotation.x = .1; /* car seat: higher hips, shins tucked back so the feet stay inside the footwell */ J.shL.rotation.x = J.shR.rotation.x = -1.05; J.elL.rotation.x = J.elR.rotation.x = -.55; J.shL.rotation.z = .25; J.shR.rotation.z = -.25 }
  else if (mode === 'eat') { J.shL.rotation.x = -.6; J.elL.rotation.x = -.8; const t = performance.now() / 900; J.shR.rotation.x = -.7 - Math.max(0, Math.sin(t)) * .5; J.elR.rotation.x = -1.2 - Math.max(0, Math.sin(t)) * .9; J.neck.rotation.x = .2 }
  else { J.shL.rotation.x = J.shR.rotation.x = -.35; J.elL.rotation.x = J.elR.rotation.x = -.6 } }
/* follow the player each frame */
function avatarTick(dt) { if (!AV.root) return; const r = AV.root; if (S.hasTorch && AV.J && !AV.torch) { const t = torchModel(), lm = (() => { let m = 1; AV.root.traverse(o => { if (o.isMesh && o.userData.kc && m === 1) m = o.layers.mask }); return m })(); t.traverse(o => { o.layers.mask = lm; o.userData.dyn = 1 }); t.userData.dyn = 1; scene.add(t); AV.torch = t }
  if (AV.torch) AV.torch.userData.lens.material.emissiveIntensity = S.flash ? 2.2 : 0;
  if (S.mode === 'intro') return; // the intro positions the avatar itself
  if (S.mode !== 'play' || S.hidden || S.ui === 'epi' || (S.hideAnim > 0 && S.hideAnim < 1)) { r.visible = false; return } /* epilogue: the free camera drags P along for the light budget -- the body must not stand inside the shot */ r.visible = true; if (r.scale.x !== 1) r.scale.setScalar(1); /* the car seat shrinks him to .78; back to full height on foot */
  if (S.pc) { r.position.set(DX, FY[1], 7.18); r.rotation.y = Math.PI; avPose('type', 0, dt); return }
  if (S.seated) { r.position.set(9.25, 0, 4.42); r.rotation.y = 0; avPose('eat', 0, dt); return }
  const sp = Math.hypot(P.x - AV.lx, P.z - AV.lz) / Math.max(dt, 1e-3); AV.lx = P.x; AV.lz = P.z;
  const k = Math.min(1, dt * 8), dy = AV.ly === undefined ? 0 : Math.abs(PY - AV.ly) / Math.max(dt, 1e-3), dyaw = AV.lyaw === undefined ? 0 : Math.atan2(Math.sin(P.yaw - AV.lyaw), Math.cos(P.yaw - AV.lyaw)) / Math.max(dt, 1e-3); AV.ly = PY; AV.lyaw = P.yaw;
  AV.stair = (AV.stair || 0) + (Math.min(1, dy / .5) - (AV.stair || 0)) * k; AV.turn = (AV.turn || 0) + (dyaw - (AV.turn || 0)) * k; AV.pitch = P.pitch; if (AV.reach > 0) AV.reach -= dt;
  r.position.set(P.x, PY, P.z); r.rotation.y = P.yaw + Math.PI; avPose('stand', Math.min(sp, 4), dt) }
/* first-person body: the main camera also draws the avatar, so looking down shows our own chest, belly, arms, legs and feet.
   For that one render only: head + neck bones fold away (no skull around the eye), the body sits a little behind the eye and the
   upper body leans back a touch so the chest does not hide the feet. CCTV / photos keep the normal full pose. */
const FPB = { lean: .32, back: .14 };
function fpBody(on) { const k = KC.list.find(e => e.root === AV.root); if (!k || !AV.root || !AV.root.visible || S.mode !== 'play' || S.pc || S.seated || !AV.J) return false;
  if (!k.hb) k.hb = k.ent.filter(e => /Head|Neck/.test(e.bn)).map(e => e.b); const lean = AV.reach > 0 ? FPB.lean * .4 : FPB.lean;
  if (on) { cam.layers.enable(2); AV.fp = [AV.root.position.x, AV.root.position.z, lean]; AV.root.position.x += Math.sin(P.yaw) * FPB.back; AV.root.position.z += Math.cos(P.yaw) * FPB.back; AV.J.spine.rotation.x -= lean; AV.root.updateMatrixWorld(true); kcSync(); torchFollow(); k.hb.forEach(b => { b.scale.setScalar(.001); b.updateMatrixWorld(true) }) }
  else { cam.layers.disable(2); k.hb.forEach(b => b.scale.setScalar(1)); if (AV.fp) { AV.root.position.x = AV.fp[0]; AV.root.position.z = AV.fp[1]; AV.J.spine.rotation.x += AV.fp[2]; AV.fp = null; AV.root.updateMatrixWorld(true); kcSync(); torchFollow() } } return true }

/* the torch sits in the fist of the visible (Kenney) right hand: placed every frame from the hand bone after the bones were synced,
   pointing along the forearm -> hand direction, i.e. where the arm aims. Hidden whenever the body is hidden. */
const TQ = { a: new T.Vector3(), b: new T.Vector3(), d: new T.Vector3(), up: new T.Vector3(0, -1, 0) };
function torchFollow() { const t = AV.torch; if (!t) return; const hb = AV.kcR && AV.kcR.handB, fb = AV.kcR && AV.kcR.foreB; t.visible = !!(hb && fb && AV.root.visible); if (!t.visible) return;
  fb.getWorldPosition(TQ.a); hb.getWorldPosition(TQ.b); TQ.d.subVectors(TQ.b, TQ.a).normalize(); t.position.copy(TQ.b).addScaledVector(TQ.d, .085); t.scale.setScalar(1.5); /* gripped in the (chunky) fist: head sticks out in front, tail behind */ t.quaternion.setFromUnitVectors(TQ.up, TQ.d); t.updateMatrixWorld(true) }
