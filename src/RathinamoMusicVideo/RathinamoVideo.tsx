import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import {
  CinemaScopeLetterbox,
  HandheldCamera,
  GoldenDust,
  FallingPetals,
  HeartBokeh,
  LightLeak,
  TransitionFlash,
  KenBurns,
} from "./effects";
import { LyricOverlay } from "./lyrics";

export const TOTAL_FRAMES = 5693; // 189.78 seconds at 30 fps
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

interface CinemaShot {
  id: string;
  img: string;
  start: number;
  dur: number;
  scaleFrom: number;
  scaleTo: number;
  panX: [number, number];
  panY: [number, number];
}

const CINEMA_SHOTS: CinemaShot[] = [
  // 1. SCENE 1: BEAUTIFUL MEMORIES (Golden Sunrise)
  // Shot 1A: Wide sunrise meadow walking together
  {
    id: "shot1a",
    img: "rathinamo/shot1a_sunrise_wide.jpg",
    start: 0,
    dur: 270, // 9.0s
    scaleFrom: 1.0,
    scaleTo: 1.08,
    panX: [0, -18],
    panY: [0, -8],
  },
  // Shot 1B: Romantic close-up of their faces smiling in golden dawn
  {
    id: "shot1b",
    img: "rathinamo/shot1b_sunrise_close.jpg",
    start: 255, // 15f crossfade
    dur: 270, // 9.0s
    scaleFrom: 1.04,
    scaleTo: 1.14,
    panX: [-15, 12],
    panY: [-6, 0],
  },

  // 2. SCENE 2: VOCAL INTRO "HAA HAA HAA" & COLLEGE LAUGHTER (00:17 - 00:25)
  // Shot 2A: Heroine radiant laugh in sunny college walkway
  {
    id: "shot2a",
    img: "rathinamo/shot2a_heroine_laugh.jpg",
    start: 510,
    dur: 135, // 4.5s
    scaleFrom: 1.12,
    scaleTo: 1.02,
    panX: [-12, 10],
    panY: [-8, 0],
  },
  // Shot 2B: Hero charming smile looking back at her
  {
    id: "shot2b",
    img: "rathinamo/shot2b_hero_smile.jpg",
    start: 630, // 15f crossfade
    dur: 135, // 4.5s
    scaleFrom: 1.02,
    scaleTo: 1.12,
    panX: [10, -12],
    panY: [0, -8],
  },

  // 3. SCENE 3: SEPARATION & TWILIGHT RAIN (00:25 - 00:48)
  // Shot 3A: Melancholic blue-hour rain, heroine looking back sadly
  {
    id: "shot3a",
    img: "rathinamo/shot3a_separation_girl.jpg",
    start: 750,
    dur: 360, // 12.0s
    scaleFrom: 1.02,
    scaleTo: 1.12,
    panX: [12, -15],
    panY: [0, -10],
  },
  // Shot 3B: Hero standing heartbroken under warm streetlamp in rain
  {
    id: "shot3b",
    img: "rathinamo/shot3b_separation_boy.jpg",
    start: 1095, // 15f crossfade
    dur: 360, // 12.0s
    scaleFrom: 1.10,
    scaleTo: 1.02,
    panX: [-15, 12],
    panY: [-10, 0],
  },

  // 4. SCENE 4: A SECOND CHANCE (00:48 - 01:12)
  // Shot 4A: Morning room, hero looking lovingly at her photograph
  {
    id: "shot4a",
    img: "rathinamo/shot4a_morning_photo.jpg",
    start: 1440,
    dur: 375, // 12.5s
    scaleFrom: 1.0,
    scaleTo: 1.10,
    panX: [-12, 16],
    panY: [-8, 4],
  },
  // Shot 4B: Hero walking down sunlit road with determination
  {
    id: "shot4b",
    img: "rathinamo/shot4b_morning_walk.jpg",
    start: 1800, // 15f crossfade
    dur: 375, // 12.5s
    scaleFrom: 1.08,
    scaleTo: 1.02,
    panX: [14, -14],
    panY: [4, -8],
  },

  // 5. SCENE 5: THE COLLEGE REUNION (01:12 - 01:43)
  // Shot 5: Lush college garden, slow-motion eye contact rack-focus
  {
    id: "shot5",
    img: "rathinamo/shot5_college_reunion.jpg",
    start: 2160,
    dur: 945, // 31.5s
    scaleFrom: 1.02,
    scaleTo: 1.16,
    panX: [-18, 18],
    panY: [6, -12],
  },

  // 6. SCENE 6: RECONNECTING WITH FLOWERS (01:43 - 02:10)
  // Shot 6: Hero offering red roses, heroine accepting with blushing smile
  {
    id: "shot6",
    img: "rathinamo/shot6_reconnecting_flowers.jpg",
    start: 3090,
    dur: 825, // 27.5s
    scaleFrom: 1.14,
    scaleTo: 1.02,
    panX: [16, -18],
    panY: [-10, 4],
  },

  // 7. SCENE 7: THE CLIMAX (02:10 - 02:47)
  // Shot 7: Romantic chemistry peak ("Moogamellam Kotti Theera...")
  {
    id: "shot7",
    img: "rathinamo/shot7_climax_chemistry.jpg",
    start: 3900,
    dur: 1125, // 37.5s
    scaleFrom: 1.04,
    scaleTo: 1.20,
    panX: [-22, 22],
    panY: [10, -18],
  },

  // 8. SCENE 8: THE SUNSET REUNION & ETERNAL LOVE (02:47 - 03:10)
  // Shot 8: Golden sunset embrace, walking into sunset
  {
    id: "shot8",
    img: "rathinamo/shot8_sunset_embrace.jpg",
    start: 5010,
    dur: 683, // 22.8s
    scaleFrom: 1.15,
    scaleTo: 1.02,
    panX: [15, -20],
    panY: [-10, 5],
  },
];

