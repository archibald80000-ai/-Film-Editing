import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {C, SERIF} from './theme';

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

export const splitChars = (line: string) => Array.from(line);

/**
 * Editorial type block: characters rise into place one by one, then lift away.
 * Chinese punctuation stays with the line, so no orphan commas.
 */
export const TypeBlock: React.FC<{
	lines: string[];
	align?: 'left' | 'right' | 'center';
	size?: number;
	weight?: number;
	color?: string;
	lineHeight?: number;
	letterSpacing?: number;
	delay?: number;
	stagger?: number;
	exitAt: number;
	bottom?: number;
	left?: number;
	shadow?: string;
}> = ({
	lines,
	align = 'left',
	size = 78,
	weight = 900,
	color = C.cream,
	lineHeight = 1.32,
	letterSpacing = 0.02,
	delay = 2,
	stagger = 1.15,
	exitAt,
	bottom = 330,
	left = 74,
	shadow = '0 2px 26px rgba(18, 8, 2, 0.72), 0 1px 3px rgba(18, 8, 2, 0.85)',
}) => {
	const frame = useCurrentFrame();

	const exit = interpolate(frame, [exitAt - 9, exitAt], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.in(Easing.cubic),
	});

	let charIndex = 0;

	return (
		<AbsoluteFill
			style={{
				justifyContent: 'flex-end',
				alignItems:
					align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
				paddingBottom: bottom,
				paddingLeft: left,
				paddingRight: left,
				opacity: 1 - exit,
				translate: `0 ${interpolate(exit, [0, 1], [0, -26])}px`,
			}}
		>
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems:
						align === 'center'
							? 'center'
							: align === 'right'
								? 'flex-end'
								: 'flex-start',
					gap: size * 0.1,
				}}
			>
				{lines.map((line, lineIdx) => (
					<div
						key={line}
						style={{
							display: 'flex',
							flexWrap: 'nowrap',
							fontFamily: SERIF,
							fontWeight: weight,
							fontSize: size,
							lineHeight,
							letterSpacing: `${letterSpacing}em`,
							color,
							textShadow: shadow,
							WebkitTextStroke: '0.6px rgba(40, 18, 7, 0.42)',
							whiteSpace: 'nowrap',
						}}
					>
						{splitChars(line).map((ch) => {
							const i = charIndex++;
							const start = delay + lineIdx * 4 + i * stagger;
							const prog = interpolate(frame, [start, start + 15], [0, 1], {
								extrapolateLeft: 'clamp',
								extrapolateRight: 'clamp',
								easing: EASE_OUT,
							});
							return (
								<span
									key={`${ch}-${i}`}
									style={{
										display: 'inline-block',
										opacity: prog,
										translate: `0 ${(1 - prog) * size * 0.5}px`,
										filter: `blur(${(1 - prog) * 4}px)`,
									}}
								>
									{ch}
								</span>
							);
						})}
					</div>
				))}
			</div>
		</AbsoluteFill>
	);
};

/** Small caps metadata line, fades with the type block. */
export const MetaLine: React.FC<{
	text: string;
	bottom: number;
	left?: number;
	align?: 'left' | 'right';
	exitAt: number;
	delay?: number;
	opacity?: number;
}> = ({text, bottom, left = 74, align = 'left', exitAt, delay = 0, opacity = 0.55}) => {
	const frame = useCurrentFrame();
	const inn = interpolate(frame, [delay, delay + 16], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: EASE_OUT,
	});
	const out = interpolate(frame, [exitAt - 9, exitAt], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	return (
		<AbsoluteFill
			style={{
				justifyContent: 'flex-end',
				alignItems: align === 'right' ? 'flex-end' : 'flex-start',
				paddingBottom: bottom,
				paddingLeft: left,
				paddingRight: left,
			}}
		>
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					gap: 16,
					fontFamily: 'Hira, "Hiragino Sans GB", sans-serif',
					fontWeight: 300,
					fontSize: 22,
					letterSpacing: '0.32em',
					color: C.cream,
					opacity: opacity * inn * (1 - out),
					translate: `0 ${(1 - inn) * 8}px`,
				}}
			>
				<div
					style={{
						width: interpolate(inn, [0, 1], [0, 46]),
						height: 1,
						background: 'rgba(255, 236, 200, 0.75)',
					}}
				/>
				{text}
			</div>
		</AbsoluteFill>
	);
};
