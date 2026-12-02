import React from 'react';
import {Audio, Video} from '@remotion/media';
import {
	AbsoluteFill,
	Easing,
	Img,
	Sequence,
	interpolate,
	staticFile,
	useCurrentFrame,
} from 'remotion';
import {DURATION, FPS, RUNS, type Run} from './edit.generated';
import {Grain} from './Layers';
import {C, SANS, SERIF} from './theme';

const SRC = 'jj/1122.mp4';
const W = 1080;
const H = 1920;

/* ------------------------------------------------------------------ */
/* 单段画面：帧网格切片 + 硬切重构 + 冲击回弹                          */
/* ------------------------------------------------------------------ */
const ShotRun: React.FC<{run: Run; index: number}> = ({run, index}) => {
	const frame = useCurrentFrame();
	let bi = 0;
	for (let i = 0; i < run.beats.length; i++) {
		if (frame >= run.beats[i].at * FPS - 1) bi = i;
	}
	const beat = run.beats[bi];
	const since = frame - beat.at * FPS;
	// 切进来先冲 6% 再回落，像镜头撞上来
	const recoil = interpolate(since, [0, 9], [1.055, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.2, 0.9, 0.2, 1),
	});
	const zoom = beat.zoom * recoil;
	// 手持呼吸抖动
	const rot = Math.sin(frame * 0.63 + index * 1.7) * 0.42 + Math.sin(frame * 1.77 + index) * 0.12;
	const tx = Math.sin(frame * 1.31 + index) * 1.5;
	const ty = Math.cos(frame * 1.07 + index * 1.3) * 1.2;

	const fx = Math.min(0, Math.max(W - W * zoom, W / 2 - beat.fx * W * zoom));
	const fy = Math.min(0, Math.max(H - H * zoom, H / 2 - beat.fy * H * zoom));

	// 切点的“见光”：前 10 帧亮度与饱和微微抬起再落回，替代白场闪
	const bloom = Math.exp(-Math.max(0, since) / 4.2);
	const lift = 1 + 0.09 * bloom;
	const sat = 0.92 + 0.05 * bloom;

	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#0c0a08'}}>
			<AbsoluteFill style={{rotate: `${rot}deg`, scale: 1.02, translate: `${tx}px ${ty}px`}}>
				<Video
					src={staticFile(SRC)}
					trimBefore={Math.round(run.srcIn * FPS)}
					playbackRate={run.rate}
					volume={0}
					style={{
						position: 'absolute',
						left: 0,
						top: 0,
						width: W,
						height: H,
						objectFit: 'cover',
						transformOrigin: '0 0',
						transform: `translate(${fx}px, ${fy}px) scale(${zoom})`,
						filter: `contrast(1.09) saturate(${(sat - 0.05).toFixed(3)}) hue-rotate(-5deg) brightness(${lift.toFixed(3)})`,
					}}
				/>
			</AbsoluteFill>

			{/* 暖黄 wash，把实拍压回灰+米白+暖黄 */}
			<AbsoluteFill
				style={{
					background:
						'linear-gradient(180deg, rgba(233,195,107,0.18) 0%, rgba(233,195,107,0.05) 40%, rgba(233,195,107,0.14) 100%)',
					mixBlendMode: 'soft-light',
				}}
			/>
			<AbsoluteFill style={{background: 'rgba(58,52,42,0.10)', mixBlendMode: 'multiply'}} />
			{/* 暗角 */}
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(ellipse 76% 54% at 50% 42%, rgba(0,0,0,0) 38%, rgba(14,11,8,0.46) 100%)',
				}}
			/>
			{/* 顶部压暗，给字幕区留出干净底色 */}
			<AbsoluteFill
				style={{
					background:
						'linear-gradient(180deg, rgba(12,9,6,0.34) 0%, rgba(12,9,6,0) 22%, rgba(12,9,6,0) 70%, rgba(12,9,6,0.30) 100%)',
				}}
			/>
		</AbsoluteFill>
	);
};

/* ------------------------------------------------------------------ */
/* 转场光：不再白场闪，改成镜头前的一团暖光溢出（见光即走）            */
/* ------------------------------------------------------------------ */
const Glow: React.FC = () => {
	const frame = useCurrentFrame();
	let g = 0;
	for (const r of RUNS) {
		for (const b of r.beats) {
			const at = r.startFrame + Math.round(b.at * FPS);
			const d = frame - at;
			if (d >= 0 && d < 18) {
				// 起得比落得快，像灯在镜头前扫过
				const v = d < 2 ? d / 2 : Math.pow(1 - (d - 2) / 16, 1.6);
				g = Math.max(g, v);
			}
		}
	}
	if (g <= 0.01) return null;
	return (
		<>
			<AbsoluteFill
				style={{
					mixBlendMode: 'screen',
					opacity: 0.34 * g,
					background:
						'radial-gradient(circle at 58% 30%, rgba(255,232,186,0.95) 0%, rgba(255,206,142,0.42) 26%, rgba(255,198,132,0) 56%)',
				}}
			/>
			<AbsoluteFill
				style={{
					mixBlendMode: 'soft-light',
					opacity: 0.2 * g,
					background:
						'radial-gradient(ellipse 70% 46% at 50% 44%, rgba(255,214,150,0.7) 0%, rgba(255,204,140,0) 70%)',
				}}
			/>
		</>
	);
};

