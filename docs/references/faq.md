# FAQ

**Q：这条片应该走口播配方还是手书稿配方？**
A：有真人出镜、配音完整表达 → `recipes/talking-head-1122.md`；手绘 / 静态素材 + 逐句字幕的画刊式短片 → `recipes/handdrawn-zine-35s.md`。

**Q：没有本地素材时怎么先出工程？**
A：复制 `templates/remotion-starter/`，在 `content.example.ts` 填文案，素材路径先放占位；接入真实素材后按 `source-material.md` 存放。

**Q：配音不是本人，能不能用 AI 配音？**
A：可以，但保持「疲惫温和、口语不播音腔」的人格；成稿前按 `voice-and-copy.md` 校语气，禁用承诺式表达。

**Q：颜色能不能换成别的品牌色？**
A：默认体系是灰 / 米白 / 暖黄；换色必须先改 `assets/palette.md` 与 `visual-guidelines.md`，全片统一，不用临时杂色。

**Q：质检脚本跑不过怎么办？**
A：先看 `scripts/qc.py` 输出的是哪一项；技术项回到 `workflow/` 对应文档，文案项回到 `brand/` 合规清单，不要靠放宽阈值过关。

**Q：仓库里为什么没有原片和成片？**
A：私有素材不入库（见 `source-material.md`）；仓库只沉淀可复用的方法、模板与脚本，保证可公开协作。
