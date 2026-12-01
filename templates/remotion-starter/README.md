# Remotion 起步模板（积养家竖屏短片）

## 规格

- Composition：`JiYangJiaStory`
- 尺寸：1080×1920；帧率：30fps；时长：35s（1050 帧）
- 8 个 Scene：前 7 镜各 4s（120 帧），第 8 镜 3s（90 帧）

## 文件

- `content.example.ts`：分镜文案、素材路径、片尾信息；改词只改这里。
- `theme.ts`：色板、字体、安全区与动效参数。
- `Root.tsx`：注册 composition。
- `JishaoEdit.example.tsx`：主组件——静态图缓推 + 低频抖动、打字机字幕、片尾地址条与二维码。

## 素材（私有，不入库）

- 分镜图：`public/shots/01.png` … `08.png`
- 背景音乐：`public/bgm.mp3`（120bpm，切点对齐 0 / 4 / 8… 秒）
- 团购码：`public/qr.png`
- Logo：`public/img/logo-mark.png`

## 使用

1. 复制本目录到 Remotion 工程根。
2. 把 `content.example.ts` 改名 `content.ts`，填真实文案与素材路径。
3. `npm run dev` 预览；`npx remotion render JiYangJiaStory out.mp4` 导出。

## 注意

- 字幕底部安全区 200px；手书字幕 72px，站酷快乐体。
- 转场不用白场闪切；段间硬切，切点贴鼓点。
- 合规红线见仓库 `docs/brand/brand-facts.md`。
