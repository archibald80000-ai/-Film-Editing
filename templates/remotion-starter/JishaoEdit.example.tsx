import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from 'remotion';
import {shots, ending} from './content.example';
import {palette, font, layout, motion} from './theme';

/** 单镜：静态图缓推 + 低频抖动 + 打字机字幕 */
const ShotScene: React.FC<{
  image: string;
  caption: string;
  index: number;
}> = ({image, caption, index}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const scale = interpolate(
    frame,
    [0, durationInFrames],
    [motion.scaleFrom, motion.scaleTo],
  );
  const rotate =
    Math.sin(frame / 9) * motion.rotateDeg;
  const x = Math.sin(frame / 7) * motion.translatePx;
  const y = Math.cos(frame / 8) * motion.translatePx;

  const typed = caption.slice(
    0,
    Math.floor(frame / motion.framesPerChar),
  );

  return (
    <AbsoluteFill style={{backgroundColor: palette.paperGray}}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) rotate(${rotate}deg) translate(${x}px, ${y}px)`,
        }}
      >
        <Img
          src={staticFile(image)}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </AbsoluteFill>

      {/* 镜号角标 */}
      <div
        style={{
          position: 'absolute',
          top: layout.shotNo.top,
          right: layout.shotNo.right,
          fontFamily: font.hud,
          color: palette.softInk,
          fontSize: 24,
        }}
      >
        {String(index + 1).padStart(2, '0')}
      </div>

      {caption && (
        <div
          style={{
            position: 'absolute',
            left: 60,
            right: 60,
            top: layout.captionTop,
            bottom: layout.safeBottom,
            fontFamily: font.handwritten,
            fontSize: 72,
            lineHeight: 1.35,
            color: palette.ink,
            textShadow: '0 2px 0 rgba(244,239,225,0.8)',
          }}
        >
          {typed}
        </div>
      )}
    </AbsoluteFill>
  );
};

/** 片尾：地址条 + 团购二维码 */
const EndingScene: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.darkInk,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 48,
        padding: '0 72px',
      }}
    >
      <Img
        src={staticFile(ending.logo)}
        style={{width: 296, opacity: 0.92}}
      />
      <Img
        src={staticFile(ending.qr)}
        style={{width: 320, height: 320, borderRadius: 24}}
      />
      <div
        style={{
          fontFamily: font.hud,
          fontSize: 30,
          lineHeight: 1.6,
          textAlign: 'center',
          color: palette.darkCream,
        }}
      >
        {ending.address}
      </div>
    </AbsoluteFill>
  );
};

export const JishaoEdit: React.FC = () => {
  const fps = useVideoConfig().fps;
  let cursor = 0;

  return (
    <AbsoluteFill style={{backgroundColor: palette.darkInk}}>
      <Audio src={staticFile('bgm.mp3')} />
      {shots.map((shot, i) => {
        const dur = Math.round((shot.durationSec ?? 4) * fps);
        const from = cursor;
        cursor += dur;
        const isLast = i === shots.length - 1;
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            {isLast ? (
              <EndingScene />
            ) : (
              <ShotScene image={shot.image} caption={shot.caption} index={i} />
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
