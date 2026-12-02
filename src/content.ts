/**
 * 所有文案、时间轴与素材路径都集中在这里，改词只改这个文件。
 * 时间轴：8 镜 × 4s + 结尾留白 3s = 35s（1050 帧 @30fps）
 */

export const VIDEO = {
	width: 1080,
	height: 1920,
	fps: 30,
	sceneFrames: 120, // 每镜 4s
	tailFrames: 90, // 结尾停留 3s（放地址条与团购码）
	flashFrames: 6, // 白场闪切长度
} as const;

export const STYLE = {
	// 字幕
	subtitleSize: 72,
	subtitleSafeBottom: 200,
	charStagger: 2, // 每个字间隔 2 帧（约 15 字/秒）
	charInFrames: 7,
	// 画面
	scaleFrom: 1.02,
	scaleTo: 1.06,
	jitterRotate: 0.5, // ±0.5 度
	jitterTranslate: 1.6, // px
} as const;

export type Scene = {
	shot: string;
	line: string;
};

/** 7 句台词 + 第 8 镜的门头收尾 */
export const SCENES: Scene[] = [
	{shot: 'shots/01.png', line: '不小心开进这个社区，他问我图什么'},
	{shot: 'shots/02.png', line: '想看我三个月关门，发现我四点就在等一车菜'},
	{shot: 'shots/03.png', line: '想挑我秤上的毛病，发现我总多给一把葱'},
	{shot: 'shots/04.png', line: '想说我撑不过冬天，发现我给人留了软一点的菜'},
	{shot: 'shots/05.png', line: '想笑我只会熬汤，发现那锅汤从六点熬到十点'},
	{shot: 'shots/06.png', line: '想让我涨点价，发现我把临期的挑出来自己吃'},
	{shot: 'shots/07.png', line: '想问我图什么，我说图你下周还来'},
	{shot: 'shots/08.png', line: ''},
];

/** 第 8 镜的地址条 / 团购入口 */
export const OUTRO = {
	title: '积养家・爱野天然食材',
	address: '昌平回龙观国风美唐',
	cta: '抖音团购可约',
	qr: 'qr.png',
	sign: {text: '积养家・爱野', top: 540, size: 70, rotate: -2},
} as const;

/** 音频素材 */
export const AUDIO = {
	bgm: 'bgm.mp3',
	bgmVolume: 0.62,
	voVolume: 1,
	vo: (index: number) => `audio/vo/line${index + 1}.wav`,
	vo2: (index: number) => `audio/vo2/line${index + 1}.wav`,
};

/**
 * 实拍版画面配置：用 public/clips 里的真实门店素材，
 * rate 用慢放把 2.2–4s 的原片铺满 4s 一镜；focus 决定取景重心。
 */
export const REAL = {
	grade: 'saturate(0.44) contrast(1.05) brightness(1.02)',
	shots: [
		{clip: 'clips/store.mp4', rate: 0.55, zoomFrom: 1.12, zoomTo: 1.2, focus: '50% 46%'},
		{clip: 'clips/deliver.mp4', rate: 0.95, zoomFrom: 1.08, zoomTo: 1.16, focus: '52% 46%'},
		{clip: 'clips/knife.mp4', rate: 1.0, zoomFrom: 1.18, zoomTo: 1.28, focus: '48% 56%'},
		{clip: 'clips/hall2.mp4', rate: 0.7, zoomFrom: 1.26, zoomTo: 1.36, focus: '36% 74%'},
		{clip: 'clips/steam.mp4', rate: 1.0, zoomFrom: 1.14, zoomTo: 1.24, focus: '50% 46%'},
		{clip: 'clips/serve2.mp4', rate: 0.87, zoomFrom: 1.14, zoomTo: 1.24, focus: '50% 56%'},
		{clip: 'clips/deliver2.mp4', rate: 0.82, zoomFrom: 1.1, zoomTo: 1.18, focus: '50% 44%'},
		{clip: 'clips/store.mp4', rate: 0.5, zoomFrom: 1.2, zoomTo: 1.32, focus: '52% 30%', loop: true},
	],
} as const;
