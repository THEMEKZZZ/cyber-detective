# Trailer / hero-video pipeline (website `video/`)
- `lib.js` virtual-clock recorder (overrides rAF / performance.now / Date.now / timers, steps frames, grabs canvas with toDataURL).
- `epi.js`, `intro.js`, `house*.js` record individual shots into frame folders.
- `comp.py` crossfades, title cards, lower thirds, subtitles, letterbox → clips; `trailer.py` assembles the 1:09 trailer (chapter times 2.3 / 11.1 / 17.3 / 30.1 / 39.7 / 50.7); `make_audio.py` synthesises the score (numpy).
- Encoding: ffmpeg libx264 + aac (mp4), libvpx-vp9 + opus (webm). Outputs: `hero.mp4/webm` (24 s loop), `trailer.mp4/webm`.
Paths are from the original sandbox (`/home/claude/proj/...`); adjust before reuse.

## V27 re-record (2026-12-07)
- Paths now point at `/home/claude/cyber-detective` (`play/index.html` on `localhost:8765`, playwright from the repo's `node_modules`).
- `lib.js` `adv()` advances in chunks of 10 frames: hundreds of renders inside one `evaluate()` made SwiftShader lose the WebGL context (black frames). The scripts no longer shrink the viewport while skipping.
- New: `cctv.js` (forced CCTV walk-up), `webshots.js` (raw CCTV feeds for the website widget → `web/cam*.jpg`), `hero.py` (24 s silent loop). `trailer.py` takes `CC_A`/`CC_B` env (CCTV frame window) and lays the creator's ElevenLabs SFX from `play/sfx` under matching shots (`make_audio.py` `sfx` key).
- Run order: `cctv intro house3 epi webshots` (house3 = wardrobe + 600-frame under-bed take; `house.js` for living/pc/hall), then `CC_A=60 CC_B=250 python3 trailer.py`, `python3 hero.py`, ffmpeg (mp4 crf 26 maxrate 2M; webm vp9 950k).
