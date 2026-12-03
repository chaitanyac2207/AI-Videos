import React from "react";
import { C, FONT } from "../theme";
import {
  Card,
  CheckBanner,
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

/** S21: Why spacing works — Forgetting Curve vs Spaced Boost Curve */
const S21: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 158, width: 1728, height: 565, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.rose, C.violet, C.green][k];
            const icon = ["📉", "⚡", "📅"][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} style={{ flex: 1, display: "flex", alignItems: "center", gap: 18 }}>
                  <span style={{ fontSize: 44 }}>{icon}</span>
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

        {/* Visual Retention Curve Card */}
        <Reveal at={L[1]} dir="right" style={{ flex: 1.15, display: "flex" }}>
          <Card ring={C.violet} pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text="MEMORY STRENGTH OVER DAYS" color={C.violet} solid size={23} icon="📈" />
              <Pill text="Spaced Reviews Boost Recall" color={C.green} size={20} />
            </div>

            <svg viewBox="0 0 780 310" width="100%" height="310">
              <line x1="60" y1="265" x2="740" y2="265" stroke="#94A3B8" strokeWidth="3" />
              <line x1="60" y1="30" x2="60" y2="265" stroke="#94A3B8" strokeWidth="3" />
              {/* No review decay */}
              <path d="M 65 48 Q 180 205 680 250" fill="none" stroke={C.rose} strokeWidth="5" strokeDasharray="10 8" />
              <text x="480" y="230" fill={C.rose} fontSize="22" fontWeight="800" fontFamily={FONT}>
                No review ➔ Fades fast
              </text>
              {/* Spaced review curve */}
              <path
                d="M 65 48 Q 140 135 200 165 L 200 55 Q 320 120 420 140 L 420 50 Q 560 90 715 98"
                fill="none"
                stroke={C.green}
                strokeWidth="6"
              />
              <circle cx="200" cy="55" r="9" fill={C.violet} />
              <circle cx="420" cy="50" r="9" fill={C.violet} />
              <text x="175" y="294" fill={C.ink} fontSize="22" fontWeight="800" fontFamily={FONT}>Day 1</text>
              <text x="395" y="294" fill={C.ink} fontSize="22" fontWeight="800" fontFamily={FONT}>Day 7</text>
              <text x="645" y="294" fill={C.ink} fontSize="22" fontWeight="800" fontFamily={FONT}>Day 30</text>
              <text x="495" y="72" fill={C.tintOkInk} fontSize="22" fontWeight="900" fontFamily={FONT}>
                Strong Memory!
              </text>
            </svg>

            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.sub }}>
              మర్చిపోయే ముందే చిన్న review చేస్తే ఆ memory రేఖ మళ్లీ పైకి లేస్తుంది!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S22: The review dates — Day 1 -> Day 7 -> Day 30 */
