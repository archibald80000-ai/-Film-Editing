#!/usr/bin/env python3
"""积养家 · 1122 口播剪辑：音频母带 + 时间轴生成
- 切片严格落在 30fps 帧网格上，切点对齐 120bpm（0.5s = 15 帧）
- 人声：高通 + 轻度压缩 + 归一
- 音乐：bgm.mp3 循环，按人声包络自动压低（duck）
- 音效：numpy 合成 whoosh / impact / tick / riser
输出：public/audio/jj/master.wav, src/edit.generated.ts
"""
import json, wave, math
import numpy as np

SR = 48000
FPS = 30
SPF = SR // FPS          # 1600 samples per frame
GRID = 15                # 0.5s at 30fps
VOICE = '/tmp/jj_voice.wav'
BGM = '/tmp/bgm.wav'
OUT_WAV = 'public/audio/jj/master.wav'
OUT_TS = 'src/edit.generated.ts'

# ---------------- 时间轴（src 秒） ----------------
SEG = [
    dict(src=(0.68, 2.53), rate=1.0, kind='talk',
         beats=[(0.0, 1.04, 0.50, 0.34), (0.95, 1.18, 0.50, 0.30)],
         cues=[(0.72, 2.48, '好久没冲姜水鸡蛋了', '')]),
    dict(src=(3.44, 5.31), rate=1.0, kind='talk',
         beats=[(0.0, 1.22, 0.50, 0.31)],
         cues=[(3.48, 5.24, '至少隔了一个礼拜', '')]),
    dict(src=(6.11, 9.63), rate=1.0, kind='talk',
         beats=[(0.0, 1.02, 0.50, 0.35), (1.95, 1.16, 0.50, 0.30)],
         cues=[(6.15, 7.55, '今天回家，先弄这个', ''), (7.75, 9.55, '早餐姜水冲鸡蛋', 'amber')]),
    dict(src=(10.93, 12.63), rate=1.0, kind='talk',
         beats=[(0.0, 1.06, 0.50, 0.52)],
         cues=[(10.97, 12.55, '鸡蛋，看到没', '')]),
    dict(src=(13.62, 15.79), rate=1.0, kind='talk',
         beats=[(0.0, 1.14, 0.50, 0.42)],
         cues=[(13.66, 15.70, '特别饱满', '')]),
    dict(src=(16.71, 19.19), rate=1.0, kind='talk',
         beats=[(0.0, 1.02, 0.50, 0.40), (1.55, 1.20, 0.50, 0.38)],
         cues=[(16.75, 18.20, '每一颗都挑过', ''), (18.35, 19.10, '积养家', 'amber')]),
    dict(src=(20.71, 22.28), rate=1.0, kind='talk',
         beats=[(0.0, 1.10, 0.50, 0.44)],
         cues=[(20.75, 22.20, '只留这种', '')]),
    dict(src=(25.10, 31.16), rate=1.0, kind='talk',
         beats=[(0.0, 1.00, 0.50, 0.46), (2.65, 1.24, 0.50, 0.52)],
         cues=[(25.14, 26.50, '打蛋', 'tag'), (27.30, 31.10, '一碗两颗，不将就', '')]),
    dict(src=(31.96, 41.63), rate=1.0, kind='talk',
         beats=[(0.0, 1.12, 0.50, 0.48), (3.15, 1.00, 0.50, 0.44), (6.35, 1.28, 0.50, 0.52)],
         cues=[(32.00, 35.60, '好蛋，才敢这么打', ''), (38.40, 41.50, '把鸡蛋打碎', '')]),
    dict(src=(42.00, 44.00), rate=1.0, kind='insert',
         beats=[(0.0, 1.06, 0.50, 0.56)],
         cues=[(42.40, 43.60, '02 · 冲', 'tag')]),
    dict(src=(46.74, 55.01), rate=1.0, kind='talk',
         beats=[(0.0, 1.00, 0.50, 0.46), (1.90, 1.18, 0.50, 0.50), (4.75, 1.04, 0.50, 0.48)],
         cues=[(46.80, 51.30, '这锅姜水，煮了一小时', ''), (51.60, 53.30, '用的是我们的好姜', ''), (54.20, 56.40, '冲！', 'bang')]),
    dict(src=(55.10, 56.70), rate=0.6, kind='insert',
         beats=[(0.0, 1.02, 0.50, 0.52)],
         cues=[]),
    dict(src=(56.80, 58.97), rate=1.0, kind='talk',
         beats=[(0.0, 1.16, 0.50, 0.54)],
         cues=[(56.84, 58.90, '一冲就散', '')]),
    dict(src=(60.15, 63.22), rate=1.0, kind='talk',
         beats=[(0.0, 1.00, 0.50, 0.54), (1.55, 1.14, 0.50, 0.56)],
         cues=[(60.20, 63.15, '趁热搅匀', '')]),
    dict(src=(63.35, 65.35), rate=1.0, kind='insert',
         beats=[(0.0, 1.08, 0.50, 0.56)],
         cues=[]),
    dict(src=(68.13, 68.73), rate=1.0, kind='talk',
         beats=[(0.0, 1.12, 0.50, 0.42)],
         cues=[(68.17, 69.05, '再加点红糖', 'amber')]),
    dict(src=(71.35, 73.25), rate=1.0, kind='talk',
         beats=[(0.0, 1.02, 0.50, 0.40)],
         cues=[(71.40, 73.20, '美味', 'amber')]),
]

