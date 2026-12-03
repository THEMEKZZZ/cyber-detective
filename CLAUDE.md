# CYBER DETECTIVE — CASE FILE 1407

Thai-language retro psychological-horror game (first person, three.js r128, plain HTML/JS, no build step) plus its official website.
Creator: **Khanchana Pudpuak (นายครรชนะ ผุดเผือก)** — never change or translate this name; do not invent team members, studios or awards.

## Talk to the owner in Thai
The owner writes in Thai. Reply in Thai. Keep reports short and honest.

## Repository layout
| Path | What |
|---|---|
| `test/` | **Latest tested build** (same layout as `play/`, `noindex`). Public test link: https://themekzzz.github.io/cyber-detective/test/ |
| `play/` | **The released game** (what the website links to). `play/index.html` + `play/js/*.js`, three.js libs in `play/lib/`, models as base64 JS in `play/models/` (GLB → `glb(name)`, Kenney FBX → `models/kenney/character.js`), textures in `play/tex/`, credits in `play/CREDITS.md`. |
| `index.html` | Official website (single file: CSS + JS + TH/EN dictionary `translations` near the bottom). Assets in `shots/`, `cctv/`, `video/`. |
| `cyber-detective-v9.zip` | Downloadable game build linked from the website. Rebuild it from `play/` when the game changes. |
| `tools/tests/` | Playwright scripts: `story.js` = full scripted playthrough (~78 checks), `v8.js` = targeted checks. |
| `sitemap.xml`, `.nojekyll` | GitHub Pages / SEO. |

## Test link after every test (owner's standing request)
After each round of fixes **and** a passing test, copy the game into `test/` (keep the `<meta name="robots" content="noindex">` in `test/index.html`), commit, `git push origin main` and `git push origin main:gh-pages`, then give the owner the clickable link **https://themekzzz.github.io/cyber-detective/test/** (add `?v=<n>` to dodge the cache; also stamp `?v=<n>` on the script tags in `test/index.html` and update the green "TEST BUILD V<n>" label in its bottom-left corner).
`play/` (the released game) changes only when the owner approves a release.

## Deploying (GitHub Pages)
The live site is **https://themekzzz.github.io/cyber-detective/** and is served from the **`gh-pages` branch** (root).
Work on `main`; to publish, push the same commit to `gh-pages`: `git push origin main:gh-pages`. Pages rebuilds in ~1 minute.
Never report a deploy as done until the public URL shows the new version.

## Game architecture (play/js)
- `core.js` renderer, low-res render target `RTM` + CRT post pass, helpers (`G`, `P3`, `Bx`, `MC`…), `col()` colliders.
- `house.js` walls/rooms (`ROOMS`, `lights()`), doors `dr()` → `DOORS[]` (leaf .985 × 2.135 fills the 1.0 × 2.15 openings).
- `props.js`/`furnish.js`/`details.js` furniture, fridge (`KIT`), Richard's note (`noteMesh`, `noteTextures`), interactables pushed to `IT[]`.
- `world.js` street, neighbour houses, cars (`sedan()`), trees.
- `intro.js` driving intro/cutscenes (`INTRO`, `playerCar()`, `exitShot`), `finishIntro()`.
- `avatar.js` + `kchar.js` player body (procedural joints retargeted onto Kenney bones).
- `story.js` story state machine (`S.st`, `go()` forward-only), objectives HUD, intruder director, police, `epilogue()` + `epiMusic()`.
- `npc.js` intruder AI (`AI`, nav graph `N()/E()`, `aiGo`, `aiSet`).
- `minigames.js` hiding (`enterHide('ward'|'bed')`, `HIDE`, `BEDH`), mic / breath, fuse panel.
- `computer.js` in-game desktop + CCTV (12 cams), `cases*.js` the 12-step cyber cases + hints.
- `inspect.js` 3D item viewer (renders at full resolution, no CRT pass).
- Debug hooks: `window.DBG` (`DBG.tp(x,z,floor,yaw,pitch)`, `DBG.S`, `DBG.AI`), `window.READY` when loaded, `OPT.micMode='sim'` for keyboard mode.

## Owner's standing rules (important)
1. **Never remove features that already work.** Fix root causes; do not hide objects or disable collision to dodge a bug.
2. **Do not claim a bug is fixed just because code changed.** Open the game, test the interaction for real, and play from start to ending. Report only what you verified; say plainly what you could not test.
3. Keep the real microphone feature **and** a keyboard alternative (Space = hold breath).
4. Back up / commit before large edits.
5. Website: Thai is the default language, `TH | EN` switcher must keep working; all new text goes into the `translations` dictionary (both `th` and `en`).
6. Assets must stay openly licensed (CC0/MIT/OFL) and be credited in `play/CREDITS.md`.

## Testing
```bash
npm install            # installs playwright
npx playwright install chromium
python3 -m http.server 8765 &        # serve the repo root
GAME_URL=http://localhost:8765/play/index.html node tools/tests/story.js > story.log   # full playthrough, ~30 min with software GL
grep -c '^PASS' story.log; grep '^FAIL' story.log
```
`story.js` drives the whole game (intro → cases → CCTV → blackout → hiding → police → epilogue) through `DBG` hooks and writes `st_*.jpg` screenshots. Look at the screenshots, not only the PASS lines.
Headless WebGL is slow (1–3 fps with SwiftShader); the scripts are written for that.

## Status / open items
See `docs/STATUS.md`.
