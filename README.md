# 积养家新媒体技能库（film-editing）

面向「积养家・爱野天然食材」门店短视频与口播剪辑的可复用规范、模板、脚本与案例复盘。
目标：让接手剪辑的人（人或 AI）照着这套库，用 AI 辅助完成从原始素材到合规成片的全流程，保持品牌口径、视觉与声音一致。

## 这个仓库是什么

- **品牌口径**：品牌事实、配色、字体、语气与合规红线，见 `docs/brand/`。
- **工作流 SOP**：从素材准备、粗剪、字幕、声音、调色、转场到质检的标准流程，见 `docs/workflow/`。
- **案例复盘（配方）**：已发布成片的分镜、参数与踩坑，见 `docs/recipes/`。
- **模板**：剪辑单、SRT 字幕、Remotion 工程骨架，见 `templates/`。
- **可运行脚本**：母带音频生成、成片质检，见 `scripts/`。
- **可挂载技能**：面向 Agent 的 5 个 SKILL.md，见 `skills/`。

## 快速开始

1. 读 `docs/brand/brand-facts.md`，确认品牌事实与合规红线。
2. 按内容类型选配方：
   - 真人出镜口播 → `docs/recipes/talking-head-1122.md`
   - 手书 / 画刊式竖屏短片 → `docs/recipes/handdrawn-zine-35s.md`
3. 复制 `templates/edit-board-template.md` 填剪辑单，复制 `templates/srt-template.srt` 出字幕。
4. 出片前跑 `scripts/qc.py` 过质检清单。

## 目录结构

```
docs/
  brand/      品牌事实、视觉规范、语气文案口径
  workflow/    准备、剪辑 SOP、字幕、声音、调色、转场、质检
  recipes/     口播案例复盘、手书短片复盘、分镜模板
  references/  踩坑记录、素材来源约定、FAQ
assets/       色板与可复用视觉参数
templates/    剪辑单、SRT、Remotion 骨架
scripts/      母带生成 build_audio.py、质检 qc.py
skills/       Agent 可挂载技能：口播剪辑、字幕、声音总线、品牌包、合规检查
```

## 合规红线（任何成片必须过）

- 不出现价格数字；不出现「最」「第一」等绝对化表述；不写养生、功效类承诺。
- 语气自嘲、平实，不卖惨、不喊口号。
- 原始素材（原片、配音、高清大图、成片）不入库；仓库只存口径、模板、脚本与复盘。

## 仓库维护约定

- 新增配方时，先在 `docs/recipes/` 写复盘，再把可复用参数沉淀到 `docs/workflow/`。
- 文案改动只改 `docs/brand/voice-and-copy.md` 与各 `content` 配置，不在脚本里硬编码广告词。
- 脚本改动后必须在样例素材上跑通 `scripts/qc.py`。
