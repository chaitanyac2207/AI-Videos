import React from "react";
import { C, FONT, MONO } from "../theme";
import {
  Card,
  CheckBanner,
  Pill,
  Reveal,
  Sfx,
  StageHeading,
  TryItSceneView,
  V7Props,
  sceneMeta,
} from "../ui";

/** S11: pwd: where am I? */
const S11: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="COMMAND 1 OF 5" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.violet, C.blue, C.green][k];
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

        <Reveal at={L[0]} dir="right" style={{ flex: 1.1, display: "flex" }}>
          <Card ring={C.violet} bg="#0F172A" pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="pwd = Print Working Directory" color={C.violet} solid size={22} />
            <div style={{ background: "#0B1220", border: "2px solid #334155", borderRadius: 18, padding: 28, fontFamily: MONO, fontSize: 29, color: "#F8FAFC", lineHeight: 1.75 }}>
              <div><span style={{ color: "#34D399" }}>$ </span>pwd</div>
              <div style={{ color: "#38BDF8" }}>/home/you</div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: "#CBD5E1" }}>
              "నేను ఇప్పుడు ఏ folder లో ఉన్నాను?" అని అడగటానికి <span style={{ fontFamily: MONO, color: "#38BDF8" }}>pwd</span>!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S12: ls: what is here? */
const S12: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="COMMAND 2 OF 5" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.violet, C.blue, C.green][k];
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

        <Reveal at={L[0]} dir="right" style={{ flex: 1.1, display: "flex" }}>
          <Card ring={C.violet} bg="#0F172A" pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="ls = List" color={C.violet} solid size={22} />
            <div style={{ background: "#0B1220", border: "2px solid #334155", borderRadius: 18, padding: 28, fontFamily: MONO, fontSize: 28, color: "#F8FAFC", lineHeight: 1.75 }}>
              <div><span style={{ color: "#34D399" }}>$ </span>ls</div>
              <div style={{ color: "#38BDF8" }}>AI-Engineer-Course</div>
              <div style={{ color: "#E2E8F0" }}>notes.txt</div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: "#CBD5E1" }}>
              "ఈ folder లోపల ఏమేమి ఉన్నాయి?" అని చూడటానికి <span style={{ fontFamily: MONO, color: "#38BDF8" }}>ls</span>!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S13: Reading the output */
const S13: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const cols = [
    { icon: "🗺️", col: C.violet, cmd: "pwd", ex: "/home/you/AI-Engineer-Course", te: "ఒక్క పూర్తి address (path) వస్తుంది" },
    { icon: "📋", col: C.blue, cmd: "ls", ex: "video-07-terminal   notes.txt", te: "లోపల ఉన్న పేర్లు వరుసగా వస్తాయి" },
    { icon: "📭", col: C.amber, cmd: "empty ls", ex: "(nothing printed on bash)", te: "ఖాళీ folder లో ఏమీ కనిపించదు" },
  ];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 165, width: 1728, height: 550, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28 }}>
        {cols.map((c, k) => {
          const cur = active === k;
          return (
            <Reveal key={c.cmd} at={L[k]} dir="up" style={{ display: "flex" }}>
              <Card ring={cur ? C.amber : c.col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : c.col} solid={cur} size={21} />
                  <span style={{ fontSize: 44 }}>{c.icon}</span>
                </div>
                <div style={{ fontFamily: FONT, fontSize: 33, fontWeight: 900, color: C.ink }}>
                  {s.steps[k].show}
                </div>
                <div style={{ background: "#0F172A", borderRadius: 14, padding: "14px 18px", fontFamily: MONO, fontSize: 21, color: "#38BDF8" }}>
                  {c.ex}
                </div>
                <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: c.col }}>
                  {c.te}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S16: Recap: pwd and ls */
const S16: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.violet} bg={C.tintVioletBg} pad={52}>
            <Pill text="KEY TAKEAWAY · LOOK AROUND" color={C.violet} solid size={26} icon="🔍" />
            <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 22, marginTop: 30 }}>
              <Pill text="pwd ➔ Current Folder Path" color={C.violet} solid size={24} />
              <Pill text="ls ➔ List Files & Folders" color={C.blue} solid size={24} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH3_SCENES: Record<number, React.FC<V7Props>> = {
  11: S11,
  12: S12,
  13: S13,
  14: TryItSceneView,
  15: TryItSceneView,
  16: S16,
};
