import React from 'react';
import {Audio, Video} from '@remotion/media';
import {AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {AUDIO, OUTRO, SCENES, VIDEO, REAL} from './content';
import {Flash, Typewriter} from './Story';
import {HAND, PALETTE} from './theme';

const {sceneFrames, tailFrames} = VIDEO;
const LAST = SCENES.length - 1;

type ShotConf = (typeof REAL.shots)[number];

/** 实拍单镜：慢放 + 缓慢推镜 + 翻页一样的轻微抖动 + 灰米白暖黄调色 */
const RealShot: React.FC<{index: number; duration: number; conf: ShotConf}> = ({index, duration, conf}) => {
	const frame = useCurrentFrame();
	const p = interpolate(frame, [0, duration], [0, 1], {
		extrapolateRight: 'clamp',
		easing: Easing.linear,
	});
	const zoom = conf.zoomFrom + (conf.zoomTo - conf.zoomFrom) * p;
	// focus 是画面里要留在正中的那个点（百分比），换算成裁切位移
	const [fxp, fyp] = conf.focus.split(' ').map((v) => parseFloat(v) / 100);
	const rawX = 540 - fxp * 1080 * zoom;
	const rawY = 960 - fyp * 1920 * zoom;
	// 夹住位移，保证画面四边不留黑
	const fx = Math.min(0, Math.max(1080 - 1080 * zoom, rawX));
	const fy = Math.min(0, Math.max(1920 - 1920 * zoom, rawY));
	// 两条低频正弦叠加，模拟手拿纸翻页时的呼吸抖动
	const rot = Math.sin(frame * 0.71 + index * 2.3) * 0.5 + Math.sin(frame * 1.9 + index) * 0.14;
	const tx = Math.sin(frame * 1.6 + index) * 1.6;
	const ty = Math.cos(frame * 1.21 + index * 1.4) * 1.4;

	return (
		<AbsoluteFill style={{backgroundColor: '#0f0d0a', overflow: 'hidden'}}>
			<AbsoluteFill style={{rotate: `${rot}deg`, scale: 1.045, translate: `${tx}px ${ty}px`}}>
				<Video
					src={staticFile(conf.clip)}
					volume={0}
					playbackRate={conf.rate}
					loop={'loop' in conf ? conf.loop : false}
					style={{
						position: 'absolute',
						left: 0,
						top: 0,
						width: 1080,
						height: 1920,
						objectFit: 'cover',
						filter: REAL.grade,
						transformOrigin: '0 0',
						transform: `translate(${fx}px, ${fy}px) scale(${zoom})`,
					}}
				/>
			</AbsoluteFill>

			{/* 暖黄 wash：把实拍的饱和度压回灰+暖 */}
			<AbsoluteFill
				style={{
					background: 'linear-gradient(180deg, rgba(233,195,107,0.16) 0%, rgba(233,195,107,0.06) 42%, rgba(233,195,107,0.13) 100%)',
					mixBlendMode: 'soft-light',
				}}
			/>
			<AbsoluteFill style={{background: 'rgba(70,64,52,0.10)', mixBlendMode: 'multiply'}} />

			{/* 纸边暗角 */}
			<AbsoluteFill
				style={{
					background: 'radial-gradient(ellipse 78% 58% at 50% 44%, rgba(0,0,0,0) 40%, rgba(18,14,9,0.42) 100%)',
				}}
			/>
		</AbsoluteFill>
	);
};

/** 全片纸纹：盖在画面上，让实拍也带 zine 颗粒 */
const RealGrain: React.FC = () => {
	const frame = useCurrentFrame();
	const n = frame * 37;
	const rnd = (seed: number) => {
		const x = Math.sin(seed * 12.9898) * 43758.5453;
		return x - Math.floor(x);
	};
	return (
		<>
			<AbsoluteFill
				style={{
					backgroundImage: `url(${staticFile('img/grain.png')})`,
					backgroundSize: '1080px 1920px',
					backgroundPosition: `${Math.floor(rnd(n) * 1080)}px ${Math.floor(rnd(n + 1) * 1920)}px`,
					opacity: 0.13,
					mixBlendMode: 'multiply',
				}}
			/>
			<AbsoluteFill
				style={{
					backgroundImage: `url(${staticFile('img/grain.png')})`,
					backgroundSize: '540px 960px',
					opacity: 0.07,
					mixBlendMode: 'overlay',
				}}
			/>
		</>
	);
};

/** 收尾：地址条 + 团购码（直接压在实拍门头上，不再画假招牌） */
const RealOutro: React.FC<{duration: number}> = ({duration}) => {
	const frame = useCurrentFrame();
	const bar = interpolate(frame, [12, 38], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const qr = interpolate(frame, [24, 50], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const fadeOut = interpolate(frame, [duration - 8, duration], [1, 0.94], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	return (
		<AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 240, opacity: fadeOut}}>
			<div
				style={{
					width: 660,
					background: PALETTE.cream,
					border: `3px solid ${PALETTE.ink}`,
					boxShadow: '6px 8px 0 rgba(20,16,10,0.28)',
					padding: '30px 34px 30px',
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: 14,
					opacity: bar,
					translate: `0 ${(1 - bar) * 44}px`,
					rotate: '-0.6deg',
				}}
			>
				<div style={{fontFamily: HAND, fontSize: 52, color: PALETTE.ink, lineHeight: 1.25, textAlign: 'center'}}>{OUTRO.title}</div>
				<div style={{height: 3, background: PALETTE.amber, width: 190}} />
				<div style={{fontFamily: HAND, fontSize: 38, color: PALETTE.inkSoft, textAlign: 'center'}}>{OUTRO.address}</div>
				<div style={{fontFamily: HAND, fontSize: 34, color: PALETTE.ink, textAlign: 'center', marginTop: 2}}>
					<span style={{background: PALETTE.amber, padding: '0 10px'}}>{OUTRO.cta}</span>
				</div>
				<div
					style={{
						opacity: qr,
						scale: 0.92 + 0.08 * qr,
						border: `3px solid ${PALETTE.ink}`,
						lineHeight: 0,
						marginTop: 10,
					}}
				>
					<Img src={staticFile(OUTRO.qr)} style={{width: 250, height: 250, objectFit: 'cover'}} />
				</div>
			</div>
		</AbsoluteFill>
	);
};

export const JiYangJiaReal: React.FC = () => {
	return (
		<AbsoluteFill style={{background: PALETTE.paper}}>
			{SCENES.map((scene, i) => {
				const isLast = i === LAST;
				const duration = isLast ? sceneFrames + tailFrames : sceneFrames;
				const conf = REAL.shots[i];
				return (
					<Sequence
						key={i}
						from={i * sceneFrames}
						durationInFrames={duration}
						name={`${i + 1} ${scene.line.slice(0, 8) || '门头'}`}
					>
						<RealShot index={i} duration={duration} conf={conf} />
						{scene.line ? <Typewriter text={scene.line} delay={3} /> : <RealOutro duration={duration} />}
						{scene.line ? (
							<Audio src={staticFile(AUDIO.vo2(i))} volume={AUDIO.voVolume} />
						) : null}
					</Sequence>
				);
			})}

			<Flash />
			<RealGrain />
			<Audio src={staticFile(AUDIO.bgm)} volume={AUDIO.bgmVolume} />
		</AbsoluteFill>
	);
};
