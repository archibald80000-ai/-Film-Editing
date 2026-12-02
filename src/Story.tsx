import React from 'react';
import {Audio} from '@remotion/media';
import {AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {AUDIO, OUTRO, SCENES, STYLE, VIDEO} from './content';
import {HAND, PALETTE} from './theme';

const {sceneFrames, tailFrames} = VIDEO;
const LAST = SCENES.length - 1;
const TOTAL = SCENES.length * sceneFrames + tailFrames;

/** 灰纸底 + 颗粒：手绘 zine 的纸面 */
export const Paper: React.FC = () => {
	const frame = useCurrentFrame();
	const n = frame * 41;
	const rnd = (seed: number) => {
		const x = Math.sin(seed * 12.9898) * 43758.5453;
		return x - Math.floor(x);
	};
	return (
		<>
			<AbsoluteFill style={{background: PALETTE.paper}} />
			<AbsoluteFill
				style={{
					backgroundImage: `url(${staticFile('img/grain.png')})`,
					backgroundSize: '1080px 1920px',
					backgroundPosition: `${Math.floor(rnd(n) * 1080)}px ${Math.floor(rnd(n + 1) * 1920)}px`,
					opacity: 0.16,
					mixBlendMode: 'multiply',
				}}
			/>
			<AbsoluteFill
				style={{
					backgroundImage: `url(${staticFile('img/grain.png')})`,
					backgroundSize: '540px 960px',
					opacity: 0.09,
					mixBlendMode: 'overlay',
				}}
			/>
		</>
	);
};

/** 6 帧白场闪切，落在每个切镜点 */
export const Flash: React.FC = () => {
	const frame = useCurrentFrame();
	let strength = 0;
	for (let i = 1; i <= LAST; i++) {
		const d = Math.abs(frame - i * sceneFrames);
		if (d <= 3) {
			strength = Math.max(strength, (1 - d / 3.6) * 0.78);
		}
	}
	if (strength <= 0) return null;
	return <AbsoluteFill style={{background: PALETTE.cream, opacity: strength}} />;
};

/** 单镜：缓慢推镜 + 翻页一样的轻微抖动 */
const DrawShot: React.FC<{index: number; duration: number}> = ({index, duration}) => {
	const frame = useCurrentFrame();
	const p = interpolate(frame, [0, duration], [0, 1], {
		extrapolateRight: 'clamp',
		easing: Easing.linear,
	});
	const scale = STYLE.scaleFrom + (STYLE.scaleTo - STYLE.scaleFrom) * p;
	// 抖动用两条低频正弦叠加，避免机械感
	const rot = Math.sin(frame * 0.87 + index * 2.1) * STYLE.jitterRotate + Math.sin(frame * 2.3) * 0.12;
	const tx = Math.sin(frame * 1.7 + index) * STYLE.jitterTranslate;
	const ty = Math.cos(frame * 1.31 + index * 1.7) * STYLE.jitterTranslate * 0.8;

	return (
		<AbsoluteFill style={{overflow: 'hidden', background: PALETTE.paper}}>
			<Img
				src={staticFile(SCENES[index].shot)}
				style={{
					width: '100%',
					height: '100%',
					objectFit: 'cover',
					scale,
					rotate: `${rot}deg`,
					translate: `${tx}px ${ty}px`,
					// 压成灰调，只留一点暖黄
					filter: 'saturate(0.46) contrast(1.05) brightness(1.0)',
				}}
			/>
			{/* 暖黄 wash：让素色画面里那点黄更“亮” */}
			<AbsoluteFill
				style={{
					background:
						'linear-gradient(180deg, rgba(233,195,107,0.10) 0%, rgba(233,195,107,0.03) 45%, rgba(233,195,107,0.13) 100%)',
					mixBlendMode: 'soft-light',
				}}
			/>
			{/* 纸边压暗 */}
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(ellipse 92% 74% at 50% 46%, rgba(0,0,0,0) 52%, rgba(38,34,26,0.30) 100%)',
				}}
			/>
		</AbsoluteFill>
	);
};

