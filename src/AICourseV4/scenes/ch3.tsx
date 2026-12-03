import React from "react";
import { C, FONT, MONO } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Pop,
  Reveal,
  Sfx,
  StageHeading,
  StepChainScene,
  TryItSceneView,
  V4Props,
  sceneMeta,
} from "../ui";

/** S13: Test 1: close and answer */
const S13: React.FC<V4Props> = (p) => (
  <StepChainScene
    {...p}
    banner="TEST 1 OF 5 · Close & Recall on Paper"
    nodes={[
      { icon: "📺🔒", color: C.blue, sub: "Video అయిపోగానే screen close చేయండి." },
      { icon: "📄✍️", color: C.amber, sub: "చూడకుండా మీకు గుర్తున్నది paper మీద రాయండి." },
      { icon: "✅🔍", color: C.green, sub: "మళ్లీ video చూసి missed points check చేయండి." },
    ]}
  />
);

/** S14: Test 2: the try-it cards */
const S14: React.FC<V4Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="TEST 2 OF 5 · Use Every Try-It Card Properly"
    cards={[
      { icon: "🃏", color: C.blue, sub: "ఈ course లో ప్రతి Try-It card ఒక mini test." },
      { icon: "⏸️", color: C.amber, sub: "Show Answer నొక్కక ముందే మీ జవాబు ఆలోచించండి." },
      { icon: "💡", color: C.green, sub: "తప్పు వచ్చినా అదే మీ మెదడుకు దారి చూపిస్తుంది." },
    ]}
  />
);

/** S15: Test 3: retype from memory */
const S15: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="TEST 3 OF 5" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 560, display: "flex", gap: 32, alignItems: "stretch" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18, justifyContent: "space-between" }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.blue, C.amber, C.green][k];
            const icon = ["💻", "📄", "⚖️"][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card
                  ring={cur ? C.amber : col}
                  bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined}
                  pad={24}
                  style={{ flex: 1, display: "flex", alignItems: "center", gap: 20 }}
                >
                  <div style={{ fontSize: 44 }}>{icon}</div>
                  <div>
                    <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                    <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                      {s.steps[k].show}
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {/* Visual Mockup: Blank Editor vs Original Code */}
        <Reveal at={L[1]} dir="right" style={{ flex: 1.05, display: "flex" }}>
          <Card ring={C.blue} bg="#0F172A" pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text="practice.py (BLANK FILE)" color={C.cyan} solid size={22} />
              <span style={{ fontFamily: MONO, fontSize: 22, color: "#94A3B8" }}>No copy-paste</span>
            </div>
            <div
              style={{
                background: "#0B1220",
                borderRadius: 18,
                padding: 26,
                border: "2px solid #334155",
                fontFamily: MONO,
                fontSize: 27,
                lineHeight: 1.65,
                color: "#E2E8F0",
              }}
            >
              <div style={{ color: "#94A3B8" }}># Retype from memory:</div>
              <div>name = input("Name: ")</div>
              <div>print("Hello", name)</div>
              <div style={{ color: "#34D399", marginTop: 10 }}>✓ Compare line-by-line after running!</div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: "#CBD5E1" }}>
              Copy-paste చేస్తే చేతికి అలవాటు రాదు; blank నుండి type చేస్తేనే గుర్తుంటుంది.
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S16: Test 4: trace by hand — Trace table mockup */
const S16: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const rows = [
    { step: "Line 1", code: "x = 5", val: "5" },
    { step: "Line 2", code: "x = x + 3", val: "8" },
    { step: "Line 3", code: "print(x)", val: "Output: 8" },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="TEST 4 OF 5" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 560, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.blue, C.violet, C.green][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} style={{ flex: 1 }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                  <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {/* Trace Table */}
        <Reveal at={L[1]} dir="right" style={{ flex: 1.15, display: "flex" }}>
          <Card ring={C.violet} pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text="HAND TRACE TABLE" color={C.violet} solid size={24} icon="✏️" />
              <span style={{ fontFamily: FONT, fontSize: 23, fontWeight: 800, color: C.sub }}>One row per step</span>
            </div>

            <div style={{ border: `2px solid ${C.border}`, borderRadius: 18, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "140px 1fr 1fr", background: C.tintVioletBg, padding: "14px 20px", fontFamily: FONT, fontSize: 23, fontWeight: 900, color: C.tintVioletInk }}>
                <div>Step</div>
                <div>Instruction</div>
                <div>Value / State</div>
              </div>
              {rows.map((r, i) => (
                <div
                  key={r.step}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "140px 1fr 1fr",
                    padding: "16px 20px",
                    borderTop: `1.5px solid ${C.border}`,
                    background: i % 2 === 0 ? "#FFFFFF" : C.surface,
                    fontFamily: MONO,
                    fontSize: 24,
                    fontWeight: 700,
                    color: C.ink,
                  }}
                >
                  <div style={{ color: C.blue }}>{r.step}</div>
                  <div>{r.code}</div>
                  <div style={{ color: C.green }}>{r.val}</div>
                </div>
              ))}
            </div>

            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.sub }}>
              తర్వాత video లోని table తో మీ table ని match చేసి చూడండి!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S17: Test 5: teach it back */
const S17: React.FC<V4Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="TEST 5 OF 5 · Teach-Back Check"
    cards={[
      { icon: "🗣️", color: C.blue, sub: "Friend కి లేదా మీకు మీరే పైకి చెప్పి explain చేయండి." },
      { icon: "💬", color: C.violet, sub: "బట్టీ పట్టకుండా మీ సొంత మాటల్లో సరళంగా చెప్పండి." },
      { icon: "🎯", color: C.amber, sub: "ఎక్కడ తడబడతారో ఆ topic నే మళ్లీ review చేయండి." },
    ]}
  />
);

/** S20: Recap: 5 ways to test yourself */
const S20: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const ways = [
    { n: "1", icon: "📺🔒", title: "Close & answer", te: "చూడకుండా రాయడం", color: C.blue },
    { n: "2", icon: "🃏", title: "Try-it cards", te: "ముందే జవాబు చెప్పడం", color: C.cyan },
    { n: "3", icon: "💻", title: "Retype blank", te: "Blank లో type చేయడం", color: C.violet },
    { n: "4", icon: "📊", title: "Trace by hand", te: "Table వేసి trace చేయడం", color: C.amber },
    { n: "5", icon: "🗣️", title: "Teach it back", te: "సొంత మాటల్లో చెప్పడం", color: C.green },
  ];

  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 168, width: 1728, height: 550, display: "flex", flexDirection: "column", gap: 26 }}>
        <Reveal at={L[0]} dir="up">
          <Pill text={s.steps[0].show} color={C.blue} solid size={28} icon="🧪" />
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 22, flex: 1 }}>
          {ways.map((w, i) => (
            <Pop key={w.n} at={L[0] + i * 8} style={{ display: "flex" }}>
              <Card ring={w.color} pad={24} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center", alignItems: "center" }}>
                <Pill text={`WAY ${w.n}`} color={w.color} solid size={20} />
                <div style={{ fontSize: 62 }}>{w.icon}</div>
                <div>
                  <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 900, color: C.ink, lineHeight: 1.25 }}>
                    {w.title}
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: 21, fontWeight: 700, color: w.color, marginTop: 10 }}>
                    {w.te}
                  </div>
                </div>
              </Card>
            </Pop>
          ))}
        </div>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH3_SCENES: Record<number, React.FC<V4Props>> = {
  13: S13,
  14: S14,
  15: S15,
  16: S16,
  17: S17,
  18: TryItSceneView,
  19: TryItSceneView,
  20: S20,
};