END_CARD = 3.4  # 秒

# ---------------- 帧网格排布 ----------------
runs = []
cum = 0
for i, s in enumerate(SEG):
    dur = (s['src'][1] - s['src'][0]) / s['rate']
    frames = int(round(dur * FPS))
    # 切点首尾相接：不留黑场（网格对齐改为只做视觉节奏，不占时间）
    pad = 0
    start = cum + pad
    runs.append(dict(i=i, startFrame=start, frames=frames, padFrames=pad))
    cum = start + frames

total_frames = cum + int(round(END_CARD * FPS))
TOTAL_SAMPLES = total_frames * SPF

# ---------------- 人声 ----------------
w = wave.open(VOICE)
src = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
assert w.getnchannels() == 1, w.getnchannels()

# 高通 90Hz
fc = 90.0
a = math.exp(-2 * math.pi * fc / SR)
y = np.zeros_like(src)
x1 = 0.0
y1 = 0.0
for n in range(len(src)):
    yn = a * (y1 + src[n] - x1)
    y[n] = yn
    x1 = src[n]
    y1 = yn
vo = y

# 轻度向上压缩（30ms 包络，+12dB 上限，0.62 指数）
win = int(0.03 * SR)
env = np.convolve(np.abs(vo), np.ones(win) / win, mode='same') + 1e-6
target = 0.055
gain = np.clip((target / env) ** 0.62, 0.7, 4.4)
# 平滑增益
g2 = np.convolve(gain, np.ones(int(0.05 * SR)) / int(0.05 * SR), mode='same')
vo = vo * g2
vo = vo / (np.abs(vo).max() + 1e-9) * 0.86

bed = np.zeros(TOTAL_SAMPLES, dtype=np.float32)
fade = int(0.020 * SR)
for r, s in zip(runs, SEG):
    a0 = int(round(s['src'][0] * SR))
    need = r['frames'] * SPF
    take = min(need, len(vo) - a0)
    seg = vo[a0:a0 + take].copy()
    if len(seg) < need:
        seg = np.pad(seg, (0, need - len(seg)))
    seg[:fade] *= np.linspace(0, 1, fade)
    seg[-fade:] *= np.linspace(1, 0, fade)
    pos = r['startFrame'] * SPF
    bed[pos:pos + need] += seg

