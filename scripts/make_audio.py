"""Synthesises the BGM loop + SFX (original, generated from scratch with numpy => no copyright issues).
Run:  python scripts/make_audio.py      (needs: pip install numpy scipy)"""
import numpy as np, wave, os
from scipy.signal import butter, lfilter
SR = 32000
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "audio")
os.makedirs(os.path.join(OUT, "sfx"), exist_ok=True)

def save(path, x, peak=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())

def lp(x, fc, o=2): b, a = butter(o, fc / (SR / 2), "low"); return lfilter(b, a, x)
def bp(x, lo, hi, o=2): b, a = butter(o, [lo / (SR / 2), hi / (SR / 2)], "band"); return lfilter(b, a, x)
def t_(d): return np.arange(int(SR * d)) / SR
rng = np.random.default_rng(7)

# ---------------- BGM: 64 s seamless loop (Am - F - C - G, soft cinematic-tech pad) ----------------
D = 64.0; N = int(SR * D); t = np.arange(N) / SR
def midi(m): return 440.0 * 2 ** ((m - 69) / 12)
chords = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]]   # 16 s each
bgm = np.zeros(N + SR * 6)
for ci in range(4):
    start = int(ci * 16 * SR)
    for rep in range(1):
        for m in chords[ci]:
            f0 = midi(m)
            seg = t_(16 + 5)
            tone = sum(np.sin(2 * np.pi * f0 * (1 + dt) * seg + ph) for dt, ph in [(0, 0), (0.003, 1.1), (-0.004, 2.3)])
            tone += 0.35 * np.sin(2 * np.pi * f0 * 2 * seg)
            env = np.minimum(1, seg / 3.0) * np.minimum(1, (21 - seg) / 4.5)
            bgm[start:start + len(seg)] += tone * env * 0.11
    seg = t_(16 + 2); f0 = midi(chords[ci][0] - 24)                                # sub drone
    bgm[start:start + len(seg)] += np.sin(2 * np.pi * f0 * seg) * np.minimum(1, seg / 2) * np.minimum(1, (18 - seg) / 2) * 0.22

over = bgm[N:]; bgm = bgm[:N]; bgm[:len(over)] += over                             # wrap tail -> head (seamless)
# sparse bell plucks (pentatonic) every 2 s
for k in range(32):
    ci = (k // 8) % 4; note = chords[ci][k % 4] + 12 + (12 if k % 5 == 0 else 0)
    s0 = int(k * 2 * SR + 0.3 * SR); seg = t_(2.4); f0 = midi(note)
    p = (np.sin(2 * np.pi * f0 * seg) + 0.4 * np.sin(2 * np.pi * f0 * 2.01 * seg)) * np.exp(-seg * 2.6) * 0.035
    e = min(len(p), N - s0); bgm[s0:s0 + e] += p[:e]
# gentle pulse
for k in range(int(D / 4)):
    s0 = int(k * 4 * SR); seg = t_(1.2); p = np.sin(2 * np.pi * (52 - 10 * seg) * seg) * np.exp(-seg * 4) * 0.12
    bgm[s0:s0 + len(seg)] += p[:min(len(seg), N - s0)]
bgm = lp(bgm, 5200, 2)
save(os.path.join(OUT, "bgm.wav"), bgm, 0.85)

# ---------------- SFX ----------------
n = rng.standard_normal
d = 1.0; tt = t_(d); w = bp(n(len(tt)), 300, 6000); sweep = np.sin(np.pi * tt / d) ** 2
save(f"{OUT}/sfx/whoosh.wav", w * sweep, 0.7)
tt = t_(1.8); imp = np.sin(2 * np.pi * (90 * np.exp(-tt * 2.2) + 32) * tt) * np.exp(-tt * 2.4) + 0.5 * lp(n(len(tt)), 900) * np.exp(-tt * 9)
save(f"{OUT}/sfx/impact.wav", imp, 0.95)
tt = t_(0.18); save(f"{OUT}/sfx/pop.wav", np.sin(2 * np.pi * (900 * np.exp(-tt * 14) + 260) * tt) * np.exp(-tt * 22), 0.7)
tt = t_(0.07); save(f"{OUT}/sfx/click.wav", (np.sin(2 * np.pi * 2200 * tt) * 0.6 + bp(n(len(tt)), 2000, 8000) * 0.5) * np.exp(-tt * 60), 0.6)
tt = t_(2.2); r = np.sin(2 * np.pi * (180 + 900 * (tt / 2.2) ** 2) * tt) * 0.5 + bp(n(len(tt)), 800, 7000) * 0.5
save(f"{OUT}/sfx/rise.wav", r * (tt / 2.2) ** 1.5 * np.minimum(1, (2.2 - tt) * 12), 0.7)
tt = t_(2.4); ch = sum(np.sin(2 * np.pi * f * tt) * a for f, a in [(784, 1), (1175, .6), (1568, .5), (2349, .25)]) * np.exp(-tt * 2.2)
save(f"{OUT}/sfx/chime.wav", ch * np.minimum(1, tt * 80), 0.7)
tt = t_(0.5); save(f"{OUT}/sfx/swipe.wav", bp(n(len(tt)), 1500, 9000) * np.sin(np.pi * tt / 0.5) ** 2, 0.5)
print("audio written to", os.path.abspath(OUT))
