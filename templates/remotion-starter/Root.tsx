import {Composition} from 'remotion';
import {JishaoEdit} from './JishaoEdit.example';
import {composition, shots} from './content.example';

const totalFrames = shots.reduce(
  (acc, s) => acc + Math.round((s.durationSec ?? 4) * composition.fps),
  0,
);

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id={composition.id}
      component={JishaoEdit}
      width={composition.width}
      height={composition.height}
      fps={composition.fps}
      durationInFrames={totalFrames}
      defaultProps={{}}
    />
  );
};
