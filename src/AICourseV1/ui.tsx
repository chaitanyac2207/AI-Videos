import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Audio } from "@remotion/media";
import { C, FONT } from "./theme";
import { SCENES } from "./script";
import { lineStarts } from "./timing";

export const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const prog = (f: number, a: number, b: number) =>
  b <= a ? (f >= b ? 1 : 0) : interpolate(f, [a, b], [0, 1], CL);
export const easeOut = (x: number) => Easing.out(Easing.cubic)(Math.max(0, Math.min(1, x)));
export const pulse = (f: number, period = 40) => 0.5 + 0.5 * Math.sin((f / period) * Math.PI * 2);

/* ----------------------------- SFX ----------------------------- */
export const Sfx: React.FC<{ name: string; at: number; vol?: number }> = ({ name, at, vol = 0.4 }) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={90} premountFor={90} style={{ pointerEvents: "none" }}>
    <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
  </Sequence>
);

/* ----------------------- Video 13 Style Background ----------------------- */
export const Background: React.FC<{ accent: string }> = ({ accent }) => {
  const f = useCurrentFrame();
  const drift = f * 0.25;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, ${C.white} 0%, ${C.sky} 55%, ${C.mist} 100%)` }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(31,107,255,0.09) 1.5px, transparent 0)`,
          backgroundSize: "40px 40px",
          backgroundPosition: `${drift}px ${drift * 0.5}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 820,
          height: 820,
          borderRadius: 410,
          background: `radial-gradient(circle, ${accent}22 0%, ${accent}0c 42%, transparent 72%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -240,
          left: -150,
          width: 720,
          height: 720,
          borderRadius: 360,
          background: `radial-gradient(circle, ${C.cyan}1a 0%, ${C.cyan}0a 42%, transparent 72%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------------- SceneShell with Video 13 Zoom + Diagonal Light Sweep ---------------- */
export const SceneShell: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 12, dur - 12, dur], [0, 1, 1, 0], CL);
  const sc =
    interpolate(f, [0, 22], [1.045, 1], { ...CL, easing: Easing.out(Easing.cubic) }) *
    interpolate(f, [dur - 14, dur], [1, 0.97], CL);
  const sweepX = interpolate(f, [0, 26], [-700, 2500], CL);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: op, transform: `scale(${sc})`, fontFamily: FONT, color: C.ink }}>
        {children}
      </AbsoluteFill>
      {f < 28 && (
        <div
          style={{
            position: "absolute",
            top: -200,
            left: sweepX,
            width: 460,
            height: 1500,
            transform: "rotate(18deg)",
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)",
            opacity: 0.78,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/* ------------------------------ Reveal & Pop ------------------------------ */
type Dir = "up" | "down" | "left" | "right" | "scale" | "none";
export const Reveal: React.FC<{
  at: number;
  out?: number;
  dir?: Dir;
  dist?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ at, out, dir = "up", dist = 42, style, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!Number.isFinite(at) || f < at) return null;
  const hasOut = out !== undefined && Number.isFinite(out);
  if (hasOut && f > out + 12) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 15, stiffness: 110, mass: 0.7 } });
  const o = Math.min(1, (f - at) / 8) * (hasOut ? interpolate(f, [out, out + 12], [1, 0], CL) : 1);
  let tx = 0, ty = 0, sc = 1;
  if (dir === "up") ty = (1 - s) * dist;
  if (dir === "down") ty = -(1 - s) * dist;
  if (dir === "left") tx = (1 - s) * dist;
  if (dir === "right") tx = -(1 - s) * dist;
  if (dir === "scale") sc = 0.72 + 0.28 * s;
  const hasPos = style && (style.left !== undefined || style.top !== undefined || style.position !== undefined);
  return (
    <div style={{ ...(hasPos ? { position: "absolute" as const } : {}), ...style, opacity: o, transform: `translate(${tx}px,${ty}px) scale(${sc})` }}>
      {children}
    </div>
  );
};

export const Pop: React.FC<{ at: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 14, stiffness: 120, mass: 0.6 } });
  return (
    <div style={{ opacity: Math.min(1, (f - at) / 8), transform: `scale(${0.82 + 0.18 * s})`, ...style }}>
      {children}
    </div>
  );
};

/* ------------------------------ Card ------------------------------ */
export const Card: React.FC<{
  w?: number | string;
  h?: number | string;
  pad?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ring?: string;
  bg?: string;
}> = ({ w, h, pad = 26, style, children, ring, bg }) => (
  <div
    style={{
      width: w,
      height: h,
      padding: pad,
      boxSizing: "border-box",
      borderRadius: 28,
      background: bg ?? "rgba(255,255,255,0.96)",
      border: `2.5px solid ${ring ?? "rgba(31,107,255,0.16)"}`,
      boxShadow: ring ? `0 16px 46px ${ring}22` : "0 16px 38px rgba(10,31,68,0.06)",
      ...style,
    }}
  >
    {children}
  </div>
);

/* ------------------------------ Pill ------------------------------ */
export const Pill: React.FC<{
  text: string;
  color?: string;
  size?: number;
  solid?: boolean;
  icon?: string;
}> = ({ text, color = C.blue, size = 24, solid = false, icon }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: `${Math.round(size * 0.28)}px ${Math.round(size * 0.72)}px`,
      borderRadius: 999,
      background: solid ? color : `${color}16`,
      border: solid ? "none" : `2px solid ${color}`,
      color: solid ? "#FFFFFF" : color,
      fontSize: size,
      fontWeight: 800,
      fontFamily: FONT,
      lineHeight: 1.25,
      whiteSpace: "nowrap",
      boxShadow: solid ? `0 8px 24px ${color}44` : "none",
    }}
  >
    {icon && <span style={{ fontSize: size * 1.05 }}>{icon}</span>}
    <span>{text}</span>
  </div>
);

/* -------------------------- StageHeading -------------------------- */
export const StageHeading: React.FC<{ no?: string; title: string; accent: string; right?: string }> = ({
  no,
  title,
  accent,
  right,
}) => (
  <div style={{ position: "absolute", top: 44, left: 96, width: 1728, display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 10 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      {no && (
        <div
          style={{
            padding: "9px 22px",
            borderRadius: 14,
            background: accent,
            color: "#FFFFFF",
            fontWeight: 900,
            fontSize: 24,
            letterSpacing: 1.6,
            boxShadow: `0 6px 20px ${accent}40`,
          }}
        >
          {no}
        </div>
      )}
      <div style={{ fontSize: 48, fontWeight: 900, color: C.ink, lineHeight: 1.15, letterSpacing: -0.6 }}>
        {title}
      </div>
    </div>
    {right && <Pill text={right} color={accent} size={22} />}
  </div>
);

/* ------------------------------ Callout & CheckBanner ------------------------------ */
type CalloutKind = "idea" | "predict" | "try" | "trap" | "check" | "remember" | "advanced";
const CALLOUT_MAP: Record<CalloutKind, { icon: string; label: string; bg: string; ink: string; border: string }> = {
  idea: { icon: "💡", label: "IDEA", bg: C.tintInfoBg, ink: C.tintInfoInk, border: C.blue },
  predict: { icon: "🧠", label: "PREDICT", bg: C.tintVioletBg, ink: C.tintVioletInk, border: C.violet },
  try: { icon: "⏸️", label: "TRY IT", bg: C.tintWarnBg, ink: C.tintWarnInk, border: C.amber },
  trap: { icon: "⚠", label: "CAREFUL", bg: C.tintWarnBg, ink: C.tintWarnInk, border: C.amber },
  check: { icon: "✅", label: "CHECK", bg: C.tintOkBg, ink: C.tintOkInk, border: C.green },
  remember: { icon: "📌", label: "REMEMBER", bg: C.tintInfoBg, ink: C.tintInfoInk, border: C.blue },
  advanced: { icon: "🚀", label: "GO DEEPER", bg: C.tintVioletBg, ink: C.tintVioletInk, border: C.violet },
};

export const Callout: React.FC<{
  kind: CalloutKind;
  title?: string;
  children: React.ReactNode;
  w?: number;
  style?: React.CSSProperties;
}> = ({ kind, title, children, w, style }) => {
  const m = CALLOUT_MAP[kind];
  return (
    <div style={{ width: w, padding: "18px 28px", borderRadius: 20, background: m.bg, border: `2.5px solid ${m.border}`, color: m.ink, boxSizing: "border-box", boxShadow: `0 10px 28px ${m.border}1f`, ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 22, fontWeight: 900, letterSpacing: 0.6, marginBottom: 4 }}>
        <span>{m.icon}</span>
        <span>{title ? `${m.label}: ${title}` : m.label}</span>
      </div>
      <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.35 }}>{children}</div>
    </div>
  );
};

export const CheckBanner: React.FC<{ at: number; text: string; top?: number }> = ({ at, text, top = 745 }) => {
  if (!text) return null;
  return (
    <>
      <Reveal at={at} dir="up" dist={24} style={{ left: 96, top, width: 1728 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 32px",
            borderRadius: 22,
            background: "rgba(236, 253, 245, 0.96)",
            border: `2.5px solid ${C.green}`,
            boxShadow: `0 10px 30px ${C.green}22`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Pill text="✅ CHECKPOINT" color={C.green} size={22} solid />
            <span style={{ fontSize: 30, fontWeight: 800, color: C.tintOkInk }}>{text}</span>
          </div>
          <Pill text="Understood" color={C.green} size={20} />
        </div>
      </Reveal>
      <Sfx name="chime" at={at} vol={0.35} />
    </>
  );
};

/* ------------------------- Zero-Timer Try-It Card ------------------------- */
export const TryItCard: React.FC<{
  at: number;
  label: string;
  prompt: string;
  hint?: string;
}> = ({ at, label, prompt, hint }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <Pop at={at}>
      <Card w={1728} ring={C.amber} bg="rgba(254, 243, 199, 0.94)" pad={44}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <Pill text={`⏸️ ${label} · TRY IT`} size={28} color={C.amber} solid />
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Pill text="Show Answer" size={24} color={C.blue} />
            <Pill text="Next" size={24} color={C.green} />
            <Pill text="NO TIMER" size={24} color={C.amber} />
          </div>
        </div>
        <div style={{ fontSize: 44, fontWeight: 900, color: C.ink, lineHeight: 1.35, marginBottom: hint ? 20 : 0 }}>
          {prompt}
        </div>
        {hint && (
          <div style={{ fontSize: 30, fontWeight: 700, color: C.tintWarnInk }}>
            💡 {hint}
          </div>
        )}
      </Card>
    </Pop>
  );
};

/* -------------------- Reusable Scene Layouts (NO Repetitive Plain Rows) -------------------- */
export type V1Props = { idx: number; dur: number; speechFrames: number[] | null };

export const sceneMeta = (idx: number, dur: number, speechFrames: number[] | null) => {
  const s = SCENES[idx];
  const L = lineStarts(s.lines, dur);
  const f = useCurrentFrame();
  let active = 0;
  L.forEach((t, k) => {
    if (f >= t) active = k;
  });
  const lastIdx = s.steps.length - 1;
  const checkAt = L[lastIdx] + Math.max(18, Math.round((speechFrames?.[lastIdx] ?? 60) * 0.6));
  const badge = `SCENE ${String(s.sceneNo).padStart(2, "0")} · ${s.kind}`;
  return { s, L, f, active, checkAt, badge };
};

export const TryItSceneView: React.FC<V1Props> = ({ idx, dur }) => {
  const { s, L, f, badge } = sceneMeta(idx, dur, null);
  const qStart = L[0];
  const aStart = L[1] ?? qStart + 240;
  const qStep = s.steps[0];
  const aStep = s.steps[1];

  return (
    <>
      <StageHeading no={badge} title={s.title} accent={C.amber} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 210, width: 1728 }}>
        {f < aStart ? (
          <TryItCard
            at={qStart}
            label={qStep.label}
            prompt={qStep.show}
            hint="No timer and no countdown — pause the video to think before Answer appears."
          />
        ) : (
          aStep && (
            <Pop at={aStart}>
              <Card w={1728} ring={C.green} bg={C.tintOkBg} pad={46}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                  <Pill text={`✅ ${aStep.label}`} size={28} color={C.green} solid />
                  <Pill text="ANSWER" size={24} color={C.green} />
                </div>
                <div style={{ fontSize: 48, fontWeight: 900, color: C.ink, lineHeight: 1.32 }}>
                  {aStep.show}
                </div>
              </Card>
            </Pop>
          )
        )}
      </div>
      <Sfx name="chime" at={qStart} vol={0.3} />
      {aStep && <Sfx name="chime" at={aStart} vol={0.4} />}
    </>
  );
};

export type TrioCardSpec = { icon: string; title?: string; sub: string; color: string; pill?: string };

export const HeroTrioScene: React.FC<
  V1Props & {
    banner?: string;
    cards: [TrioCardSpec, TrioCardSpec, TrioCardSpec];
  }
> = ({ idx, dur, speechFrames, banner, cards }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      {banner && (
        <Reveal at={L[0]} dir="right" dist={44} style={{ left: 96, top: 155 }}>
          <Pill text={banner} size={28} solid color={s.accent} />
        </Reveal>
      )}
      <div style={{ position: "absolute", left: 96, top: banner ? 235 : 190, width: 1728, display: "flex", gap: 36 }}>
        {cards.map((c, k) => {
          const isCur = active === k;
          return (
            <Reveal key={k} at={L[k]} dir="up" dist={40} style={{ width: 552 }}>
              <Card
                w={552}
                h={banner ? 455 : 495}
                pad={32}
                ring={isCur ? C.amber : c.color}
                bg={isCur ? "rgba(255, 251, 235, 0.98)" : "rgba(255,255,255,0.96)"}
                style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ fontSize: 64, lineHeight: 1 }}>{c.icon}</div>
                    <Pill text={s.steps[k].label} color={isCur ? C.amber : c.color} size={20} solid={isCur} />
                  </div>
                  <div style={{ fontSize: 34, fontWeight: 900, color: isCur ? C.ink : c.color, marginTop: 22, lineHeight: 1.25 }}>
                    {s.steps[k].show}
                  </div>
                </div>
                <div
                  style={{
                    padding: "18px 22px",
                    borderRadius: 18,
                    background: isCur ? C.hlBg : `${c.color}10`,
                    border: `2px solid ${isCur ? C.amber : `${c.color}30`}`,
                    fontSize: 25,
                    fontWeight: 700,
                    color: C.sub,
                    lineHeight: 1.4,
                  }}
                >
                  {c.sub}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const StepChainScene: React.FC<
  V1Props & {
    banner: string;
    nodes: [TrioCardSpec, TrioCardSpec, TrioCardSpec];
  }
> = ({ idx, dur, speechFrames, banner, nodes }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="right" dist={40} style={{ left: 96, top: 155 }}>
        <Pill text={banner} size={28} solid color={s.accent} />
      </Reveal>
      <div style={{ position: "absolute", left: 96, top: 240, width: 1728, display: "flex", alignItems: "center", gap: 20 }}>
        {nodes.map((n, k) => {
          const isCur = active === k;
          return (
            <React.Fragment key={k}>
              <Reveal at={L[k]} dir="scale" style={{ width: 516 }}>
                <Card
                  w={516}
                  h={450}
                  pad={30}
                  ring={isCur ? C.amber : n.color}
                  bg={isCur ? "rgba(255, 251, 235, 0.98)" : "rgba(255,255,255,0.96)"}
                  style={{ textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
                >
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <Pill text={n.pill ?? s.steps[k].label} color={isCur ? C.amber : n.color} size={22} solid />
                  </div>
                  <div>
                    <div style={{ fontSize: 68, lineHeight: 1.1 }}>{n.icon}</div>
                    <div style={{ fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 18, lineHeight: 1.25 }}>
                      {s.steps[k].show}
                    </div>
                  </div>
                  <div style={{ padding: "14px 18px", borderRadius: 16, background: `${n.color}12`, fontSize: 24, fontWeight: 700, color: C.sub }}>
                    {n.sub}
                  </div>
                </Card>
              </Reveal>
              {k < 2 && (
                <Reveal at={L[k + 1]} dir="left" dist={24}>
                  <div style={{ fontSize: 54, fontWeight: 900, color: s.accent }}>➔</div>
                </Reveal>
              )}
            </React.Fragment>
          );
        })}
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const AppShowcaseScene: React.FC<
  V1Props & {
    mockupTitle: string;
    mockupColor: string;
    renderMockup: (activeStep: number) => React.ReactNode;
  }
> = ({ idx, dur, speechFrames, mockupTitle, mockupColor, renderMockup }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="left" style={{ left: 96, top: 175, width: 690 }}>
        <Card w={690} h={525} pad={30} ring={mockupColor}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <Pill text={mockupTitle} color={mockupColor} size={24} solid />
          </div>
          {renderMockup(active)}
        </Card>
      </Reveal>
      <div style={{ position: "absolute", left: 826, top: 175, width: 998, display: "flex", flexDirection: "column", gap: 22 }}>
        {s.steps.map((st, k) => {
          const isCur = active === k;
          return (
            <Reveal key={k} at={L[k]} dir="right" style={{ width: 998 }}>
              <Card
                w={998}
                h={160}
                pad={26}
                ring={isCur ? C.amber : mockupColor}
                bg={isCur ? C.hlBg : "rgba(255,255,255,0.96)"}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}
              >
                <div style={{ fontSize: 34, fontWeight: 900, color: C.ink, lineHeight: 1.28 }}>{st.show}</div>
                <Pill text={st.label} color={isCur ? C.amber : mockupColor} size={22} solid={isCur} />
              </Card>
            </Reveal>
          );
        })}
      </div>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};
