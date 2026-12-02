import React from 'react';
import {Audio} from '@remotion/media';
import {AbsoluteFill, Sequence, staticFile} from 'remotion';
import {Counter, EndCard, Grain, Hud, Shot} from './Layers';
import {MetaLine, TypeBlock} from './Type';

export const Brand30: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#080402'}}>
			{/* 01 — 揭盖 3.4s */}
			<Sequence from={0} durationInFrames={102} name="01 揭盖">
				<Shot src="clips/hook_lid.mp4" duration={102} zoomFrom={1.03} zoomTo={1.09} />
				<TypeBlock
					lines={['这一锅，', '等一个人。']}
					align="center"
					size={92}
					bottom={770}
					delay={14}
					stagger={1.5}
					exitAt={94}
				/>
			</Sequence>

			{/* 02 — 食材 3.8s */}
			<Sequence from={102} durationInFrames={114} name="02 下锅">
				<Shot
					src="clips/wok3.mp4"
					duration={114}
					zoomFrom={1.02}
					zoomTo={1.09}
					focus="50% 56%"
					grade="contrast(1.13) saturate(1.03) brightness(0.94)"
				/>
				<Hud index="01" />
				<MetaLine text="食材" bottom={556} exitAt={106} delay={4} />
				<TypeBlock
					lines={['养了五百天的鸡，', '先落锅炒香。']}
					size={74}
					bottom={330}
					delay={6}
					exitAt={108}
				/>
			</Sequence>

			{/* 03 — 文火 3.6s */}
			<Sequence from={216} durationInFrames={108} name="03 文火">
				<Shot src="clips/pots2.mp4" duration={108} zoomFrom={1.1} zoomTo={1.16} focus="50% 78%" />
				<Hud index="02" />
				<Counter from={0} to={18000} start={2} end={96} />
				<MetaLine text="文火慢炖" bottom={556} exitAt={100} delay={6} />
				<TypeBlock
					lines={['不是火大，', '是时间长。']}
					size={74}
					bottom={330}
					delay={8}
					exitAt={102}
				/>
			</Sequence>

			{/* 04 — 配料 3.2s */}
			<Sequence from={324} durationInFrames={96} name="04 配料">
				<Shot src="clips/ladle.mp4" duration={96} zoomFrom={1.0} zoomTo={1.07} />
				<Hud index="03" />
				<MetaLine text="配料" bottom={556} exitAt={88} delay={4} />
				<TypeBlock
					lines={['姜去腥，', '料不必多。']}
					size={74}
					bottom={330}
					delay={6}
					exitAt={90}
				/>
			</Sequence>

			{/* 05 — 守火 2.8s */}
			<Sequence from={420} durationInFrames={84} name="05 守火">
				<Shot src="clips/simmer.mp4" duration={84} zoomFrom={1.05} zoomTo={1.11} focus="50% 52%" />
				<Hud index="04" />
				<TypeBlock
					lines={['中间没人催，', '也没人走。']}
					size={72}
					bottom={330}
					delay={4}
					exitAt={78}
				/>
			</Sequence>

			{/* 06 — 盛汤 3.5s */}
			<Sequence from={504} durationInFrames={105} name="06 盛汤">
				<Shot src="clips/serve2.mp4" duration={105} zoomFrom={1.0} zoomTo={1.06} />
				<Hud index="05" />
				<MetaLine text="11:20" bottom={556} exitAt={97} delay={4} />
				<TypeBlock
					lines={['第一碗，', '端上桌。']}
					size={74}
					bottom={330}
					delay={6}
					exitAt={99}
				/>
			</Sequence>

			{/* 07 — 送到门口 3.3s */}
			<Sequence from={609} durationInFrames={99} name="07 送到门口">
				<Shot src="clips/deliver4.mp4" duration={99} zoomFrom={1.02} zoomTo={1.08} />
				<Hud index="06" />
				<MetaLine text="送到门口" bottom={556} exitAt={91} delay={4} />
				<TypeBlock
					lines={['不想下楼，', '我们提到门口。']}
					size={74}
					bottom={330}
					delay={6}
					exitAt={93}
				/>
			</Sequence>

			{/* 08 — 坐下 2.8s */}
			<Sequence from={708} durationInFrames={84} name="08 坐下">
				<Shot src="clips/hall2.mp4" duration={84} zoomFrom={1.0} zoomTo={1.06} />
				<Hud index="07" />
				<TypeBlock
					lines={['坐下就行，', '碗不用你洗。']}
					size={72}
					bottom={330}
					delay={4}
					exitAt={78}
				/>
			</Sequence>

			{/* 09 — 门头 + 品牌卡 4.4s */}
			<Sequence from={792} durationInFrames={40} name="09 门头">
				<Shot src="clips/store.mp4" duration={40} zoomFrom={1.0} zoomTo={1.06} />
			</Sequence>
			<Sequence from={824} durationInFrames={100} name="10 品牌卡背景">
				<Shot
					src="clips/store.mp4"
					duration={100}
					zoomFrom={1.5}
					zoomTo={1.56}
					origin="50% 100%"
					playbackRate={0.5}
				/>
			</Sequence>
			<Sequence from={824} durationInFrames={100} name="11 品牌卡">
				<EndCard duration={100} />
			</Sequence>

			<Grain />
			<Audio src={staticFile('audio/theme.wav')} volume={1} />
		</AbsoluteFill>
	);
};