voice_env = np.convolve(np.abs(bed), np.ones(int(0.02 * SR)) / int(0.02 * SR), mode='same')
# duck 包络：40ms 快起，350ms 慢落
duck = np.zeros_like(voice_env)
lvl = 0.0
up = 1.0 / (0.040 * SR)
down = 1.0 / (0.350 * SR)
target_lvl = np.clip(voice_env / 0.06, 0, 1)
for n in range(len(target_lvl)):
    t = target_lvl[n]
    if t > lvl:
        lvl = min(t, lvl + up)
    else:
        lvl = max(t, lvl - down)
    duck[n] = lvl

# ---------------- 音乐 ----------------
wm = wave.open(BGM)
md = np.frombuffer(wm.readframes(wm.getnframes()), dtype=np.int16).astype(np.float32) / 32768
md = md.reshape(-1, 2)
need = TOTAL_SAMPLES
reps = int(np.ceil(need / len(md))) + 1
music = np.tile(md, (reps, 1))[:need]
# 循环点做 60ms 交叉淡化，避免咔哒
mus = music.copy()
xl = int(0.06 * SR)
for k in range(1, reps):
    p = k * len(md)
    if p + xl < len(mus):
        fadev = np.linspace(0, 1, xl)[:, None]
        mus[p:p + xl] = mus[p:p + xl] * fadev + mus[p - xl:p] * (1 - fadev)
mus_gain = 0.245 * (0.30 + 0.70 * (1 - duck))  # 说话时压到 ~30%

# 段落弧线：起手略收，倒姜水抬起，片尾落下
arc = np.ones(TOTAL_SAMPLES, dtype=np.float32)
arc[:int(3.0 * SR)] = 0.78
arc[int(34.2 * SR):int(42.2 * SR)] = 1.16
tail = int(55.8 * SR)
arc[tail:] = np.linspace(1.0, 0.55, TOTAL_SAMPLES - tail)
k = int(0.25 * SR)
arc = np.convolve(arc, np.ones(k) / k, mode='same')
mus_gain = mus_gain * arc
mus = mus * mus_gain[:, None]
# 头 0.3s 淡入、尾 1.2s 淡出
fi = int(0.30 * SR)
mus[:fi] *= np.linspace(0, 1, fi)[:, None]
fo = int(1.2 * SR)
mus[-fo:] *= np.linspace(1, 0, fo)[:, None]

# ---------------- 音效 ----------------
rng = np.random.default_rng(7)


def lowpass(x, fc):
    c = math.exp(-2 * math.pi * fc / SR)
    out = np.zeros_like(x)
    st = 0.0
    for i in range(len(x)):
        st = c * st + (1 - c) * x[i]
        out[i] = st
    return out


def thump(dur=0.34, amp=0.12, f0=86.0):
    """低频闷响：剪点上的“落地”，没有高频扫刷"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    env = (1 - np.exp(-t * 120)) * np.exp(-t * 9.0)
    body = np.sin(2 * math.pi * f0 * t) + 0.32 * np.sin(2 * math.pi * f0 * 1.8 * t)
    return body * env * amp


def softtick(dur=0.05, amp=0.05):
    """极轻的气口：800Hz 以下的一小团棉，不是噪声扫频"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = lowpass(rng.normal(0, 1, n), 700)
    return noise * np.exp(-t * 60) * amp


def impact(dur=0.52, amp=0.4):
    n = int(dur * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * math.pi * 58 * t) * np.exp(-t * 8.0)
    sub = np.sin(2 * math.pi * 40 * t) * np.exp(-t * 11.0) * 0.5
    return (body + sub) * amp


def swell(dur=1.6, amp=0.05):
    """起手用的低频呼吸，替代 riser 噪声"""
    n = int(dur * SR)
    t = np.linspace(0, 1, n)
    f = 52 + 70 * t ** 1.5
    ph = np.cumsum(2 * math.pi * f / SR)
    env = np.sin(np.pi * t) ** 2
    return np.sin(ph) * env * amp


sfx = np.zeros(TOTAL_SAMPLES, dtype=np.float32)


def add(sig, at_sec):
    p = int(round(at_sec * SR))
    if p < 0:
        return
    e = min(len(sfx), p + len(sig))
    sfx[p:e] += sig[:e - p]


