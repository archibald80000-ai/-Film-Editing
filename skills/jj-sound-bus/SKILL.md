---
name: jj-sound-bus
description: 积养家声音总线处理。人声修饰、BGM duck、低频切点音效、房间底噪与母带限制；禁用扫频 whoosh / riser 类刷声动效。
---

# 声音总线技能

## 四层

1. **人声**：90Hz 高通；30ms 包络轻压，+12dB 上限，指数 0.62；峰值 0.86。
2. **音乐**：基量 0.245；说话段 duck 到 30%；起 40ms、落 350ms；弧线 0.78→1.16→0.55。
3. **音效**：thump 86Hz / 0.075；softtick 700Hz 低通 / 0.030；impact 58+40Hz；swell 52→122Hz。
4. **底噪**：RMS 0.0032 铺满，衔接处交叉淡化。

## 母带

- 峰值 ≤0.98；tanh 软压，不硬削波；导出 48kHz AAC。

## 禁用

- 噪声扫频 whoosh / riser；切点 2–8kHz 与 80–400Hz 比 >0.35 的「刷声」。
- 段间电子静音空洞。

## 参考与工具

- 参数口径：`docs/workflow/sound.md`
- 方案生成：`scripts/build_audio.py --segments segments.json --dry-run`
- 峰值检查：`scripts/qc.py`
