# 远端仓库改造交接说明

目标仓库：`archibald80000/film-editing`（Gitee，public，默认分支 `main`）。
现状：`main` 是一份 Remotion 上游源码镜像，约 1.65 万个无关文件；远端另有数十个以 Remotion issue 命名的分支。
本仓库内容（本目录）是改造后的「积养家新媒体技能库」。

## 改造前需要确认

1. **整树替换**：main 上的 Remotion 源码文件将全部清除，历史是否一并重写需确认。
2. **远端分支**：数十个 Remotion issue 分支是否一并删除，需确认后再操作。
3. **另一仓库** `archibald80000/moni-ceshi` 与本次改造无关，不动。
4. 强制推送 / 删除分支属于不可逆操作，执行前必须再次确认。

## 推荐操作（在有写凭证的本机执行）

```bash
# 1. 克隆空基准（不拉全量历史可先 blobless）
git clone --filter=blob:none https://gitee.com/archibald80000/film-editing.git
cd film-editing

# 2. 基于当前远端主分支开孤儿分支，丢弃上游文件历史
git checkout --orphan main-clean
git rm -rf .

# 3. 把本技能库目录的全部文件复制进来（保留 .gitignore）
#    复制完成后：
git add -A
git commit -m "重构为积养家新媒体技能库：品牌口径 / 剪辑 SOP / 复盘 / 模板 / 脚本"

# 4. 替换 main（确认后执行，会重写 main 历史）
git branch -M main
git push -f origin main

# 5. 确认无误后删除远端旧的 Remotion issue 分支（逐条核对再删）
#    git push origin --delete <branch-name>
```

## 仓库元信息（Gitee 网页后台修改）

- 仓库名称保持 `film-editing`。
- 描述改为：`积养家新媒体技能库：AI 辅助口播 / 短片剪辑规范、模板与案例复盘`。
- 主页可留空或填门店相关入口；私有素材链接不写进公开仓库。

## 不入库的内容

- 原片、配音、BGM、logo 原图、二维码、成片导出（见 `docs/references/source-material.md`）。
- 价格、未公开活动、顾客隐私画面。

## 凭证与权限说明

- 本技能库生成环境内，Gitee MCP 连接器只开放读取与 Issue / PR / Release / 建仓类操作，没有文件级创建 / 更新 / 删除接口；沙箱内也没有可用的 git 写凭证。
- 因此远端清理与推送需要在具备该仓库写权限的本机（已登录 Gitee 的 git 环境）完成，或由仓库管理员在网页后台操作。
