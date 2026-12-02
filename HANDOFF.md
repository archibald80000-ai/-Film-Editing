# 仓库交接与维护说明

## 仓库沿革

- 本仓库原为 Remotion 上游 fork 镜像，main 历史中曾携带约 1.65 万个上游源码文件。
- 2026-12-01 已用孤儿提交（无父历史）整树替换为「积养家新媒体技能库」，main 当前只包含本目录的知识库文件。
- 入口与目录见 `README.md`；品牌口径与合规红线以 `docs/brand/` 为准。

## 当前状态

- 默认分支：`main`；内容为品牌事实、剪辑 SOP、案例复盘、模板、脚本与可挂载技能，共 34 个文件；GitHub main 最新提交 `a2df8ff`，Gitee main 停在 `a4d5086`（屏蔽未同步）。
- 归档分支 `remotion-project`：本机自有 Remotion 剪辑工程源码（4 个 composition：Brand30 / JiYangJiaStory / JiYangJiaReal / JishaoEdit），不含原片、配音、BGM、字体、logo、二维码、成片等私有素材；已推到 GitHub，Gitee 解除屏蔽后需同步该分支。工程本地目录 `../jiyangjia-video/`。
- 归档分支 `upstream-remotion`：Remotion 官方上游核心源码快照（上游提交 `9d64310`，2026-12-01），含 32 个核心包、官方 Agent 技能与文档 Markdown；模板示例、云部署、Studio 应用、原生二进制与站点静态资源未收录，清单见该分支 `UPSTREAM.md`。Gitee 解除屏蔽后需同步该分支。
- Gitee 旧 Remotion 分支（557 个）与标签（941 个）已通过网页接口全部删除；上游完整 monorepo 仍在父仓库 `remotion-dev/remotion`，需要时可重新拉取。
- **遗留问题（2026-12-01）**：旧 Remotion pack 对象尚未被 Gitee 服务端 GC 回收，仓库仍约 4.39GB、超过 1GB 配额，仓库被屏蔽、git 推拉锁定，网页解除屏蔽次数已用尽。解除方式二选一：
  1. 到 Gitee 反馈仓库 `oschina/git-osc` 提单，申请人工服务端 GC 或临时放行一次瘦身推送；
  2. 删除该仓库后用同名 `film-editing` 重建，再从备份推送 KB。
- 备份：GitHub `archibald80000-ai/-Film-Editing` main 与本机 `film-editing-kb/` 目录均为完整 KB，重建时直接复用。
- 另有仓库 `archibald80000/moni-ceshi` 与本库无关，不要改动。

## 日常维护约定

1. 新增成片复盘：先写 `docs/recipes/`，再把可复用参数沉淀到 `docs/workflow/`。
2. 品牌文案改动只改 `docs/brand/voice-and-copy.md` 与对应 content 配置，不在脚本里硬编码广告词。
3. 脚本改动后必须在样例素材上跑通 `scripts/qc.py`，再提交。
4. 原片、配音、BGM、logo 源文件、二维码原图、成片导出一律不入库，约定见 `docs/references/source-material.md`。

## 权限说明

- Gitee 侧 MCP 连接器只开放读取与 Issue / PR / Release / 建仓类操作，没有文件级创建 / 更新 / 删除接口；文件变更通过本机 git（SSH）推送。
- GitHub 同名仓库 `archibald80000-ai/-Film-Editing` 为镜像源，main 已同步为同一知识库提交；如后续在 Gitee 手工触发「强制同步」，以 GitHub main 为准。
