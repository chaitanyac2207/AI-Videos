import React from "react";
import { C, MONO } from "./theme";
import { Pill } from "./ui";

export const ThreeWordsViz: React.FC<{ step: number }> = ({ step }) => {
  const cols = [
    { k: "1. DATA", d: "The information we give", c: C.blue },
    { k: "2. EXAMPLE", d: "One sample + its answer", c: C.cyan },
    { k: "3. MODEL", d: "What the computer learned", c: C.violet },
  ];
  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
      {cols.map((it, idx) => {
        const shown = step >= idx;
        const isCur = step === idx;
        return (
          <div
            key={it.k}
            style={{
              height: 155,
              padding: "20px 24px",
              borderRadius: 18,
              boxSizing: "border-box",
              background: !shown ? C.surface : isCur ? C.hlBg : C.white,
              border: `3px solid ${!shown ? C.border : isCur ? C.amber : it.c}`,
              opacity: !shown ? 0.25 : isCur ? 1 : 0.78,
              display: "grid",
              alignContent: "space-between",
            }}
          >
            <Pill text={it.k} color={isCur ? C.amber : it.c} size={22} solid={shown} />
            <div style={{ fontSize: 30, fontWeight: 900, color: C.ink }}>
              {shown ? it.d : "..."}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const RulesVsLearningViz: React.FC<{ mode: "rules" | "learning"; step: number }> = ({ mode, step }) => {
  const isRules = mode === "rules";
  const box1 = isRules ? "DATA" : "DATA";
  const box2 = isRules ? "HUMAN RULES" : "ANSWERS";
  const box3 = isRules ? "ANSWERS" : "MODEL (RULES)";

  return (
    <div
      style={{
        width: 1728,
        padding: "22px 28px",
        borderRadius: 18,
        background: C.white,
        border: `3px solid ${isRules ? C.blue : C.green}`,
        boxSizing: "border-box",
        display: "grid",
        gridTemplateColumns: "1fr 70px 1fr 70px 1fr",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div
        style={{
          padding: "18px 22px",
          borderRadius: 14,
          background: step === 0 ? C.hlBg : C.tintInfoBg,
          border: `2.5px solid ${step === 0 ? C.amber : C.blue}`,
          textAlign: "center",
          fontFamily: MONO,
          fontSize: 32,
          fontWeight: 900,
          color: C.ink,
        }}
      >
        {box1}
      </div>
      <div style={{ textAlign: "center", fontSize: 40, fontWeight: 900, color: C.sub }}>+</div>
      <div
        style={{
          padding: "18px 22px",
          borderRadius: 14,
          background: step === 1 ? C.hlBg : C.surface,
          border: `2.5px solid ${step === 1 ? C.amber : isRules ? C.blue : C.green}`,
          textAlign: "center",
          fontFamily: MONO,
          fontSize: 32,
          fontWeight: 900,
          color: C.ink,
        }}
      >
        {box2}
      </div>
      <div style={{ textAlign: "center", fontSize: 42, fontWeight: 900, color: isRules ? C.blue : C.green }}>➔</div>
      <div
        style={{
          padding: "18px 22px",
          borderRadius: 14,
          background: step >= 2 ? (isRules ? C.hlBg : C.tintOkBg) : C.surface,
          border: `2.5px solid ${step >= 2 ? (isRules ? C.amber : C.green) : C.border}`,
          opacity: step >= 2 ? 1 : 0.45,
          textAlign: "center",
          fontFamily: MONO,
          fontSize: 32,
          fontWeight: 900,
          color: C.ink,
        }}
      >
        {box3}
      </div>
    </div>
  );
};

export const AiCirclesViz: React.FC<{ step: number; showGenAi?: boolean }> = ({ step, showGenAi = false }) => (
  <div
    style={{
      width: 1728,
      height: 245,
      padding: "18px 28px",
      borderRadius: 18,
      background: C.white,
      border: `3px solid ${C.blue}`,
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 24,
    }}
  >
    {/* Nested pill/circle representation fitting cleanly in landscape frame */}
    <div
      style={{
        flex: 1,
        height: 196,
        borderRadius: 999,
        padding: "14px 28px",
        boxSizing: "border-box",
        background: step === 0 ? C.hlBg : C.tintInfoBg,
        border: `3.5px solid ${step === 0 ? C.amber : C.blue}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
      }}
    >
      <div style={{ fontSize: 30, fontWeight: 900, color: C.tintInfoInk, paddingLeft: 8 }}>
        1. AI (Largest)
      </div>
      <div
        style={{
          flex: 1,
          height: 148,
          borderRadius: 999,
          padding: "12px 24px",
          boxSizing: "border-box",
          background: step < 1 ? C.surface : step === 1 ? C.hlBg : C.tintOkBg,
          border: `3.5px solid ${step < 1 ? C.border : step === 1 ? C.amber : C.green}`,
          opacity: step >= 1 ? 1 : 0.35,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 900, color: C.tintOkInk }}>
          2. Machine Learning
        </div>
        <div
          style={{
            flex: 1,
            height: 100,
            borderRadius: 999,
            padding: "10px 22px",
            boxSizing: "border-box",
            background: step < 2 ? C.surface : step === 2 ? C.hlBg : C.tintVioletBg,
            border: `3.5px solid ${step < 2 ? C.border : step === 2 ? C.amber : C.violet}`,
            opacity: step >= 2 ? 1 : 0.35,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <span style={{ fontSize: 26, fontWeight: 900, color: C.tintVioletInk }}>
            3. Deep Learning
          </span>
          {showGenAi && (
            <Pill text="Generative AI / LLM" color={C.amber} size={22} solid />
          )}
        </div>
      </div>
    </div>
  </div>
);

export const SpamExamplesViz: React.FC<{ step: number }> = ({ step }) => {
  const rows = [
    { msg: '"win a free prize"', tag: "SPAM", color: C.amber },
    { msg: '"lunch at one"', tag: "NOT SPAM", color: C.green },
    { msg: '"free offer, click now"', tag: "SPAM", color: C.amber },
  ];
  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
      {rows.map((r, idx) => {
        const shown = step >= idx;
        const isCur = step === idx;
        return (
          <div
            key={r.msg}
            style={{
              minHeight: 150,
              padding: "20px 24px",
              borderRadius: 18,
              boxSizing: "border-box",
              background: !shown ? C.surface : isCur ? C.hlBg : C.white,
              border: `3px solid ${!shown ? C.border : isCur ? C.amber : r.color}`,
              opacity: !shown ? 0.25 : isCur ? 1 : 0.82,
              display: "grid",
              alignContent: "space-between",
              gap: 12,
            }}
          >
            <Pill text={`EXAMPLE ${idx + 1} · ${r.tag}`} color={isCur ? C.amber : r.color} size={20} solid={shown} />
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>
              {shown ? r.msg : "..."}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const SpamPredictViz: React.FC<{ step: number }> = ({ step }) => {
  const cols = [
    { k: "1. NEW MESSAGE", v: '"claim your prize now"', c: C.blue },
    { k: "2. MODEL NOTICES", v: 'Word: "prize"', c: C.violet },
    { k: "3. PREDICTION", v: "Probably SPAM", c: C.amber },
  ];
  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "1fr 60px 1fr 60px 1fr", alignItems: "center", gap: 12 }}>
      {cols.map((it, idx) => {
        const shown = step >= idx;
        const isCur = step === idx;
        return (
          <React.Fragment key={it.k}>
            <div
              style={{
                minHeight: 155,
                padding: "20px 24px",
                borderRadius: 18,
                boxSizing: "border-box",
                background: !shown ? C.surface : isCur ? C.hlBg : C.white,
                border: `3px solid ${!shown ? C.border : isCur ? C.amber : it.c}`,
                opacity: !shown ? 0.25 : isCur ? 1 : 0.82,
                display: "grid",
                alignContent: "space-between",
                gap: 10,
              }}
            >
              <Pill text={it.k} color={isCur ? C.amber : it.c} size={20} solid={shown} />
              <div style={{ fontSize: 28, fontWeight: 900, color: C.ink }}>
                {shown ? it.v : "..."}
              </div>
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

export const TrainPredViz: React.FC<{ step: number }> = ({ step }) => (
  <div style={{ width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
    <div
      style={{
        padding: "22px 28px",
        borderRadius: 18,
        background: step === 0 ? C.hlBg : C.white,
        border: `3px solid ${step === 0 ? C.amber : C.blue}`,
        display: "grid",
        gap: 12,
      }}
    >
      <Pill text="1. TRAINING" color={step === 0 ? C.amber : C.blue} size={22} solid />
      <div style={{ fontSize: 30, fontWeight: 900, color: C.ink }}>
        Past Examples ➔ Learned Model
      </div>
    </div>
    <div
      style={{
        padding: "22px 28px",
        borderRadius: 18,
        background: step >= 1 ? (step === 2 ? C.hlBg : C.tintOkBg) : C.surface,
        border: `3px solid ${step >= 2 ? C.amber : step >= 1 ? C.green : C.border}`,
        opacity: step >= 1 ? 1 : 0.3,
        display: "grid",
        gap: 12,
      }}
    >
      <Pill text="2. PREDICTION" color={step >= 2 ? C.amber : C.green} size={22} solid={step >= 1} />
      <div style={{ fontSize: 30, fontWeight: 900, color: C.ink }}>
        {step >= 1 ? "New Data ➔ Answer (can be wrong)" : "..."}
      </div>
    </div>
  </div>
);

export const NeuralLayersViz: React.FC<{ step: number }> = ({ step }) => {
  const layers = ["Layer 1 (Small Units)", "Layer 2 (Middle Layers)", "Layer 3 (Output)"];
  return (
    <div
      style={{
        width: 1728,
        padding: "22px 28px",
        borderRadius: 18,
        background: C.white,
        border: `3px solid ${C.amber}`,
        boxSizing: "border-box",
        display: "grid",
        gridTemplateColumns: "1fr 60px 1fr 60px 1fr",
        alignItems: "center",
        gap: 12,
      }}
    >
      {layers.map((name, idx) => {
        const shown = step >= idx;
        const isCur = step === idx;
        return (
          <React.Fragment key={name}>
            <div
              style={{
                padding: "16px 20px",
                borderRadius: 14,
                background: !shown ? C.surface : isCur ? C.hlBg : C.tintInfoBg,
                border: `2.5px solid ${!shown ? C.border : isCur ? C.amber : C.blue}`,
                opacity: !shown ? 0.3 : 1,
                display: "grid",
                gap: 10,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: C.ink }}>{name}</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
                {[0, 1, 2].map((u) => (
                  <span
                    key={u}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 999,
                      background: isCur ? C.amber : C.blue,
                      display: "inline-block",
                    }}
                  />
                ))}
              </div>
            </div>
            {idx < 2 && (
              <div style={{ textAlign: "center", fontSize: 40, fontWeight: 900, color: step >= 2 ? C.amber : C.border }}>
                ➔
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const ThreeQuestionsViz: React.FC<{ step: number }> = ({ step }) => {
  const qs = [
    { k: "QUESTION 1", t: "What is the INPUT?", c: C.blue },
    { k: "QUESTION 2", t: "What did it LEARN FROM?", c: C.green },
    { k: "QUESTION 3", t: "How can it be WRONG?", c: C.amber },
  ];
  return (
    <div style={{ width: 1728, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
      {qs.map((q, idx) => {
        const shown = step >= idx;
        const isCur = step === idx;
        return (
          <div
            key={q.k}
            style={{
              minHeight: 150,
              padding: "20px 24px",
              borderRadius: 18,
              boxSizing: "border-box",
              background: !shown ? C.surface : isCur ? C.hlBg : C.white,
              border: `3px solid ${!shown ? C.border : isCur ? C.amber : q.c}`,
              opacity: !shown ? 0.25 : isCur ? 1 : 0.82,
              display: "grid",
              alignContent: "space-between",
            }}
          >
            <Pill text={q.k} color={isCur ? C.amber : q.c} size={20} solid={shown} />
            <div style={{ fontSize: 30, fontWeight: 900, color: C.ink }}>
              {shown ? q.t : "..."}
            </div>
          </div>
        );
      })}
    </div>
  );
};
