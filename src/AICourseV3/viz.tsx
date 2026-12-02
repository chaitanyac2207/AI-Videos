import React from "react";
import { C, MONO } from "./theme";
import { Pill } from "./ui";

export const RolesMapViz: React.FC = () => {
  const roles = [
    { role: "Data Analyst", sub: "What happened & why (SQL, charts)", c: C.blue },
    { role: "Data Scientist", sub: "Patterns, stats & experiments", c: C.cyan },
    { role: "ML Engineer", sub: "Builds & runs ML systems", c: C.violet },
    { role: "AI Engineer", sub: "Builds AI & LLM products", c: C.green },
  ];
  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
      {roles.map((r) => (
        <div
          key={r.role}
          style={{
            minHeight: 165,
            padding: "20px 22px",
            borderRadius: 18,
            boxSizing: "border-box",
            background: C.white,
            border: `3px solid ${r.c}`,
            display: "grid",
            alignContent: "space-between",
            gap: 10,
          }}
        >
          <Pill text={r.role} color={r.c} size={22} solid />
          <div style={{ fontSize: 27, fontWeight: 800, color: C.ink, lineHeight: 1.25 }}>{r.sub}</div>
        </div>
      ))}
    </div>
  );
};

export const UsStatsViz: React.FC<{ step: number }> = ({ step }) => (
  <div
    style={{
      width: 1728,
      padding: "22px 28px",
      borderRadius: 18,
      background: C.white,
      border: `3px solid ${C.blue}`,
      boxSizing: "border-box",
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 20,
    }}
  >
    <div
      style={{
        padding: "16px 20px",
        borderRadius: 14,
        background: step === 0 ? C.hlBg : C.tintInfoBg,
        border: `2.5px solid ${step === 0 ? C.amber : C.blue}`,
        display: "grid",
        gap: 8,
      }}
    >
      <Pill text="TOP SPECIALISED SKILL (2025)" color={step === 0 ? C.amber : C.blue} size={18} solid />
      <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.ink }}>Python (#1)</div>
    </div>
    <div
      style={{
        padding: "16px 20px",
        borderRadius: 14,
        background: step === 1 ? C.hlBg : C.white,
        border: `2.5px solid ${step === 1 ? C.amber : step > 1 ? C.blue : C.border}`,
        opacity: step >= 1 ? 1 : 0.3,
        display: "grid",
        gap: 8,
      }}
    >
      <Pill text="US AI JOB POSTINGS" color={step === 1 ? C.amber : C.blue} size={18} solid={step >= 1} />
      <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.ink }}>
        {step >= 1 ? "258,674" : "..."}
      </div>
    </div>
    <div
      style={{
        padding: "16px 20px",
        borderRadius: 14,
        background: step >= 2 ? C.hlBg : C.surface,
        border: `2.5px solid ${step >= 2 ? C.amber : C.border}`,
        opacity: step >= 2 ? 1 : 0.3,
        display: "grid",
        gap: 8,
      }}
    >
      <Pill text="SOURCE & SCOPE" color={C.amber} size={18} solid={step >= 2} />
      <div style={{ fontSize: 25, fontWeight: 800, color: C.ink }}>
        {step >= 2 ? "Lightcast / Stanford AI Index (Apr 2026) · US Data" : "..."}
      </div>
    </div>
  </div>
);

