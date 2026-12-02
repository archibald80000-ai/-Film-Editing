import React from 'react';
import {Video} from '@remotion/media';
import {AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, SANS, SERIF} from './theme';

export const Shot: React.FC<{
	src: string;
	duration: number;
	zoomFrom?: number;
	zoomTo?: number;
	drift?: number;
	focus?: string;
	tint?: string;
	tintOpacity?: number;
	grade?: string;
	scrim?: number;
	playbackRate?: number;
	origin?: string;
}> = ({
	src,
	duration,
	zoomFrom = 1.0,
	zoomTo = 1.06,
	drift = -10,
	focus = '50% 50%',
	tint,
	tintOpacity = 0.2,
	grade = 'contrast(1.14) saturate(1.04) brightness(0.93)',
	scrim = 1,
	playbackRate = 1,
	origin = '50% 50%',
}) => {
	const frame = useCurrentFrame();
	const p = interpolate(frame, [0, duration], [0, 1], {
		extrapolateRight: 'clamp',
		easing: Easing.linear,
	});
	const scale = zoomFrom + (zoomTo - zoomFrom) * p;
	const y = drift * p;
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#0b0603'}}>
			<Video
				src={staticFile(src)}
				volume={0}
				playbackRate={playbackRate}
				style={{
					width: '100%',
					height: '100%',
					objectFit: 'cover',
					objectPosition: focus,
					transformOrigin: origin,
					scale,
					translate: `0 ${y}px`,
					filter: grade,
				}}
			/>
			<AbsoluteFill
				style={{
					background:
						'linear-gradient(180deg, rgba(255,180,112,0.18) 0%, rgba(196,112,58,0.06) 46%, rgba(255,164,96,0.12) 100%)',
					mixBlendMode: 'soft-light',
				}}
			/>
			<AbsoluteFill style={{background: 'rgba(96, 50, 26, 0.14)', mixBlendMode: 'multiply'}} />
			{tint ? (
				<AbsoluteFill
					style={{background: tint, opacity: tintOpacity, mixBlendMode: 'soft-light'}}
				/>
			) : null}
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(ellipse 82% 60% at 50% 44%, rgba(0,0,0,0) 36%, rgba(6,3,1,0.46) 100%)',
				}}
			/>
			<AbsoluteFill
				style={{
					background:
						'linear-gradient(180deg, rgba(6,3,1,0.42) 0%, rgba(6,3,1,0.14) 12%, rgba(6,3,1,0) 24%)',
					opacity: scrim,
				}}
			/>
			<AbsoluteFill
				style={{
					background:
						'linear-gradient(180deg, rgba(6,3,1,0) 48%, rgba(6,3,1,0.26) 68%, rgba(6,3,1,0.68) 88%, rgba(6,3,1,0.82) 100%)',
					opacity: scrim,
				}}
			/>
		</AbsoluteFill>
	);
};

/** Animated film grain, sits above everything. */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.075}) => {
	const frame = useCurrentFrame();
	const n = frame * 37;
	const rnd = (seed: number) => {
		const x = Math.sin(seed * 12.9898) * 43758.5453;
		return x - Math.floor(x);
	};
	return (
		<AbsoluteFill
			style={{
				backgroundImage: `url(${staticFile('img/grain.png')})`,
				backgroundSize: '1080px 1920px',
				backgroundPosition: `${Math.floor(rnd(n) * 1080)}px ${Math.floor(rnd(n + 1) * 1920)}px`,
				opacity,
				mixBlendMode: 'overlay',
			}}
		/>
	);
};

