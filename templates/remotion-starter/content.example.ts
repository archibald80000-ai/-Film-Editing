// 分镜文案与素材路径。改词、换图只改这个文件，不动组件。

export interface Shot {
  /** 静态图相对 public 的路径 */
  image: string;
  /** 字幕 / 配音文案 */
  caption: string;
  /** 本镜时长（秒），默认 4 */
  durationSec?: number;
}

export const composition = {
  id: 'JiYangJiaStory',
  width: 1080,
  height: 1920,
  fps: 30,
  bpm: 120,
};

export const shots: Shot[] = [
  { image: 'shots/01.png', caption: '不小心开进这个社区，他问我图什么' },
  { image: 'shots/02.png', caption: '想看我三个月关门，发现我四点就在等一车菜' },
  { image: 'shots/03.png', caption: '想挑我秤上的毛病，发现我总多给一把葱' },
  { image: 'shots/04.png', caption: '想说我撑不过冬天，发现我给人留了软一点的菜' },
  { image: 'shots/05.png', caption: '想笑我只会熬汤，发现那锅汤从六点熬到十点' },
  { image: 'shots/06.png', caption: '想让我涨点价，发现我把临期的挑出来自己吃' },
  { image: 'shots/07.png', caption: '想问我图什么，我说图你下周还来' },
  {
    image: 'shots/08.png',
    caption: '',
    durationSec: 3,
  },
];

export const ending = {
  address: '积养家・爱野天然食材｜昌平回龙观国风美唐｜抖音团购可约',
  qr: 'qr.png',
  logo: 'img/logo-mark.png',
};