export const RathinamoMusicVideo: React.FC = () => {
  const f = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        background: "#080706",
        fontFamily: "'Playfair Display', 'Poppins', 'Cinzel', serif",
      }}
    >
      {/* 1. Master Audio Soundtrack (Uploaded Rathinamo Song) */}
      <Audio src={staticFile("audio/rathinamo.mp3")} volume={1} />

      {/* 2. Living Handheld Camera Motion Wrapper */}
      <HandheldCamera>
        {CINEMA_SHOTS.map((sc, i) => {
          const isFirst = i === 0;
          const isLast = i === CINEMA_SHOTS.length - 1;
          const fadeIn = isFirst ? 0 : 15;
          const fadeOut = isLast ? 30 : 15;

          return (
            <Sequence key={sc.id} from={sc.start} durationInFrames={sc.dur}>
              <SceneContainer
                dur={sc.dur}
                img={staticFile(sc.img)}
                scaleFrom={sc.scaleFrom}
                scaleTo={sc.scaleTo}
                panX={sc.panX}
                panY={sc.panY}
                fadeIn={fadeIn}
                fadeOut={fadeOut}
              />
            </Sequence>
          );
        })}
      </HandheldCamera>

      {/* 3. Global Atmospheric Golden Dust & Fireflies */}
      <GoldenDust count={35} intensity={1} />

      {/* 4. Falling Rose Petals during Garden Reunion & Flowers (frames 2160 - 3900) */}
      {f >= 2160 && f <= 3900 && <FallingPetals count={24} />}

      {/* 5. Heart Bokeh during Reunion & Climax */}
      {f >= 2160 && <HeartBokeh count={f >= 3900 && f <= 5010 ? 32 : 16} />}

      {/* 6. Romantic Light Leaks & Anamorphic Lens Flare */}
      <LightLeak peak={f >= 3900 && f <= 5010} />

      {/* 7. Special Transition Flash at 00:17 ("Haa Haa Haa" Intro Drop) */}
      <TransitionFlash atFrame={505} duration={35} />

      {/* 8. Special Climax Burst Flash at 02:10 ("Moogamellam Kotti Theera") */}
      <TransitionFlash atFrame={3895} duration={40} />

      {/* 9. 2.39:1 CinemaScope Letterbox with Golden Trim */}
      <CinemaScopeLetterbox />

      {/* 10. Romantic Lyrical & Subtitle Overlay */}
      <LyricOverlay />
    </AbsoluteFill>
  );
};

const SceneContainer: React.FC<{
  dur: number;
  img: string;
  scaleFrom: number;
  scaleTo: number;
  panX: [number, number];
  panY: [number, number];
  fadeIn: number;
  fadeOut: number;
}> = ({ dur, img, scaleFrom, scaleTo, panX, panY, fadeIn, fadeOut }) => {
  const f = useCurrentFrame();

  let op = 1;
  if (fadeIn > 0 && f < fadeIn) {
    op = f / fadeIn;
  } else if (fadeOut > 0 && f > dur - fadeOut) {
    op = (dur - f) / fadeOut;
  }
  op = Math.max(0, Math.min(1, op));

  return (
    <div style={{ position: "absolute", inset: 0, opacity: op }}>
      <KenBurns src={img} dur={dur} scaleFrom={scaleFrom} scaleTo={scaleTo} panX={panX} panY={panY} />
    </div>
  );
};
