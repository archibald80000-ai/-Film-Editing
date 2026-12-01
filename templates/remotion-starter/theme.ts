// 品牌色板、字体与动效参数；口径见 docs/brand/visual-guidelines.md

export const palette = {
  paperGray: '#DCD8CE',
  cream: '#F4EFE1',
  warmYellow: '#E9C36B',
  ink: '#1D1812',
  softInk: '#4A4237',
  darkInk: '#140A04',
  darkCream: '#FFF4DE',
  darkCreamSoft: 'rgba(255,240,214,0.62)',
  brightYellow: '#FFC978',
};

export const font = {
  handwritten: '"ZCOOL KuaiLe", "站酷快乐体", sans-serif',
  body: 'Songti SC, "Noto Serif SC", serif',
  hud: '"HiraKakuPro", "Noto Sans SC", sans-serif',
};

export const layout = {
  safeBottom: 200,
  captionTop: 1290,
  logo: { top: 96, left: 66, width: 296 },
  shotNo: { top: 122, right: 74 },
};

export const motion = {
  /** 缓推起始 / 结束 scale */
  scaleFrom: 1.02,
  scaleTo: 1.06,
  /** 抖动幅度：度 / px */
  rotateDeg: 0.5,
  translatePx: 1.6,
  /** 打字机每字帧数 */
  framesPerChar: 3,
};