# 起手：低频上浮 + 第一下落地，不用噪声
add(swell(1.8, 0.05), 0.0)
add(thump(0.40, 0.13), 0.0)
for r, s in zip(runs, SEG):
    t = r['startFrame'] / FPS
    if t <= 0.01:
        continue
    # 只在大结构点上给一下低频落地，音量压得很低
    add(thump(0.32, 0.085 if s['kind'] == 'insert' else 0.075), max(0, t - 0.02))
    add(softtick(0.05, 0.030), max(0, t - 0.01))
    # 段内换镜：只有气口，没有刷声
    for b, (at, *_rest) in enumerate(s['beats']):
        if b > 0:
            add(softtick(0.04, 0.016), t + at)
# 重点落点
for r, s in zip(runs, SEG):
    for (cs, ce, txt, style) in s['cues']:
        tt = r['startFrame'] / FPS + (cs - s['src'][0]) / s['rate']
        if style == 'bang':
            add(impact(0.60, 0.42), tt)
        if style == 'amber' and txt in ('美味',):
            add(impact(0.42, 0.22), tt)
add(impact(0.50, 0.18), (total_frames - int(END_CARD * FPS)) / FPS)


# 房间底噪：用源片自己的静默段，避免切点掉进数字真空
rt0 = int(44.6 * SR)
rt = src[rt0:rt0 + int(1.0 * SR)].copy()
rt = rt - rt.mean()
if rt.std() < 1e-5:
    rt = np.zeros_like(rt)
rt = np.tile(rt, int(np.ceil(TOTAL_SAMPLES / len(rt))))[:TOTAL_SAMPLES]
rt = rt / (np.sqrt((rt ** 2).mean()) + 1e-9) * 0.0032
room = rt[:, None] * np.ones((1, 2), dtype=np.float32)

mix = bed[:, None] + mus + sfx[:, None] + room
peak = np.abs(mix).max()
mix = mix / peak * 0.96
# 轻微软压，压住极值
mix = np.tanh(mix * 1.06) / np.tanh(1.06)

import os
os.makedirs('public/audio/jj', exist_ok=True)
out = wave.open(OUT_WAV, 'w')
out.setnchannels(2)
out.setsampwidth(2)
out.setframerate(SR)
out.writeframes((mix * 32767).astype(np.int16).tobytes())
out.close()

# ---------------- 导出 TS 时间轴 ----------------
runs_out = []
for r, s in zip(runs, SEG):
    cues = []
    for (cs, ce, txt, style) in s['cues']:
        f0 = r['startFrame'] + int(round((cs - s['src'][0]) / s['rate'] * FPS))
        f1 = r['startFrame'] + int(round((ce - s['src'][0]) / s['rate'] * FPS))
        cues.append(dict(start=f0, end=f1, text=txt, style=style))
    runs_out.append(dict(
        startFrame=r['startFrame'],
        frames=r['frames'],
        srcIn=s['src'][0],
        srcOut=s['src'][1],
        rate=s['rate'],
        kind=s['kind'],
        beats=[dict(at=b[0], zoom=b[1], fx=b[2], fy=b[3]) for b in s['beats']],
        cues=cues,
    ))

ts = "// AUTO-GENERATED by scripts/build_audio.py — 不要手改\nexport const FPS = 30;\nexport const DURATION = %d;\nexport type Cue = {start:number; end:number; text:string; style:string};\nexport type Beat = {at:number; zoom:number; fx:number; fy:number};\nexport type Run = {startFrame:number; frames:number; srcIn:number; srcOut:number; rate:number; kind:'talk'|'insert'; beats:Beat[]; cues:Cue[]};\nexport const RUNS: Run[] = %s;\n" % (
    total_frames, json.dumps(runs_out, ensure_ascii=False, indent=1))
open(OUT_TS, 'w').write(ts)

print('segments', len(runs))
print('total frames', total_frames, '=', total_frames / FPS, 's')
print('wav', os.path.getsize(OUT_WAV) / 1e6, 'MB')
print('voice rms after cut', float(np.sqrt((bed ** 2).mean())))