/** 手写体逐字弹出：米白纸条 + 马克笔字，保证在任何画面上都看得清 */
export const Typewriter: React.FC<{text: string; delay: number}> = ({text, delay}) => {
	const frame = useCurrentFrame();
	const raw = text.split('，');
	const parts = raw.map((p, i) => (i < raw.length - 1 ? `${p}，` : p));
	const tape = interpolate(frame, [delay - 6, delay + 3], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	let order = 0;
	return (
		<div
			style={{
				position: 'absolute',
				left: 30,
				right: 30,
				bottom: STYLE.subtitleSafeBottom,
				display: 'flex',
				justifyContent: 'flex-start',
			}}
		>
			<div
				style={{
					background: PALETTE.cream,
					border: `3px solid ${PALETTE.ink}`,
					boxShadow: '5px 6px 0 rgba(20,16,10,0.30)',
					padding: '18px 24px 20px',
					width: '100%',
					maxWidth: 1020,
					boxSizing: 'border-box',
					opacity: tape,
					scale: 0.96 + 0.04 * tape,
					rotate: '-0.7deg',
				}}
			>
				{parts.map((part, li) => {
					const chars = [...part].map((ch) => {
						const i = order++;
						const t = interpolate(
							frame,
							[delay + i * STYLE.charStagger, delay + i * STYLE.charStagger + STYLE.charInFrames],
							[0, 1],
							{
								extrapolateLeft: 'clamp',
								extrapolateRight: 'clamp',
								easing: Easing.bezier(0.2, 0.9, 0.25, 1),
							}
						);
						return (
							<span
								key={`${li}-${i}`}
								style={{
									display: 'inline-block',
									fontFamily: HAND,
									fontSize: STYLE.subtitleSize,
									lineHeight: 1.16,
									color: PALETTE.ink,
									opacity: t,
									scale: 1 + (1 - t) * 0.36,
									rotate: `${(1 - t) * -6}deg`,
									translate: `0 ${(1 - t) * 14}px`,
								}}
							>
								{ch}
							</span>
						);
					});
					return (
						<div key={li} style={{display: 'flex', flexWrap: 'wrap', whiteSpace: 'pre'}}>
							{chars}
						</div>
					);
				})}
			</div>
		</div>
	);
};

/** 第 8 镜：地址条 + 团购码 */
export const Outro: React.FC<{duration: number}> = ({duration}) => {
	const frame = useCurrentFrame();
	const bar = interpolate(frame, [14, 40], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const qr = interpolate(frame, [26, 52], [0, 1], {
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
			{/* 空白木招牌上手写店名 */}
			<div
				style={{
					position: 'absolute',
					top: OUTRO.sign.top,
					left: 70,
					right: 0,
					textAlign: 'center',
					fontFamily: HAND,
					fontSize: OUTRO.sign.size,
					color: PALETTE.ink,
					rotate: `${OUTRO.sign.rotate}deg`,
					opacity: bar,
					letterSpacing: 2,
				}}
			>
				{OUTRO.sign.text}
			</div>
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
				<div style={{opacity: qr, scale: 0.92 + 0.08 * qr, border: `3px solid ${PALETTE.ink}`, lineHeight: 0, marginTop: 10}}>
					<Img src={staticFile(OUTRO.qr)} style={{width: 250, height: 250, objectFit: 'cover'}} />
				</div>
			</div>
		</AbsoluteFill>
	);
};

export const JiYangJiaStory: React.FC = () => {
	return (
		<AbsoluteFill style={{background: PALETTE.paper}}>
			<Paper />

			{SCENES.map((scene, i) => {
				const isLast = i === LAST;
				const duration = isLast ? sceneFrames + tailFrames : sceneFrames;
				return (
					<Sequence key={i} from={i * sceneFrames} durationInFrames={duration} name={`${i + 1} ${scene.line.slice(0, 8) || '门头'}`}>
						<DrawShot index={i} duration={duration} />
						{scene.line ? <Typewriter text={scene.line} delay={3} /> : <Outro duration={duration} />}

						{/* 配音：每句在切镜点上进 */}
						{scene.line ? (
							<Audio src={staticFile(AUDIO.vo(i))} volume={AUDIO.voVolume} />
						) : null}
					</Sequence>
				);
			})}

			<Flash />

			{/* 极轻的颗粒在最上层，让整片像印出来的纸 */}
			<AbsoluteFill
				style={{
					backgroundImage: `url(${staticFile('img/grain.png')})`,
					backgroundSize: '1080px 1920px',
					opacity: 0.06,
					mixBlendMode: 'overlay',
				}}
			/>

			<Audio src={staticFile(AUDIO.bgm)} volume={AUDIO.bgmVolume} />
		</AbsoluteFill>
	);
};

export const STORY_TOTAL_FRAMES = TOTAL as number;