/** Persistent editorial HUD: brand mark + beat index. */
export const Hud: React.FC<{index: string; total?: string}> = ({index, total = '07'}) => {
	const frame = useCurrentFrame();
	const inn = interpolate(frame, [0, 18], [0, 1], {
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	return (
		<>
			<div
				style={{
					position: 'absolute',
					top: 116,
					left: 74,
					fontFamily: SANS,
					fontWeight: 300,
					fontSize: 20,
					letterSpacing: '0.3em',
					color: C.cream,
					opacity: 0.42 * inn,
				}}
			>
				积养家
			</div>
			<div
				style={{
					position: 'absolute',
					top: 116,
					right: 74,
					fontFamily: SANS,
					fontWeight: 300,
					fontSize: 20,
					letterSpacing: '0.22em',
					color: C.cream,
					opacity: 0.34 * inn,
				}}
			>
				{index} / {total}
			</div>
		</>
	);
};

/** Rolling timer used on the slow-simmer beat. */
export const Counter: React.FC<{from: number; to: number; start: number; end: number}> = ({
	from,
	to,
	start,
	end,
}) => {
	const frame = useCurrentFrame();
	const p = interpolate(frame, [start, end], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.4, 0, 0.2, 1),
	});
	const value = from + (to - from) * p;
	const h = Math.floor(value / 3600);
	const m = Math.floor((value % 3600) / 60);
	const s = Math.floor(value % 60);
	const pad = (n: number) => String(n).padStart(2, '0');
	const inn = interpolate(frame, [start - 4, start + 10], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	return (
		<div
			style={{
				position: 'absolute',
				top: 186,
				right: 74,
				fontFamily: SANS,
				fontWeight: 300,
				fontSize: 30,
				letterSpacing: '0.16em',
				color: C.amber,
				fontVariantNumeric: 'tabular-nums',
				opacity: 0.9 * inn,
			}}
		>
			{pad(h)}:{pad(m)}:{pad(s)}
		</div>
	);
};

/** Closing brand card over the darkened storefront. */
export const EndCard: React.FC<{duration: number}> = ({duration}) => {
	const frame = useCurrentFrame();
	const fade = interpolate(frame, [0, 18], [0, 1], {
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.4, 0, 0.2, 1),
	});
	const logoIn = interpolate(frame, [4, 34], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const lineIn = interpolate(frame, [14, 40], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const ctaIn = interpolate(frame, [26, 50], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	return (
		<AbsoluteFill
			style={{
				background:
					'linear-gradient(180deg, rgba(10,5,2,0.80) 0%, rgba(10,5,2,0.90) 40%, rgba(8,4,2,0.94) 100%)',
				opacity: fade,
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			<div
				style={{
					width: 720,
					opacity: logoIn,
					scale: 0.97 + 0.03 * logoIn,
					display: 'flex',
					justifyContent: 'center',
				}}
			>
				<img src={staticFile('img/logo-cream.png')} style={{width: '100%', objectFit: 'contain'}} />
			</div>
			<div
				style={{
					marginTop: 64,
					fontFamily: SERIF,
					fontWeight: 700,
					fontSize: 58,
					letterSpacing: '0.16em',
					color: C.cream,
					opacity: lineIn,
					translate: `0 ${(1 - lineIn) * 16}px`,
					textShadow: '0 2px 22px rgba(10,5,2,0.8)',
				}}
			>
				日积月养 · 天天开心
			</div>
			<div
				style={{
					marginTop: 32,
					width: interpolate(lineIn, [0, 1], [0, 160]),
					height: 1,
					background: 'rgba(255, 232, 196, 0.5)',
				}}
			/>
			<div
				style={{
					marginTop: 32,
					fontFamily: SANS,
					fontWeight: 300,
					fontSize: 30,
					letterSpacing: '0.2em',
					color: 'rgba(255, 240, 214, 0.82)',
					opacity: ctaIn,
				}}
			>
				北京昌平回龙观 · 国风美唐
			</div>
			<div
				style={{
					marginTop: 22,
					fontFamily: SANS,
					fontWeight: 600,
					fontSize: 27,
					letterSpacing: '0.14em',
					color: C.amber,
					opacity: ctaIn,
				}}
			>
				抖音搜索｜积养家聚宝盆鸡汤
			</div>
		</AbsoluteFill>
	);
};
