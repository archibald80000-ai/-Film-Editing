#!/usr/bin/env python3
"""
母带音频生成参考器（积养家声音总线）。

四层结构：人声 / 音乐 duck / 音效 / 房间底噪。
默认只打印 ffmpeg 方案（--dry-run）；提供输入文件时可拼出 filter_complex。

参数口径来自 docs/workflow/sound.md：
- 人声：90Hz 高通，30ms 包络轻压，+12dB 上限，指数 0.62，峰值 0.86
- 音乐：基量 0.245，说话段 duck 到 30%，起 40ms / 落 350ms
- 音效：thump 86Hz / 0.075；softtick 700Hz 低通 / 0.030；impact 58+40Hz
- 底噪：RMS 0.0032 铺满；母带峰值 <=0.98，tanh 软压

用法：
  python3 build_audio.py --segments segments.json --dry-run
  python3 build_audio.py --vocal vocal.m4a --music bgm.mp3 --out master.wav
"""

import argparse
import json
import sys

# ---- 固定参数（与 sound.md 对齐，不要随手改）----
VOCAL_HIGHPASS = 90
VOCAL_PEAK = 0.86
MUSIC_BASE = 0.245
MUSIC_DUCK = 0.30
DUCK_ATTACK_MS = 40
DUCK_RELEASE_MS = 350
NOISE_RMS = 0.0032
MASTER_PEAK = 0.98

THUMP = {"freq": 86, "gain": 0.075}
SOFTTICK = {"freq": 700, "gain": 0.030, "lowpass": 700}
IMPACT = {"freqs": [58, 40]}


def load_segments(path):
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    # 形如 [{"start": 0.0, "end": 2.4, "label": "s1"}, ...]
    return data


def vocal_chain():
    return (
        f"highpass=f={VOCAL_HIGHPASS},"
        f"acompressor=threshold={VOCAL_PEAK}:"
        f"attack=30:release=200:ratio=4:makeup=12,"
        f"volume={VOCAL_PEAK}"
    )


def music_duck_filter(segments):
    """按发声区间生成 sidechain duck 的 volume 包络描述（方案级）。"""
    parts = []
    for seg in segments:
        parts.append(
            f"  - {seg['label']}: {seg['start']:.2f}-{seg['end']:.2f}s "
            f"-> duck {MUSIC_DUCK:.2f} (attack {DUCK_ATTACK_MS}ms, "
            f"release {DUCK_RELEASE_MS}ms)"
        )
    return "\n".join(parts)


def build_plan(segments):
    plan = {
        "master": {"peak": MASTER_PEAK, "limiter": "tanh soft clip"},
        "vocal": {
            "highpass_hz": VOCAL_HIGHPASS,
            "peak": VOCAL_PEAK,
            "compressor": "attack=30ms, makeup=+12dB, ratio=4",
        },
        "music": {
            "base": MUSIC_BASE,
            "duck": MUSIC_DUCK,
            "attack_ms": DUCK_ATTACK_MS,
            "release_ms": DUCK_RELEASE_MS,
        },
        "noise": {"rms": NOISE_RMS, "fill": "full duration"},
        "sfx": {"thump": THUMP, "softtick": SOFTTICK, "impact": IMPACT},
        "duck_segments": segments,
    }
    return plan


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--segments", help="发声区间 JSON")
    ap.add_argument("--vocal", help="人声音频")
    ap.add_argument("--music", help="BGM")
    ap.add_argument("--out", default="master.wav")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    segments = load_segments(args.segments) if args.segments else []
    plan = build_plan(segments)

    if args.dry_run or not (args.vocal and args.music):
        print(json.dumps(plan, ensure_ascii=False, indent=2))
        print("\n# duck 区间:\n" + music_duck_filter(segments))
        return 0

    # 真实拼接：人声链 + 音乐基量 + 底噪，母带软压。
    # 音效在剪辑软件 / 时间轴上按切点对位，这里不自动铺。
    cmd = [
        "ffmpeg",
        "-i", args.vocal,
        "-i", args.music,
        "-filter_complex",
        f"[0:a]{vocal_chain()}[v];"
        f"[1:a]volume={MUSIC_BASE}[m];"
        f"[v][m]amix=inputs=2:duration=longest,"
        f"alimiter=limit={MASTER_PEAK},anorm=RMS",
        args.out,
    ]
    print(" ".join(cmd))
    return 0


if __name__ == "__main__":
    sys.exit(main())
