# Trailer / hero-video pipeline (website `video/`)
- `lib.js` virtual-clock recorder (overrides rAF / performance.now / Date.now / timers, steps frames, grabs canvas with toDataURL).
- `epi.js`, `intro.js`, `house*.js` record individual shots into frame folders.
- `comp.py` crossfades, title cards, lower thirds, subtitles, letterbox → clips; `trailer.py` assembles the 1:09 trailer (chapter times 2.3 / 11.1 / 17.3 / 30.1 / 39.7 / 50.7); `make_audio.py` synthesises the score (numpy).
- Encoding: ffmpeg libx264 + aac (mp4), libvpx-vp9 + opus (webm). Outputs: `hero.mp4/webm` (24 s loop), `trailer.mp4/webm`.
Paths are from the original sandbox (`/home/claude/proj/...`); adjust before reuse.
