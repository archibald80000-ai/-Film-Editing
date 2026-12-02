# Remotion 上游框架核心源码归档（upstream-remotion 分支）

> 本分支为 Remotion 官方仓库的**核心源码参考快照**，供 AI 剪辑与工程实现查阅；不是可直接安装的 monorepo 工作区，运行时依赖仍通过 npm 安装。
> 知识库规范在默认分支 `main`；自有成片工程在 `remotion-project` 分支。

## 来源

- 上游仓库：https://github.com/remotion-dev/remotion
- 快照提交：`9d643108808e4ee9a2863afc2085e2f10aa4c0e9`（2026-12-01，Merge PR #13706）
- 收录范围：核心运行时包、渲染器、CLI、常用效果/媒体/字幕/图形包，以及面向作者的 Agent 技能与说明文档 Markdown。

## 收录的包（packages/）

| 目录 | npm 包 | 用途 |
| --- | --- | --- |
| core | `remotion` | 核心 React 渲染框架 |
| renderer | `@remotion/renderer` | 服务端渲染 |
| cli | `@remotion/cli` | 命令行 / Studio 入口 |
| bundler / browser-bundler | `@remotion/bundler`、`@remotion/browser-bundler` | 打包 |
| media | `@remotion/media` | 视频 / 音频组件 |
| captions | `@remotion/captions` | 字幕 |
| effects | `@remotion/effects` | 内置视觉效果 |
| shapes | `@remotion/shapes` | 矢量图形 |
| transitions | `@remotion/transitions` | 转场 |
| animation-utils / layout-utils / timeline-utils | 同名 utils | 动画、布局、时间轴工具 |
| paths | `@remotion/paths` | 路径几何 |
| media-utils | `@remotion/media-utils` | 媒体工具 |
| video-matting | `@remotion/video-matting` | 抠像 |
| gif / lottie / noise / light-leaks / motion-blur / sfx / preload / convert / webcodecs / fonts / zod-types / typescript-tools / test-utils / player / player-a11y | 对应 @remotion 包 | 附属能力 |
| skills | `@remotion/skills` | Remotion 官方 Agent 技能说明 |

## 收录的文档（packages/docs/）

- `docs/`：官方参考文档 Markdown（组件、API、效果、音频、字幕等）
- `effects/`、`elements/`：效果与元素文档
- `blog/`、`learn/`、`new-docs/`、`success-stories/`：博客与案例文章

## 未收录（在上游仓库可随时拉取）

- 模板与示例工程（`template-*`、`example*`、`jonnys-videos`）
- 云服务与部署集成（`lambda*`、`cloudrun`、`vercel`、`sdk`）
- Studio 应用本体与服务端（`studio*`、`browser-studio`）
- 原生 compositor 预编译二进制包、Chrome 编译、Docker、Whisper/语音第三方集成
- 品牌、官网落地页、设计素材、CI 配置、测试夹具、ESLint/插件脚手架
- 文档站静态资源（`static/`、`public/`）与站点构建代码

## 许可

源码版权归 Remotion 作者所有，许可条款以根目录 `LICENSE.md` 为准；部分实体商用需遵守 Remotion 公司许可。本分支仅作内部参考归档。
