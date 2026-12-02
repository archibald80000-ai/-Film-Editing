import React from 'react';
import {Composition} from 'remotion';
import './theme';
import {Brand30} from './Brand30';
import {JiYangJiaStory} from './Story';
import {JiYangJiaReal} from './RealStory';
import {JishaoEdit} from './JishaoEdit';
import {DURATION} from './edit.generated';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="Jiyangjia-Brand"
				component={Brand30}
				durationInFrames={924}
				fps={30}
				width={1080}
				height={1920}
			/>
			<Composition
				id="JiYangJiaStory"
				component={JiYangJiaStory}
				durationInFrames={1050}
				fps={30}
				width={1080}
				height={1920}
			/>
			<Composition
				id="JiYangJiaReal"
				component={JiYangJiaReal}
				durationInFrames={1050}
				fps={30}
				width={1080}
				height={1920}
			/>
			<Composition
				id="JishaoEdit"
				component={JishaoEdit}
				durationInFrames={DURATION}
				fps={30}
				width={1080}
				height={1920}
			/>
		</>
	);
};