/* ------------------------------------------------------------------ */
/* 字幕                                                               */
/* ------------------------------------------------------------------ */
type Active = {text: string; style: string; start: number; end: number};

const activeCue = (frame: number): Active | null => {
	for (const r of RUNS) {
		for (const c of r.cues) {
			if (frame >= c.start && frame < c.end) return {...c};
		}
	}
	return null;
};

const Caption: React.FC = () => {
	const frame = useCurrentFrame();
	const cue = activeCue(frame);
	if (!cue) return null;
	const local = frame - cue.start;
	const total = cue.end - cue.start;
	const out = total - local < 6 ? (total - local) / 6 : 1;

	if (cue.style === 'bang') {
		const pop = interpolate(local, [0, 6], [1.34, 1], {
			extrapolateRight: 'clamp',
			easing: Easing.bezier(0.16, 1, 0.3, 1),
		});
		return (
			<AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 700}}>
				<div
					style={{
						fontFamily: SERIF,
						fontWeight: 900,
						fontSize: 210,
						letterSpacing: '0.04em',
						color: C.amber,
						transform: `scale(${pop}) rotate(-3deg)`,
						opacity: out,
						textShadow: '0 10px 0 rgba(20,10,4,0.55), 0 0 60px rgba(255,180,90,0.55)',
						WebkitTextStroke: '3px rgba(20,10,4,0.65)',
					}}
				>
					{cue.text}
				</div>
			</AbsoluteFill>
		);
	}

	if (cue.style === 'tag') {
		const pop = interpolate(local, [0, 8], [0.86, 1], {
			extrapolateRight: 'clamp',
			easing: Easing.bezier(0.16, 1, 0.3, 1),
		});
		return (
			<div
				style={{
					position: 'absolute',
					left: 74,
					top: 250,
					display: 'flex',
					alignItems: 'center',
					gap: 16,
					opacity: out * 0.92,
					transform: `scale(${pop})`,
					transformOrigin: 'left center',
				}}
			>
				<div style={{width: 8, height: 46, background: C.amber, opacity: 0.9}} />
				<div
					style={{
						fontFamily: SANS,
						fontWeight: 300,
						fontSize: 32,
						letterSpacing: '0.16em',
						color: C.cream,
					}}
				>
					{cue.text}
				</div>
			</div>
		);
	}

	const chars = [...cue.text];
	const shown = Math.min(chars.length, Math.max(0, Math.floor((local + 2) / 1.55)));
	const size = Math.min(96, Math.floor(980 / Math.max(6, chars.length)));
	const rise = interpolate(local, [0, 8], [26, 0], {
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const amber = cue.style === 'amber';
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				top: 1290,
				display: 'flex',
				justifyContent: 'center',
				opacity: out,
				transform: `translateY(${rise}px)`,
			}}
		>
			<div
				style={{
					fontFamily: SERIF,
					fontWeight: 900,
					fontSize: size,
					lineHeight: 1.24,
					letterSpacing: '0.02em',
					color: amber ? C.amber : C.cream,
					textAlign: 'center',
					whiteSpace: 'pre',
					padding: '6px 26px',
					textShadow: '0 6px 18px rgba(14,9,5,0.72), 0 2px 3px rgba(14,9,5,0.9)',
					WebkitTextStroke: '2px rgba(16,10,6,0.62)',
				}}
			>
				{chars.slice(0, shown).join('')}
				<span style={{opacity: 0}}>{chars.slice(shown).join('')}</span>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* HUD：角标 + 进度条                                                 */
/* ------------------------------------------------------------------ */
const Hud: React.FC = () => {
	const frame = useCurrentFrame();
	const total = DURATION;
	const p = Math.min(1, frame / total);
	let idx = 1;
	RUNS.forEach((r, i) => {
		if (frame >= r.startFrame) idx = i + 1;
	});
	return (
		<>
			<Img
				src={staticFile('img/logo-mark.png')}
				style={{
					position: 'absolute',
					top: 96,
					left: 66,
					width: 296,
					opacity: 0.92,
					filter: 'drop-shadow(0 2px 9px rgba(10,7,4,0.5))',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					top: 122,
					right: 74,
					fontFamily: SANS,
					fontWeight: 300,
					fontSize: 20,
					letterSpacing: '0.24em',
					color: C.cream,
					opacity: 0.5,
					fontVariantNumeric: 'tabular-nums',
				}}
			>
				{String(idx).padStart(2, '0')} / {String(RUNS.length).padStart(2, '0')}
			</div>
			<div
				style={{
					position: 'absolute',
					left: 74,
					right: 74,
					bottom: 196,
					height: 3,
					background: 'rgba(244,239,225,0.16)',
				}}
			>
				<div style={{width: `${p * 100}%`, height: '100%', background: C.amber, opacity: 0.86}} />
			</div>
		</>
	);
};


