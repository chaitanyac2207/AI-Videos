import React from "react";
import { useCurrentFrame, random } from "remotion";

/* ----------------- 2.39:1 CinemaScope Letterbox ----------------- */
export const CinemaScopeLetterbox: React.FC = () => {
  // 1920x1080 at 2.39:1 aspect ratio means visible height = 1920 / 2.39 = ~803px
  // Matte bar height = (1080 - 803) / 2 = ~138px
  const barHeight = 132;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 40 }}>
      {/* Top Letterbox Bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: barHeight,
          background: "#080706",
          borderBottom: "1.5px solid rgba(255, 215, 120, 0.35)",
          boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
        }}
      />
      {/* Bottom Letterbox Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: barHeight,
          background: "#080706",
          borderTop: "1.5px solid rgba(255, 215, 120, 0.35)",
          boxShadow: "0 -6px 18px rgba(0,0,0,0.45)",
        }}
      />
    </div>
  );
};

/* ----------------- Handheld Camera Breathing / Gimbal Drift ----------------- */
export const HandheldCamera: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const swayX = Math.sin(f * 0.025) * 5 + Math.cos(f * 0.012) * 3;
  const swayY = Math.cos(f * 0.028) * 4 + Math.sin(f * 0.015) * 2;
  const rot = Math.sin(f * 0.018) * 0.25;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `translate(${swayX}px, ${swayY}px) rotate(${rot}deg)`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};

/* ----------------- Floating Golden Dust & Fireflies ----------------- */
export const GoldenDust: React.FC<{ count?: number; intensity?: number }> = ({ count = 35, intensity = 1 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20 }}>
      {Array.from({ length: count }, (_, i) => {
        const x0 = random(`gd_x_${i}`) * 1920;
        const y0 = random(`gd_y_${i}`) * 1080;
        const speed = 0.4 + random(`gd_s_${i}`) * 0.8;
        const size = (3 + random(`gd_r_${i}`) * 7) * intensity;
        const y = (((y0 - f * speed) % 1080) + 1080) % 1080;
        const x = x0 + Math.sin((f + i * 20) / 40) * 25;
        const pulse = 0.4 + 0.6 * Math.sin((f + i * 15) / 25);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: i % 2 === 0 ? "#FFD700" : "#FFA07A",
              boxShadow: `0 0 ${size * 3}px ${i % 2 === 0 ? "rgba(255,215,0,0.9)" : "rgba(255,160,122,0.9)"}`,
              opacity: pulse * 0.85,
            }}
          />
        );
      })}
    </div>
  );
};

/* ----------------- Romantic Floating Rose Petals ----------------- */
export const FallingPetals: React.FC<{ count?: number }> = ({ count = 22 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 22 }}>
      {Array.from({ length: count }, (_, i) => {
        const x0 = random(`petal_x_${i}`) * 1920;
        const y0 = random(`petal_y_${i}`) * 1080;
        const speed = 0.8 + random(`petal_sp_${i}`) * 1.2;
        const size = 18 + random(`petal_sz_${i}`) * 20;
        const y = (y0 + f * speed) % 1080;
        const x = x0 + Math.sin((f + i * 35) / 45) * 50;
        const rot = (f * 1.5 + i * 45) % 360;
        const op = 0.4 + 0.5 * Math.sin((f + i * 12) / 30);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size * 0.7,
              borderRadius: "50% 10% 50% 50%",
              background: i % 3 === 0 ? "#E63946" : i % 3 === 1 ? "#FF6B8B" : "#D62246",
              boxShadow: "0 4px 12px rgba(230,57,70,0.45)",
              transform: `rotate(${rot}deg)`,
              opacity: op,
              filter: "blur(0.5px)",
            }}
          />
        );
      })}
    </div>
  );
};