export const IndiaFresherViz: React.FC<{ step: number }> = ({ step }) => (
  <div style={{ width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
    <div
      style={{
        minHeight: 145,
        padding: "18px 22px",
        borderRadius: 18,
        background: step === 0 ? C.hlBg : C.white,
        border: `3px solid ${step === 0 ? C.amber : C.rose}`,
        display: "grid",
        alignContent: "space-between",
      }}
    >
      <Pill text="OVERALL FRESHER HIRING" color={C.rose} size={20} solid />
      <div style={{ fontSize: 34, fontWeight: 900, color: C.ink }}>~10% fall (YoY to Jul 2026)</div>
    </div>
    <div
      style={{
        minHeight: 145,
        padding: "18px 22px",
        borderRadius: 18,
        background: step === 1 ? C.hlBg : C.tintOkBg,
        border: `3px solid ${step === 1 ? C.amber : C.green}`,
        opacity: step >= 1 ? 1 : 0.3,
        display: "grid",
        alignContent: "space-between",
      }}
    >
      <Pill text="AI-LED FRESHER SHARE" color={C.green} size={20} solid={step >= 1} />
      <div style={{ fontSize: 34, fontWeight: 900, color: C.ink }}>
        {step >= 1 ? "~1% ➔ ~4% of postings" : "..."}
      </div>
    </div>
    <div
      style={{
        minHeight: 145,
        padding: "18px 22px",
        borderRadius: 18,
        background: step >= 2 ? C.hlBg : C.surface,
        border: `3px solid ${step >= 2 ? C.amber : C.border}`,
        opacity: step >= 2 ? 1 : 0.3,
        display: "grid",
        alignContent: "space-between",
      }}
    >
      <Pill text="SOURCE (READ 27 NOV 2026)" color={C.violet} size={20} solid={step >= 2} />
      <div style={{ fontSize: 26, fontWeight: 800, color: C.ink }}>
        {step >= 2 ? "foundit tracker via Masai School (India)" : "..."}
      </div>
    </div>
  </div>
);

export const AiLedSplitViz: React.FC<{ step: number }> = ({ step }) => {
  const rows = [
    { role: "AI / ML Engineer", pct: "~28%", c: C.blue },
    { role: "Data Analyst", pct: "~24%", c: C.cyan },
    { role: "Prompt Engineer", pct: "~12%", c: C.violet },
  ];
  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
      {rows.map((r, idx) => {
        const shown = step >= idx;
        const isCur = step === idx;
        return (
          <div
            key={r.role}
            style={{
              minHeight: 145,
              padding: "18px 24px",
              borderRadius: 18,
              background: !shown ? C.surface : isCur ? C.hlBg : C.white,
              border: `3px solid ${!shown ? C.border : isCur ? C.amber : r.c}`,
              opacity: !shown ? 0.25 : 1,
              display: "grid",
              alignContent: "space-between",
            }}
          >
            <Pill text={r.role} color={isCur ? C.amber : r.c} size={22} solid={shown} />
            <div style={{ fontFamily: MONO, fontSize: 42, fontWeight: 900, color: C.ink }}>
              {shown ? r.pct : "..."}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const CognizantEstViz: React.FC<{ step: number }> = ({ step }) => (
  <div style={{ width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
    <div
      style={{
        minHeight: 145,
        padding: "18px 22px",
        borderRadius: 18,
        background: step === 0 ? C.hlBg : C.white,
        border: `3px solid ${step === 0 ? C.amber : C.blue}`,
        display: "grid",
        alignContent: "space-between",
      }}
    >
      <Pill text="ENTRY-LEVEL TASKS BY AI" color={C.blue} size={20} solid />
      <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.ink }}>~37% (Estimate)</div>
    </div>
    <div
      style={{
        minHeight: 145,
        padding: "18px 22px",
        borderRadius: 18,
        background: step === 1 ? C.hlBg : C.tintOkBg,
        border: `3px solid ${step === 1 ? C.amber : C.green}`,
        opacity: step >= 1 ? 1 : 0.3,
        display: "grid",
        alignContent: "space-between",
      }}
    >
      <Pill text="HR LEADERS EXPECT NEW ROLES" color={C.green} size={20} solid={step >= 1} />
      <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.ink }}>
        {step >= 1 ? "94% (Estimate)" : "..."}
      </div>
    </div>
    <div
      style={{
        minHeight: 145,
        padding: "18px 22px",
        borderRadius: 18,
        background: step >= 2 ? C.hlBg : C.surface,
        border: `3px solid ${step >= 2 ? C.amber : C.border}`,
        opacity: step >= 2 ? 1 : 0.3,
        display: "grid",
        alignContent: "space-between",
      }}
    >
      <Pill text="SOURCE & DATE" color={C.violet} size={20} solid={step >= 2} />
      <div style={{ fontSize: 25, fontWeight: 800, color: C.ink }}>
        {step >= 2 ? "Cognizant & Pearson (Jun 2026) via BusinessToday (16 Nov 2026)" : "..."}
      </div>
    </div>
  </div>
);

export const PostingPartsViz: React.FC<{ step: number }> = ({ step }) => {
  const items = [
    { k: "1. TASKS FIRST", v: "What work you actually do", c: C.blue },
    { k: "2. MUST vs NICE", v: "Core needs vs bonus extras", c: C.amber },
    { k: "3. CALM CHECK", v: "Nobody ticks every bullet", c: C.green },
  ];
  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "1fr 60px 1fr 60px 1fr", alignItems: "center", gap: 12 }}>
      {items.map((it, idx) => {
        const shown = step >= idx;
        const isCur = step === idx;
        return (
          <React.Fragment key={it.k}>
            <div
              style={{
                minHeight: 145,
                padding: "18px 22px",
                borderRadius: 18,
                background: !shown ? C.surface : isCur ? C.hlBg : C.white,
                border: `3px solid ${!shown ? C.border : isCur ? C.amber : it.c}`,
                opacity: !shown ? 0.25 : 1,
                display: "grid",
                alignContent: "space-between",
              }}
            >
              <Pill text={it.k} color={isCur ? C.amber : it.c} size={20} solid={shown} />
              <div style={{ fontSize: 28, fontWeight: 800, color: C.ink }}>{shown ? it.v : "..."}</div>
            </div>
            {idx < 2 && (
              <div style={{ textAlign: "center", fontSize: 40, fontWeight: 900, color: step > idx ? C.blue : C.border }}>
                ➔
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const RolePhasesViz: React.FC<{ pair: 1 | 2; step: number }> = ({ pair, step }) => {
  const rows =
    pair === 1
      ? [
          { role: "Data Analyst", phases: "Phases 0, 1, 4 (+ Phase 3 Stats)", c: C.blue },
          { role: "Data Scientist", phases: "Phases 1, 3, 4, 5", c: C.cyan },
        ]
      : [
          { role: "ML Engineer", phases: "Phases 1, 2, 5, 6, 8", c: C.violet },
          { role: "AI Engineer", phases: "Phases 1, 2, 4, 7, 8", c: C.green },
        ];
  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
      {rows.map((r, idx) => {
        const isCur = (idx === 0 && step < (pair === 1 ? 2 : 1)) || (idx === 1 && step >= (pair === 1 ? 2 : 1));
        const shown = idx === 0 || step >= (pair === 1 ? 2 : 1);
        return (
          <div
            key={r.role}
            style={{
              minHeight: 145,
              padding: "20px 26px",
              borderRadius: 18,
              background: !shown ? C.surface : isCur ? C.hlBg : C.white,
              border: `3px solid ${!shown ? C.border : isCur ? C.amber : r.c}`,
              opacity: !shown ? 0.3 : 1,
              display: "grid",
              alignContent: "space-between",
            }}
          >
            <Pill text={`${r.role} (Suggested)`} color={isCur ? C.amber : r.c} size={22} solid={shown} />
            <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>
              {shown ? r.phases : "..."}
            </div>
          </div>
        );
      })}
    </div>
  );
};
