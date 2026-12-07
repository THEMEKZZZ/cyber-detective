# Status (2026-12-04)

## Live
- `test/` = **V24**: outdoor route faster (watch 2 s, fallback 20 s, final 50 s, walk 1.15 m/s) and purposeful — 5 stops: across the road looking up for the lit window → listening at the front door → peering into your car → studying the side wall by the meter → watching the upstairs from the back yard (spotlight here). Intruder posture blends eased (`AI.pw` weights) + gradual turning (`AI.yawT`). Torch: placed every frame on the visible Kenney hand bone (`AV.kcR.handB`, `torchFollow()`), aimed along the forearm, arm follows the view; lighter materials (no env map). Car: trim over the driver door now rides on the door (nothing floating when it opens), thicker trim, inner door card; door shuts before he walks off. Door leaves collide at every swing angle (skipped while the player stands in the sweep). Inner voice (`think()`): photo through the storeroom window, kitchen message, upper-floor message, Camera Uploads, power cut, each lurk stop, he enters/leaves the room while you hide, SOS sent, random house noises. Footsteps: heel + toe, per surface (wood/tile/grass/path/stairs), alternating L/R. 81/81, pc_help 14/14, noise_hide pass.
- `test/` = **V23** (owner's 20-point list, 2026-12-04):
  - Case visuals: case 01 posts are social-feed cards (avatar, location, photo, ♡💬➤, likes, caption) with real photos (`tex/posts`, CC0 Poly Haven HDRI crops); case 03 step 2 uses real night-vision renders from the house cameras (`snapImg` → `snapPhoto`), CAM 1 zoomed on the lamp across the road with the stalker under it; picked frame shown enlarged beside the post photo; "ช่วยเฉลย" also covers M05.
  - Intruder: outdoor route camera-to-camera (`LURK` lurk_a → lurk_b → new lurk_s → lurk_c), moves on only after the player watched him ~3 s on the right camera (`lurkTick`, fallback 45 s); spotlight early = he slips to the next stop, at the last stop = startle/flee. Entry: walks from the meter down the side of the house past the cameras to the porch, then opens the door (no teleport).
  - Hiding: brighter (eyes-adjusted ambient), dread string cluster + heartbeat by distance (audio.js), `noiseTick`: loud in the same room -> he stops and turns (warning) -> keeps loud 1.5 s -> walks to you -> jumpscare (any hide, incl. first). Other room: he comes to check. Test `tools/tests/noise_hide.js`.
  - Torch: in the desk's top-right drawer (animated, `DRW` in computer.js), detailed `torchModel()` (props.js), held in the right hand (visible when looking down), F needs the torch. Storeroom door starts closed and is closed again when the power fails.
  - Wire panel redrawn (brushed steel, brass terminals, sagging cables, live ends arc + crackle, wrong terminal = big arc + smoke). Eating: slice lifted tip-first to the mouth, 3 bites with chew + nod. Driver no longer jitters in the car (bones synced after the root moves). Watcher shot: drawn room interior (curtains, sash, sill objects, smudged glass, faint reflection). Paranoia layer: creaks/steps/window taps/breath in other rooms (`paranoia()`). Epilogue hides the player body (it stood inside the camera) and halves bloom.
  - Full playthrough 81/81, pc_help 14/14, noise_hide pass.
- `test/` = **V21**: iOS-style message banner (top centre, app row, sender, 2-line preview) + synthesised 3-note chime (`msgTone`); no banner when that chat is already open; chat replies now ~1.5–3 s (`min(delay, 1.2 + len·0.025)`); note paper darker with stronger ruled lines; ending title card on solid black, no Thai line, credit "Create & Developed by Khanchana Phudpueak — game creator" (owner's spelling); case 01 step 1 has a facts panel (previous tenant D.V. moved out 3 Mar 2026, work account is internal) and the display name no longer hints D.V.; pizza ring only shows while E is held. 78/78 + pc_help 14/14.
- `test/` = **V20**: PC screen readable again (bloom disabled while seated: `bl` uniform = 1 − S.pcK; bloom threshold .5). Case guidance: pulsing yellow outline on the next thing to click (`guideTarget()` in computer.js: mail app → Martha's mail → Cases app → start/continue case 01; SOS app in EMERGENCY_SIGNAL). Stuck help: after 2 hints or 40 s on a step a red "ช่วยเฉลย" button marks the right answers (M02, M06, V1 and all pick/choice steps) or outlines the next contradicting post pair (M07); the player still presses submit. Targeted test `tools/tests/pc_help.js` 14/14, full playthrough 78/78.
- `test/` = **V19**: fake ambient occlusion — merged unlit gradient quads along every interior wall/floor and wall/ceiling seam (`aoWall()`/`buildAO()` in house.js); torch atmosphere — faint beam haze (back-face cone on the camera) + world-space dust motes lit only inside the beam (`BEAM` in main.js, hidden during CCTV renders); subtitles move to the top while the pizza-eating widget shows (they overlapped). Full playthrough 78/78.
- `test/` = **V18**: audio — procedural room reverb send on the SFX bus (indoors .2 / outdoors .05 / hiding .05) and night crickets (3 AM-pulsed voices; loud outside, faint indoors, silent when the intruder is near or during scripted silence). Verified gain values switch; not listened to by a human yet. Full playthrough 78/78.
- `test/` = **V17**: CC0 PBR textures from Poly Haven (colour + normal + roughness) on ground/upstairs floors, ceilings, street, sidewalks, lawns — `usePBR()` in core.js, files in `test/tex/ph/` (1.8 MB), credited in `test/CREDITS.md`. Full playthrough 78/78.
- `test/` = **V16**: procedural dusk sky shader in `skyDome()` (world.js) — gradient + sunset glow + stratus clouds projected on a cloud plane (no more texture blobs) + sparse stars; bloom widened to 3 rings × 8 taps with soft-knee threshold. Full playthrough 78/78.
- `test/` = **V15**: new cinematic post filter (soft glow around bright sources, cold-shadow/warm-light split-tone, gentle S-curve, darker-scene grain, oval vignette). Menu option ตัวเลือก → ฟิลเตอร์ภาพ (ภาพยนตร์ / คลาสสิก = V14 look), saved in `OPT.fx`. Full playthrough 78/78, no shader errors. Real-GPU look not yet confirmed by owner.
- `test/` = **V14**: inspector title/description/keys stacked (no overlap), subtitles move to the top while inspecting, PC/CCTV hint moved top-right so it no longer covers the objective (owner's screenshot 8). Full playthrough 78/78; layout checked at 800×450, 1024×600, 1280×720, 1920×1080.
- Test scripts fixed (URL quoting syntax error; `CHROME_PATH` env for a system Chrome).
- `test/` = **V13** (V12 + whole phone UI restyled like the call phone: dark device, slide in/out, message bubbles, typing indicator). Full playthrough 78/78. Test link: https://themekzzz.github.io/cyber-detective/test/
- `gh-pages` = website + game **V9** (verified live).
- `main` = V9 + the fixes below (**not yet** on `gh-pages`; full playthrough not yet re-run after these fixes).

## Fixed on main (each checked with screenshots in a headless browser)
- Doors: leaf now fills the wall opening (no see-through gaps when closed, no gap at the hinge when open).
- Fridge: Richard's 3D note is attached to the fixed upper (freezer) door, so it no longer floats when the fridge door opens; the old flat note was removed.
- Note inspector: renders at full resolution (sharp text), lines fit on the sheet, title/description moved below the item.
- In-car POV: eye height lowered from 1.36 to 1.29 so the roof lining no longer covers the top of the screen.
- Page can no longer scroll sideways under the HUD (guard in `main.js`).

## Waiting for the owner's details
- Screenshot 2: player walking past the car in the exit cutscene — unclear whether the bug is the "holding a wheel" look (the car's rear wheel behind him) or the car looking hollow.
- Screenshot 7: upstairs hallway side table — the photo frame looks like it floats above the table, or the light switch is too high; confirm which.
- Screenshot 8: objective text cut off at the left edge while using the CCTV monitor — not reproducible at 1280×720; ask for window size / browser zoom.

## Next steps
1. Get the details above from the owner and fix.
2. Run `tools/tests/story.js` end to end; fix any FAIL.
3. Rebuild the zip with `python3 tools/build_zip.py <ver>` (rename if the version changes and update the website link + translations), push `main:gh-pages`, verify the public URL.

## V25 (test build) — owner's ElevenLabs SFX
- 59 owner-generated ElevenLabs SFX (paid plan) in `test/sfx/`, trimmed/normalised; credited in `test/CREDITS.md`.
- New `test/js/sfx.js`: sample loader/player (`smp`, `smpLoop`, `smpLoopSet`); every call site tries the sample first and falls back to the old synth sound if a file is missing/not yet decoded.
- Wired: footsteps by surface, intruder steps, doors/drawers/wardrobe, fridge, chew, sparks/breaker/power, siren, spotlight, car interior/doors/engine off, messages, dog, car pass, wind, whisper, night ambience (replaces crickets), dread drone, heartbeat, panic breath, jumpscare, sting.
- Not wired yet: microwave_run, breath_hold, phone_ring.
- Tested: all 59 files load with no 404/decode errors; story.js 81/81, pc_help 14/14, noise_hide pass. Volume balance not checked by ear.

## V26 (test build)
- microwave_run wired: hum section (0.1–1.7 s) loops at the microwave while heating; the three-beep section (1.75–4.5 s) plays when it finishes ("ติ๊ง ติ๊ง ติ๊ง").
- phone_ring: Richard's incoming call in the intro (one ring per 3 s cycle).
- breath_hold: plays when the intruder leaves the room while you hide in the wardrobe.
- Synth fallback kept for all three. Tested: hooks fire (unit check), story.js 81/81, noise_hide pass.

## V27 (test build) — sound pass + break-in beat
- Sound: passing-car ambience removed (owner); power-down sample .4; panic breath .07; night ambience faint background (.16 outside / .035 inside).
- Siren (`sirenTick` in sfx.js): one looped, low-passed siren fades in from far away during the last 14 s before the police arrive, opens up at arrival (max gain .26), drops after the arrest. Replaces the two one-shot sirens.
- Jumpscare: recorded hit delayed so it lands on the flash; synth boom/sting only as fallback.
- All one-shot samples now skip their silent lead-in (auto onset detection at load), so steps on stairs, lever, chew, message tone, sparks start on the action.
- Break-in (INTRUDER_ENTERED): after the power cut the player is held on the CCTV wall (`S.forceCam`, Q/Tab/right-click blocked) and the camera follows the intruder from the meter box (cam 5) to the front door (cam 6). Lock picking (sound + "เสียงไขกุญแจ...") starts only when he is at the door; 3 s later control returns with the inner-voice "hide" line; door opens 15 s after picking starts.
- Tested: story.js 84/84 (new checks 30c2/30c2b/30c2c), noise_hide pass, siren/onset unit check. Screenshots st_30c_cctv_walk/door checked.

## V27 released (2026-12-07, owner approved)
- `play/` = test V27 (release head, no noindex/test label). Full story.js on play/: 84/84.
- `cyber-detective-v27.zip` built by `tools/build_zip.py` (sfx embedded as base64 → works from file://; checked: 59/59 sounds load offline). Old v9 zip removed.
- Website: version V27 everywhere (TH/EN), size 15 MB / ~32 MB, credits row for the creator's ElevenLabs SFX, torch key note, "ช่วยเฉลย" in manual, new screenshots (shots/, cctv/), new trailer (1:17, chapters 2.3/11.1/17.3/30.1/47.2/58.4) and hero loop recorded from V27 (`tools/rec`). sitemap lastmod 2026-12-07.