const S22: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const dates = [
    { day: "DAY 1", te: "1 రోజు తర్వాత", tip: "నిన్న నేర్చుకున్నది ఒక్కసారి గుర్తు తెచ్చుకోండి", color: C.blue, icon: "🌅" },
    { day: "DAY 7", te: "1 వారం తర్వాత", tip: "వారంలో మర్చిపోయే వాటిని పట్టుకోండి", color: C.violet, icon: "🗓️" },
    { day: "DAY 30", te: "1 నెల తర్వాత", tip: "దీర్ఘకాలం గుర్తుండేలా పక్కాగా స్థిరపరచండి", color: C.green, icon: "🏆" },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="Suggested Schedule (Not Fixed Rule)" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 555, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, flex: 1 }}>
          {dates.map((d, k) => {
            const cur = active === k;
            return (
              <React.Fragment key={d.day}>
                <Reveal at={L[k]} dir="scale" style={{ flex: 1, height: "100%", display: "flex" }}>
                  <Card
                    ring={cur ? C.amber : d.color}
                    bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined}
                    pad={34}
                    style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center", alignItems: "center" }}
                  >
                    <Pill text={d.day} color={cur ? C.amber : d.color} solid size={28} />
                    <div style={{ fontSize: 66 }}>{d.icon}</div>
                    <div>
                      <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.ink }}>
                        {s.steps[k].show}
                      </div>
                      <div style={{ fontFamily: FONT, fontSize: 25, fontWeight: 800, color: d.color, marginTop: 10 }}>
                        {d.te}
                      </div>
                    </div>
                    <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.sub, background: `${d.color}12`, padding: "12px 18px", borderRadius: 14, width: "100%" }}>
                      {d.tip}
                    </div>
                  </Card>
                </Reveal>
                {k < 2 && (
                  <Pop at={L[k + 1]} style={{ fontSize: 44, fontWeight: 900, color: C.violet }}>
                    ➔
                  </Pop>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <Pop at={L[2]} style={{ marginTop: 16, alignSelf: "center" }}>
          <Pill text="My suggested rhythm: Day 1 ➔ Day 7 ➔ Day 30 (only ~10 minutes each)" color={C.violet} size={23} />
        </Pop>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S23: A 10-minute review */
const S23: React.FC<V4Props> = (p) => (
  <StepChainScene
    {...p}
    banner="10-MINUTE REVIEW · Fast Active Recall"
    nodes={[
      { icon: "❓📄", color: C.blue, sub: "ముందుగా notes కాదు, మీ questions మాత్రమే చదవండి." },
      { icon: "🧠✍️", color: C.violet, sub: "చూడకుండా మీ memory నుండి answer చెప్పండి." },
      { icon: "🔖✅", color: C.amber, sub: "మర్చిపోయిన వాటిని mark చేసి మళ్లీ చూడండి." },
    ]}
  />
);

/** S24: A review calendar */
const S24: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const rows = [
    { item: "Video 4 · How to learn well", d1: "✓ Done", d7: "✓ Done", d30: "⏳ Upcoming", col: C.green },
    { item: "Video 5 · Install Python", d1: "⏳ Tomorrow", d7: "📅 Next Wed", d30: "📅 Next Month", col: C.blue },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 158, width: 1728, height: 565, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.9, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.blue, C.violet, C.green][k];
            const icon = ["📓", "📱", "☑️"][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} style={{ flex: 1, display: "flex", alignItems: "center", gap: 18 }}>
                  <span style={{ fontSize: 42 }}>{icon}</span>
                  <div>
                    <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                    <div style={{ fontFamily: FONT, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                      {s.steps[k].show}
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[1]} dir="right" style={{ flex: 1.2, display: "flex" }}>
          <Card ring={C.violet} pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text="NOTEBOOK REVIEW TRACKER" color={C.violet} solid size={24} icon="📅" />
              <Pill text="Phone Reminder 🔔" color={C.blue} size={21} />
            </div>

            <div style={{ border: `2px solid ${C.border}`, borderRadius: 18, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", background: C.tintVioletBg, padding: "14px 20px", fontFamily: FONT, fontSize: 22, fontWeight: 900, color: C.tintVioletInk }}>
                <div>Video Topic</div>
                <div>Day 1</div>
                <div>Day 7</div>
                <div>Day 30</div>
              </div>
              {rows.map((r) => (
                <div key={r.item} style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", padding: "20px", borderTop: `1.5px solid ${C.border}`, fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.ink, alignItems: "center" }}>
                  <div>{r.item}</div>
                  <div style={{ color: r.col }}>{r.d1}</div>
                  <div style={{ color: C.violet }}>{r.d7}</div>
                  <div style={{ color: C.sub }}>{r.d30}</div>
                </div>
              ))}
            </div>

            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.sub }}>
              Phone లో అలారం + Notebook లో Tick మార్క్ — మర్చిపోయే ఛాన్సే ఉండదు!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S27: Recap: spacing */
const S27: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 195, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.violet} bg={C.tintVioletBg} pad={52}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <Pill text="KEY TAKEAWAY · IDEA 3" color={C.violet} solid size={26} icon="🗓️" />
              <span style={{ fontSize: 54 }}>📅✨</span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 900, color: C.ink }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 22, marginTop: 32 }}>
              <Pill text="Day 1 · 10 min recall" color={C.blue} solid size={25} />
              <Pill text="Day 7 · 10 min recall" color={C.violet} solid size={25} />
              <Pill text="Day 30 · 10 min recall" color={C.green} solid size={25} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH4_SCENES: Record<number, React.FC<V4Props>> = {
  21: S21,
  22: S22,
  23: S23,
  24: S24,
  25: TryItSceneView,
  26: TryItSceneView,
  27: S27,
};