/* ----------------- Romantic Floating Heart Bokeh ----------------- */
export const HeartBokeh: React.FC<{ count?: number }> = ({ count = 18 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 21 }}>
      {Array.from({ length: count }, (_, i) => {
        const x0 = random(`hb_x_${i}`) * 1920;
        const y0 = random(`hb_y_${i}`) * 1080;
        const speed = 0.5 + random(`hb_sp_${i}`) * 0.9;
        const scale = 0.6 + random(`hb_sc_${i}`) * 0.9;
        const y = (((y0 - f * speed) % 1080) + 1080) % 1080;
        const x = x0 + Math.sin((f + i * 30) / 50) * 35;
        const rot = Math.sin((f + i * 25) / 40) * 20;
        const op = 0.35 + 0.45 * Math.sin((f + i * 18) / 30);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              transform: `scale(${scale}) rotate(${rot}deg)`,
              opacity: op,
              filter: "drop-shadow(0 0 12px rgba(255,105,180,0.65))",
            }}
          >
            <svg width="38" height="38" viewBox="0 0 24 24" fill={i % 3 === 0 ? "#FF69B4" : i % 3 === 1 ? "#FFB6C1" : "#FFD700"}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

/* ----------------- Romantic Light Leaks & Lens Flare ----------------- */
export const LightLeak: React.FC<{ peak?: boolean }> = ({ peak }) => {
  const f = useCurrentFrame();
  const driftX = Math.sin(f / 60) * 120;
  const driftY = Math.cos(f / 75) * 80;
  const pulse = peak ? 0.45 + 0.35 * Math.sin(f / 15) : 0.22 + 0.16 * Math.sin(f / 45);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 23, mixBlendMode: "screen" }}>
      {/* Top Left Golden Sunlight Source */}
      <div
        style={{
          position: "absolute",
          top: -220 + driftY,
          left: -220 + driftX,
          width: 950,
          height: 950,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,225,140,0.9) 0%, rgba(255,170,90,0.5) 45%, transparent 75%)",
          opacity: pulse,
        }}
      />
      {/* Bottom Right Soft Peach Glow */}
      <div
        style={{
          position: "absolute",
          bottom: -260 - driftY,
          right: -260 - driftX,
          width: 980,
          height: 980,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,160,190,0.75) 0%, rgba(255,200,130,0.4) 50%, transparent 75%)",
          opacity: pulse * 0.9,
        }}
      />
    </div>
  );
};

/* ----------------- Special Transition Flash (e.g. 00:17 Vocal Hook Drop) ----------------- */
export const TransitionFlash: React.FC<{ atFrame: number; duration?: number }> = ({ atFrame, duration = 30 }) => {
  const f = useCurrentFrame();
  if (f < atFrame || f > atFrame + duration) return null;

  const half = duration / 2;
  const progress = f - atFrame;
  const op = progress < half ? progress / half : 1 - (progress - half) / half;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(circle at 50% 50%, rgba(255,250,230,0.95) 0%, rgba(255,190,110,0.7) 50%, transparent 85%)",
        opacity: op,
        mixBlendMode: "screen",
        pointerEvents: "none",
        zIndex: 35,
      }}
    />
  );
};

/* ----------------- Cinematic Ken Burns Image Wrapper ----------------- */
export const KenBurns: React.FC<{
  src: string;
  dur: number;
  scaleFrom?: number;
  scaleTo?: number;
  panX?: [number, number];
  panY?: [number, number];
}> = ({ src, dur, scaleFrom = 1.0, scaleTo = 1.12, panX = [0, -20], panY = [0, -15] }) => {
  const f = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, f / dur));
  const scale = scaleFrom + (scaleTo - scaleFrom) * progress;
  const x = panX[0] + (panX[1] - panX[0]) * progress;
  const y = panY[0] + (panY[1] - panY[0]) * progress;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <img
        src={src}
        alt="Cinema Scene"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translate(${x}px, ${y}px)`,
          transformOrigin: "center center",
        }}
      />
      {/* Soft Cinematic Warm Film Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(45,18,8,0.35) 100%)",
          pointerEvents: "none",
        }}
      />
      {/* Golden Hour Warm Color Grading Tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, rgba(255,210,120,0.12) 0%, rgba(255,150,170,0.08) 100%)",
          pointerEvents: "none",
          mixBlendMode: "overlay",
        }}
      />
    </div>
  );
};
