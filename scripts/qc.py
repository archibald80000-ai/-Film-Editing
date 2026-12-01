#!/usr/bin/env python3
"""
成片质检（可量化项）。

检查：分辨率 / 帧率、音频峰值、字幕停留、合规词扫描。
依赖：ffprobe / ffmpeg 在 PATH；字幕可选传 .srt。

用法：
  python3 qc.py video.mp4 [--srt subtitle.srt]
退出码：0 全部通过；1 存在未通过项。
"""

import argparse
import json
import re
import subprocess
import sys

EXPECTED_W = 1080
EXPECTED_H = 1920
EXPECTED_FPS = 30
MAX_AUDIO_PEAK = 0.98
MIN_CAPTION_HOLD_S = 0.79

# 合规禁用词（品牌口径）
BANNED_WORDS = ["最", "第一", "顶级", "唯一", "百分百", "疗效", "调理", "滋补", "治病"]
PRICE_PATTERN = re.compile(r"\d+(?:\.\d+)?\s*(?:元|块|块钱|￥|¥)")


def probe_video(path):
    cmd = [
        "ffprobe", "-v", "error", "-print_format", "json",
        "-show_streams", "-show_format", path,
    ]
    out = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def audio_peak(path):
    cmd = [
        "ffmpeg", "-i", path, "-af", "astats=metadata=1:reset=1",
        "-f", "null", "-",
    ]
    out = subprocess.run(cmd, capture_output=True, text=True)
    peaks = [float(m) for m in re.findall(r"Peak level dB:\s*(-?\d+(?:\.\d+)?)", out.stderr)]
    if not peaks:
        return None
    # dB -> linear
    return max(10 ** (db / 20) for db in peaks)


def parse_srt(path):
    entries = []
    with open(path, encoding="utf-8") as f:
        blocks = re.split(r"\n\s*\n", f.read().strip())
    for block in blocks:
        lines = [l for l in block.splitlines() if l.strip()]
        if len(lines) < 3:
            continue
        m = re.match(
            r"(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)",
            lines[1],
        )
        if not m:
            continue
        g = [int(x) for x in m.groups()]
        start = g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000
        end = g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000
        text = " ".join(lines[2:])
        entries.append({"start": start, "end": end, "text": text})
    return entries


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--srt")
    args = ap.parse_args()

    failures = []
    results = []

    meta = probe_video(args.video)
    vstreams = [s for s in meta["streams"] if s["codec_type"] == "video"]
    if vstreams:
        v = vstreams[0]
        w, h = int(v["width"]), int(v["height"])
        fps_num, fps_den = v["r_frame_rate"].split("/")
        fps = int(fps_num) / int(fps_den)
        results.append(f"分辨率 {w}×{h}（要求 {EXPECTED_W}×{EXPECTED_H}）")
        if (w, h) != (EXPECTED_W, EXPECTED_H):
            failures.append("分辨率不符")
        results.append(f"帧率 {fps:.2f}fps（要求 {EXPECTED_FPS}）")
        if abs(fps - EXPECTED_FPS) > 0.5:
            failures.append("帧率不符")

    peak = audio_peak(args.video)
    if peak is not None:
        results.append(f"音频峰值 {peak:.3f}（上限 {MAX_AUDIO_PEAK}）")
        if peak > MAX_AUDIO_PEAK:
            failures.append("音频峰值超限")
    else:
        results.append("未读到音频峰值")

    if args.srt:
        entries = parse_srt(args.srt)
        for e in entries:
            hold = e["end"] - e["start"]
            if hold < MIN_CAPTION_HOLD_S:
                failures.append(f"字幕停留过短：{e['text'][:12]} ({hold:.2f}s)")
            if PRICE_PATTERN.search(e["text"]):
                failures.append(f"出现价格数字：{e['text']}")
            for word in BANNED_WORDS:
                if word in e["text"]:
                    failures.append(f"出现禁用词「{word}」：{e['text']}")
        results.append(f"字幕 {len(entries)} 条已扫描")

    print("=== 质检结果 ===")
    for r in results:
        print(" -", r)
    if failures:
        print("\n未通过：")
        for f in failures:
            print(" ✗", f)
        return 1
    print("\n全部通过 ✓")
    return 0


if __name__ == "__main__":
    sys.exit(main())
