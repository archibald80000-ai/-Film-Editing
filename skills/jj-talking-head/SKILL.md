---
name: jj-talking-head
description: 积养家真人出镜口播剪辑。当任务是把门店口播原片去水词、按气口粗剪、对位画面并出成片时使用；输出符合品牌口径的竖屏口播成片结构。
---

# 口播剪辑技能

## 适用

- 有真人出镜、完整配音的门店日常分享。
- 需要在保留语气与气口的前提下压缩时长。

## 输入

- 口播原片（视频 + 同期声 / 单独配音）。
- 文案稿或 ASR 初稿。
- 可选：空镜、细节镜头、logo、二维码。

## 步骤

1. **通读标记**：完整听一遍，标语义停顿、口误、重复、长停顿。
2. **气口粗剪**：切点落在呼吸间隙；段间 `pad=0` 首尾相接，不插黑场。
3. **画面对位**：发声区间对应主体镜头；细节空镜补在句间。
4. **字幕**：调用 `jj-captions` 技能出字幕。
5. **声音**：调用 `jj-sound-bus` 技能处理总线。
6. **包装与合规**：调用 `jj-brand-pack` 与 `jj-compliance-check`。
7. **质检**：跑 `scripts/qc.py`，对照 `docs/workflow/quality-check.md`。

## 参考

- 流程：`docs/workflow/editing-sop.md`
- 复盘参数：`docs/recipes/talking-head-1122.md`
- 剪辑单：`templates/edit-board-template.md`

## 输出

- 成片工程 / 导出文件、同名 SRT、剪辑单三件套。
- 私有原片与成片不入库（见 `docs/references/source-material.md`）。
