"""Trailer score for Cyber Detective, synthesised from scratch (same harmony as the game's own ending music, epiMusic).
Usage: python3 make_audio.py timeline.json out.wav"""
import json, sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
tl = json.load(open(sys.argv[1]))
DUR = tl['duration']
N = int(DUR * SR)
t = np.arange(N) / SR
rng = np.random.default_rng(7)
mix = np.zeros((2, N))


def lp(x, f, o=2):
    return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)


def hp(x, f, o=2):
    return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)


def env_ad(n, a, d):
    e = np.ones(n)
    na, nd = int(a * SR), int(d * SR)
    if na: e[:na] = np.linspace(0, 1, na)
    if nd: e[-nd:] *= np.linspace(1, 0, nd)
    return e


def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i >= N: return
    sig = sig[: N - i]
    l, r = gain * (1 - max(0, pan)), gain * (1 + min(0, pan))
    mix[0, i:i + len(sig)] += sig * l
    mix[1, i:i + len(sig)] += sig * r


def section_gain(spans, fade=1.5):
    g = np.zeros(N)
    for a, b in spans:
        i, j = int(a * SR), int(min(b, DUR) * SR)
        g[i:j] = 1
    k = int(fade * SR)
    return np.convolve(g, np.ones(k) / k, 'same')


# wind bed, always
w = lp(rng.standard_normal(N), 380) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.08 * t))
mix += 0.09 * w

# low drone, swells in the dark half
drone = (np.sin(2 * np.pi * 55 * t) + 0.6 * np.sin(2 * np.pi * 55.4 * t) + 0.35 * np.sin(2 * np.pi * 82.4 * t))
mix += 0.05 * drone * (0.5 + section_gain(tl['dark'], 2.0))

# pad + piano (Am - F - C - G), only in the "music" spans
A, Fz, C, G, E, D = 220, 174.61, 261.63, 196, 329.63, 293.66
prog = [[A / 2, C, E], [Fz / 2, A, C], [C / 2, E / 2, G], [G / 2, D / 2, G]]
mel = [[E * 2, C * 2, A], [C * 2, A, Fz], [G * 2, E * 2, C * 2], [D * 2, G, D * 2]]
pad = np.zeros(N)
pno = np.zeros(N)
for bar in range(int(DUR / 4) + 1):
    at = 1.0 + bar * 4
    if at >= DUR: break
    n = int(4.4 * SR)
    tt = np.arange(n) / SR
    s = np.zeros(n)
    for f in prog[bar % 4]:
        for det in (-0.003, 0.003):
            ph = (f * (1 + det) * tt) % 1.0
            s += 2 * ph - 1
    s = lp(s, 650) * env_ad(n, 1.8, 1.8)
    i = int(at * SR)
    pad[i:i + n] += s[: N - i][: n]

    def note(f, when, v):
        m = int(3.8 * SR)
        tm = np.arange(m) / SR
        x = sum(vv * np.sin(2 * np.pi * f * k * tm) * np.exp(-tm * (1.1 * k)) for k, vv in ((1, v), (2, v * .3), (3, v * .12)))
        x[: int(.01 * SR)] *= np.linspace(0, 1, int(.01 * SR))
        j = int(when * SR)
        if j < N: pno[j:j + m] += x[: N - j]
    m3 = mel[bar % 4]
    note(m3[0], at + .2, .9); note(m3[1], at + 1.6, .7)
    if bar % 2: note(m3[2], at + 2.8, .6)
music_g = section_gain(tl['music'], 2.5)
mix += 0.035 * pad * music_g
mix += 0.11 * pno * music_g

# impacts ("braams") on the title cards
for at in tl['impacts']:
    n = int(4.5 * SR)
    tt = np.arange(n) / SR
    f = 62 * np.exp(-tt * .35) + 30
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * .9)
    x += 0.5 * lp(rng.standard_normal(n), 900) * np.exp(-tt * 3.5)
    x += 0.25 * np.tanh(3 * np.sin(2 * np.pi * 110 * tt)) * np.exp(-tt * 1.6)
    add(x, at, 0.55)

# riser into the blackout
for a, b in tl['risers']:
    n = int((b - a) * SR)
    tt = np.arange(n) / SR
    x = hp(rng.standard_normal(n), 1500) * (tt / tt[-1]) ** 2.2
    x += 0.4 * np.sin(2 * np.pi * np.cumsum(200 + 900 * (tt / tt[-1]) ** 2) / SR) * (tt / tt[-1]) ** 2
    add(x, a, 0.22)

# heartbeat while hiding
a, b = tl['heart']
tb = a
while tb < b:
    k = (tb - a) / (b - a)
    for off, v in ((0, 1.0), (0.24, 0.7)):
        n = int(.35 * SR)
        tt = np.arange(n) / SR
        x = np.sin(2 * np.pi * (48 + 30 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14)
        add(x, tb + off, 0.45 * v * (0.7 + 0.5 * k))
    tb += 1.0 / (0.95 + 0.6 * k)

# stings: wardrobe yanked open, etc.
for at in tl['stings']:
    n = int(2.5 * SR)
    tt = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * tt + rng.uniform(0, 6)) for f in (523, 554, 740, 1108)) * np.exp(-tt * 2.2)
    x += 0.8 * hp(rng.standard_normal(n), 2500) * np.exp(-tt * 9)
    add(x, at, 0.12)
    add(np.sin(2 * np.pi * 40 * tt) * np.exp(-tt * 3), at, 0.5)

# recorded sound effects from the game (owner's ElevenLabs files, play/sfx)
import subprocess as _sp, os as _os
for at, name, g in tl.get('sfx', []):
    f = _os.path.join(_os.environ.get('SFX_DIR', '/home/claude/cyber-detective/play/sfx'), name + '.mp3')
    raw = _sp.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32).reshape(-1, 2).T.astype(float)
    i0 = int(at * SR); n = min(x.shape[1], N - i0)
    if n > 0: x = x[:, :n] * env_ad(n, .01, min(.3, n / SR / 3)); mix[:, i0:i0 + n] += g * x

# room reverb on everything, then fades and limiting
ir_n = int(2.6 * SR)
ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR * 2.4)
ir = lp(ir, 3000)
ir /= np.abs(ir).sum() ** .5 * 6
wet = np.stack([fftconvolve(mix[c], ir)[:N] for c in range(2)])
out = mix * 0.8 + wet * 0.5
fi, fo = int(1.0 * SR), int(3.0 * SR)
out[:, :fi] *= np.linspace(0, 1, fi)
out[:, -fo:] *= np.linspace(1, 0, fo)
out = np.tanh(out / (np.abs(out).max() + 1e-9) * 1.6) * 0.89
pcm = (out.T * 32767).astype('<i2')
import wave
with wave.open(sys.argv[2], 'wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(pcm.tobytes())
print('wrote', sys.argv[2], DUR, 's')
