# 仓库交接与维护说明

## 仓库沿革

- 本仓库原为 Remotion 上游 fork 镜像，main 历史中曾携带约 1.65 万个上游源码文件。
- 2026-12-01 已用孤儿提交（无父历史）整树替换为「积养家新媒体技能库」，main 当前只包含本目录的知识库文件。
- 入口与目录见 `README.md`；品牌口径与合规红线以 `docs/brand/` 为准。

## 当前状态

- 默认分支：`main`；内容为品牌事实、剪辑 SOP、案例复盘、模板、脚本与可挂载技能。
- 旧的 Remotion issue 命名分支与发布标签仍残留在远端引用上，不影响 main 阅读；清理后需在 Gitee 设置页触发仓库 GC 回收体积。
- 另有仓库 `archibald80000/moni-ceshi` 与本库无关，不要改动。

## 日常维护约定

1. 新增成片复盘：先写 `docs/recipes/`，再把可复用参数沉淀到 `docs/workflow/`。
2. 品牌文案改动只改 `docs/brand/voice-and-copy.md` 与对应 content 配置，不在脚本里硬编码广告词。
3. 脚本改动后必须在样例素材上跑通 `scripts/qc.py`，再提交。
4. 原片、配音、BGM、logo 源文件、二维码原图、成片导出一律不入库，约定见 `docs/references/source-material.md`。

## 权限说明

- Gitee 侧 MCP 连接器只开放读取与 Issue / PR / Release / 建仓类操作，没有文件级创建 / 更新 / 删除接口；文件变更通过本机 git（SSH）推送。
- GitHub 同名仓库 `archibald80000-ai/-Film-Editing` 为镜像源，main 已同步为同一知识库提交；如后续在 Gitee 手工触发「强制同步」，以 GitHub main 为准。