/* 姜水计时器：把“煮了一小时”做成可视化 HUD */
const SimmerTimer: React.FC<{frames: number}> = ({frames}) => {
	const f = useCurrentFrame();
	const p = interpolate(f, [0, frames], [0, 3600], {extrapolateRight: 'clamp'});
	const v = Math.round(p);
	const hh = String(Math.floor(v / 3600)).padStart(2, '0');
	const mm = String(Math.floor((v % 3600) / 60)).padStart(2, '0');
	const ss = String(v % 60).padStart(2, '0');
	const a = interpolate(f, [0, 8, frames - 10, frames], [0, 1, 1, 0], {extrapolateRight: 'clamp'});
	return (
		<div
			style={{
				position: 'absolute',
				right: 74,
				top: 178,
				textAlign: 'right',
				opacity: a * 0.9,
			}}
		>
			<div style={{fontFamily: SANS, fontWeight: 300, fontSize: 18, letterSpacing: '0.26em', color: C.cream, opacity: 0.45}}>
				姜水 · 已煮
			</div>
			<div
				style={{
					marginTop: 6,
					fontFamily: SANS,
					fontWeight: 600,
					fontSize: 38,
					letterSpacing: '0.06em',
					color: C.amber,
					fontVariantNumeric: 'tabular-nums',
					textShadow: '0 3px 12px rgba(14,9,5,0.6)',
				}}
			>
				{hh}:{mm}:{ss}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* 片尾                                                               */

/* ------------------------------------------------------------------ */
const EndCard: React.FC = () => {
	const frame = useCurrentFrame();
	const a = interpolate(frame, [0, 10], [0, 1], {
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const b = interpolate(frame, [8, 22], [0, 1], {extrapolateRight: 'clamp'});
	const line = interpolate(frame, [14, 30], [0, 1], {extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{backgroundColor: '#12100C', alignItems: 'center', justifyContent: 'center'}}>
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(ellipse 70% 50% at 50% 44%, rgba(233,195,107,0.13) 0%, rgba(18,16,12,0) 70%)',
				}}
			/>
			<div style={{textAlign: 'center', opacity: a, transform: `translateY(${(1 - a) * 20}px)`}}>
				<Img
					src={staticFile('img/logo-mark.png')}
					style={{
						width: 620,
						filter: 'drop-shadow(0 6px 26px rgba(233,195,107,0.16))',
					}}
				/>
				<div style={{height: 2, width: 260, background: C.amber, margin: '34px auto 0', opacity: line}} />
				<div
					style={{
						marginTop: 34,
						fontFamily: SERIF,
						fontWeight: 700,
						fontSize: 46,
						letterSpacing: '0.14em',
						color: C.amber,
						opacity: b,
					}}
				>
					一颗好蛋 · 一锅姜水
				</div>
				<div
					style={{
						marginTop: 22,
						fontFamily: SANS,
						fontWeight: 300,
						fontSize: 26,
						letterSpacing: '0.3em',
						color: C.cream,
						opacity: b * 0.55,
					}}
				>
					DAILY · 1122
				</div>
			</div>
		</AbsoluteFill>
	);
};

/* ------------------------------------------------------------------ */
export const JishaoEdit: React.FC = () => {
	const last = RUNS[RUNS.length - 1];
	const endAt = last.startFrame + last.frames;
	return (
		<AbsoluteFill style={{backgroundColor: '#0c0a08'}}>
			{RUNS.map((run, i) => (
				<Sequence key={i} from={run.startFrame} durationInFrames={run.frames} layout="none">
					<ShotRun run={run} index={i} />
				</Sequence>
			))}
			<Glow />
			<Sequence from={RUNS[10].startFrame} durationInFrames={RUNS[10].frames} layout="none">
				<SimmerTimer frames={RUNS[10].frames} />
			</Sequence>
			<Caption />
			<Hud />
			<Grain opacity={0.055} />
			{/* 极细的胶片颗粒 + 边缘色散暗示 */}
			<AbsoluteFill
				style={{
					background:
						'linear-gradient(90deg, rgba(255,138,96,0.05) 0%, rgba(255,138,96,0) 6%, rgba(0,0,0,0) 94%, rgba(96,180,255,0.05) 100%)',
					mixBlendMode: 'screen',
				}}
			/>
			<Sequence from={endAt} durationInFrames={DURATION - endAt} layout="none">
				<EndCard />
			</Sequence>
			<Audio src={staticFile('audio/jj/master.wav')} volume={1} />
		</AbsoluteFill>
	);
};
