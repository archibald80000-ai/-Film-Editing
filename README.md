# 积养家 Remotion 剪辑工程（源码归档分支）

> 分支：`remotion-project`；知识库规范、SOP、模板与案例复盘在默认分支 `main`。
> 本分支只保留工程源码与配置，私有素材（原片、配音、BGM、字体、logo、二维码、成片）不入库，按 `main` 分支 `docs/references/source-material.md` 的约定存放在本地。

## 工程内容

Remotion 4.0.545 竖屏（1080×1920 / 30fps）工程，`src/Root.tsx` 注册了 4 个 composition：

| Composition ID | 组件 | 用途 | 帧数 |
| --- | --- | --- | --- |
| `Jiyangjia-Brand` | `Brand30.tsx` | 30 秒品牌短片 | 924 |
| `JiYangJiaStory` | `Story.tsx` | 35 秒手书画刊式短片 | 1050 |
| `JiYangJiaReal` | `RealStory.tsx` | 35 秒实拍 + AI 动效版 | 1050 |
| `JishaoEdit` | `JishaoEdit.tsx` | 1122 口播剪辑版，时长由 `edit.generated.ts` 导出 | 按生成时间轴 |

## 目录

```
src/
  index.ts            Remotion 入口
  Root.tsx            注册上述 composition
  content.ts          文案、时间轴参数、素材路径（改词只改这里）
  theme.ts            配色与字体层级
  Brand30.tsx / Story.tsx / RealStory.tsx / JishaoEdit.tsx
  Layers.tsx / Type.tsx  通用图层与字幕组件
  edit.generated.ts   口播时间轴（由 scripts/build_audio.py 生成）
scripts/
  build_audio.py      母带音频 + 口播时间轴生成脚本
package.json / remotion.config.ts / tsconfig.json / eslint.config.mjs
```

## 本地运行

私有素材需先放回本地 `public/` 目录（路径见 `src/content.ts`）：

```console
npm i --loglevel=error
npm run dev          # Remotion Studio 预览
npx remotion render # 导出成片
```

## 未入库的本地素材（不要提交）

- `public/clips/`：门店实拍原片；`public/audio/`：配音与母带；`public/bgm.mp3`：背景音乐
- `public/fonts/`：字体文件；`public/img/`：logo 源图；`public/shots/`：分镜静帧；`public/jj/`：口播原片；`public/qr.png`：团购二维码
- `out/`：渲染导出成片；`node_modules/`：依赖

## 与知识库 main 分支的关系

- `main`：品牌口径、剪辑 SOP、案例复盘、模板、可挂载技能与可复用脚本（不包含工程源码）。
- `remotion-project`：历史工程源码归档，便于回溯已发布成片的实现方式；新成片优先按 `main` 的 SOP 与模板制作。
