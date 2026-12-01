import React from "react";
import { C } from "./theme";
import { Pill } from "./ui";

export type PhaseMeta = {
  no: string;
  name: string;
  lessons: number;
  hours: string;
  build: string;
  color: string;
  bullets: string[];
  note?: string;
};

/* ==================== Single Phase Card (Step-by-Step Build) ==================== */
export const PhaseSpotlightViz: React.FC<{
  phase: PhaseMeta;
  step: number; // 0 = header + metrics, 1..3 = bullets 1..3 one by one, 4 = build goal
}> = ({ phase, step }) => {
  return (
    <div
      style={{
        width: 1728,
        background: C.white,
        border: `3px solid ${phase.color}`,
        borderRadius: 22,
        padding: 34,
        boxSizing: "border-box",
        boxShadow: `0 0 0 5px ${phase.color}16, 0 14px 32px rgba(15, 23, 42, 0.08)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Pill text={phase.no} color={phase.color} size={26} solid />
          <div style={{ fontSize: 44, fontWeight: 900, color: C.ink }}>{phase.name}</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          <Pill text={`📚 ${phase.lessons} Videos`} color={phase.color} size={24} />
          <Pill text={`⏱ ${phase.hours}`} color={C.violet} size={24} />
        </div>
      </div>

      {/* 3 bullets revealed 1 by 1 with current highlight */}
      <div style={{ display: "grid", gap: 16 }}>
        {phase.bullets.map((b, idx) => {
          const bStep = idx + 1;
          if (step < bStep) return null;
          const isCur = step === bStep;
          return (
            <div
              key={b}
              style={{
                padding: "18px 24px",
                borderRadius: 14,
                background: isCur ? C.hlBg : C.surface,
                border: `2.5px solid ${isCur ? C.amber : C.border}`,
                fontSize: 34,
                fontWeight: 800,
                color: isCur ? C.ink : C.sub,
                opacity: isCur ? 1 : 0.72,
              }}
            >
              {bStep}. {b}
            </div>
          );
        })}
      </div>

      {/* Build goal revealed at step >= 4 */}
      {step >= 4 && (
        <div
          style={{
            marginTop: 22,
            padding: "20px 26px",
            borderRadius: 14,
            background: C.tintOkBg,
            border: `2.5px solid ${C.green}`,
            color: C.tintOkInk,
            fontSize: 34,
            fontWeight: 900,
          }}
        >
          🛠️ You Build: {phase.build}
          {phase.note && (
            <span style={{ fontSize: 28, fontWeight: 700, color: C.amber, marginLeft: 18 }}>
              ({phase.note})
            </span>
          )}
        </div>
      )}
    </div>
  );
};

/* ==================== 10-Milestone Road Map (Revealed One by One in S16) ==================== */
export const TenMilestoneRoadViz: React.FC<{ count: number }> = ({ count }) => {
  const milestones = [
    { id: "P0", title: "Start Here", meta: "8 · 4h 50m", c: C.blue },
    { id: "P1", title: "Python Zero", meta: "43 · 33h 25m", c: C.blue },
    { id: "P2", title: "Problem Solving", meta: "10 · 8h", c: C.cyan },
    { id: "P3", title: "Maths Gently", meta: "20 · 17h 25m", c: C.cyan },
    { id: "P4", title: "Data & SQL", meta: "14 · 11h 40m", c: C.green },
    { id: "P5", title: "Machine Learning", meta: "18 · 15h 10m", c: C.green },
    { id: "P6", title: "Deep Learning", meta: "12 · 10h 50m", c: C.violet },
    { id: "P7", title: "LLMs & AI Apps", meta: "18 · 16h 15m", c: C.violet },
    { id: "P8", title: "Ship It", meta: "8 · 7h 15m", c: C.amber },
    { id: "P9", title: "Career Ready", meta: "10 · 8h 35m", c: C.rose },
  ];

  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20 }}>
      {milestones.map((m, idx) => {
        const shown = idx < count;
        const isCurrent = idx === count - 1;
        return (
          <div
            key={m.id}
            style={{
              height: 220,
              borderRadius: 18,
              padding: 20,
              boxSizing: "border-box",
              background: !shown ? C.surface : isCurrent ? C.hlBg : C.white,
              border: `3px solid ${!shown ? C.border : isCurrent ? C.amber : m.c}`,
              opacity: !shown ? 0.25 : 1,
              display: "grid",
              alignContent: "space-between",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text={m.id} color={m.c} size={22} solid={shown} />
              <span style={{ fontSize: 22, fontWeight: 800, color: C.sub }}>{m.meta}</span>
            </div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.ink, lineHeight: 1.15 }}>
              {shown ? m.title : "..."}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ==================== 6-Step Lesson Cycle Diagram (S5) ==================== */
export const SixStepLessonViz: React.FC<{ step: number }> = ({ step }) => {
  const items = [
    { n: "1", t: "Hear It", s: "Plain story first" },
    { n: "2", t: "See It", s: "Step-by-step picture" },
    { n: "3", t: "Type It", s: "Line by line" },
    { n: "4", t: "Run It", s: "Wait -> real output" },
    { n: "5", t: "Try It", s: "Try-It card · NO timer" },
    { n: "6", t: "Check It", s: "Show Answer + recap!" },
  ];

  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 18 }}>
      {items.map((it, idx) => {
        const shown = idx < step;
        const isCur = idx === step - 1;
        if (!shown) return <div key={it.n} />;
        return (
          <div
            key={it.n}
            style={{
              height: 260,
              padding: 22,
              boxSizing: "border-box",
              borderRadius: 18,
              background: isCur ? C.hlBg : C.white,
              border: `3px solid ${isCur ? C.amber : C.blue}`,
              opacity: isCur ? 1 : 0.72,
              display: "grid",
              alignContent: "space-between",
            }}
          >
            <Pill text={`STEP ${it.n}`} color={isCur ? C.amber : C.blue} size={22} solid />
            <div style={{ fontSize: 36, fontWeight: 900, color: C.ink }}>{it.t}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub }}>{it.s}</div>
          </div>
        );
      })}
    </div>
  );
};
