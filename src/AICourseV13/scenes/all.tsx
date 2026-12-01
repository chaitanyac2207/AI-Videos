import React from "react";
import { SCENES } from "../script";
import { C, MONO } from "../theme";
import { lineStarts } from "../timing";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { Stage, T } from "../kit";

type P = { dur: number };
const Ls = (i: number, dur: number) => lineStarts(SCENES[i].lines, dur);
const H = (no: string, t: string, te: string, c = C.blue) => <StageHeading title={t} te={te} accent={c} no={no} />;

/* =========================================================================
   SCENE 1: Introduction and Recap (01)
   ========================================================================= */
export const C01: React.FC<P> = ({ dur }) => {
  const L = Ls(0, dur);
  return (
    <>
      {H("VIDEO 13", "Linear Algebra for AI: Vectors & Matrices", "లీనియర్ ఆల్జీబ్రా పరిచయం", C.blue)}

      <Reveal at={L[0]} out={L[1] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="AI Foundations Series · Video 13 📐" size={34} solid color={C.blue} />
      </Reveal>

      {/* Recap of Video 12 */}
      <Reveal at={L[1]} out={L[3] - 4} dir="left" style={{ left: 110, top: 270 }}>
        <Pill text="Previous Video Recap: Iterators, Generators & Lambda ⚡" size={32} color={C.cyan} />
      </Reveal>
      <div style={{ position: "absolute", left: 110, top: 350, display: "flex", gap: 20 }}>
        {[
          { name: "Iterators", desc: "iter() and next() traversal", c: C.blue, at: L[2] },
          { name: "Generators", desc: "yield keyword & lazy memory", c: C.green, at: L[2] + 8 },
          { name: "Lambda Functions", desc: "map(), filter(), and sorted()", c: C.rose, at: L[2] + 16 },
          { name: "Marks Processor", desc: "Built functional data pipeline", c: C.amber, at: L[2] + 24 },
        ].map((it) => (
          <Reveal key={it.name} at={it.at} out={L[3] - 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={405} h={180} pad={20} ring={it.c}>
              <div style={{ fontSize: 28, fontWeight: 900, color: it.c }}>{it.name}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, marginTop: 10 }}>{it.desc}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Stepping into AI Mathematics */}
      <Reveal at={L[3]} dir="scale" style={{ left: 110, top: 220 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          <Card w={545} h={420} ring={C.blue} pad={28}>
            <div style={{ fontSize: 56 }}>📐</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.blue, margin: "14px 0" }}>1. VECTORS</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Ordered numerical arrays representing single data points, feature attributes, and directional magnitudes.
            </div>
          </Card>
          <Card w={545} h={420} ring={C.cyan} pad={28}>
            <div style={{ fontSize: 56 }}>📊</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.cyan, margin: "14px 0" }}>2. MATRICES</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              2D rectangular grids of rows & columns representing entire datasets, transformations, and neural weights.
            </div>
          </Card>
          <Card w={545} h={420} ring={C.green} pad={28}>
            <div style={{ fontSize: 56 }}>🤖</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.green, margin: "14px 0" }}>3. NUMPY & AI</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              High-speed C-powered matrix arithmetic in Python: Vector additions, dot products, and matrix multiplications!
            </div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[5]} dir="scale" style={{ left: 380, top: 690 }}>
        <Pill text="Math for AI made crystal clear: No fear, pure step-by-step logic! 💡" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="chime" at={L[3]} vol={0.4} />
      <Sfx name="pop" at={L[5]} />
    </>
  );
};

/* =========================================================================
   SCENE 2: What is Linear Algebra? (02)
   ========================================================================= */
export const C02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  return (
    <>
      {H("02", "What is Linear Algebra?", "Linear Algebra అంటే ఏమిటి?", C.cyan)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="Linear Algebra = Mathematics of Vectors, Matrices, and Multi-Dimensional Data 🌐" size={32} solid color={C.cyan} />
      </Reveal>

      {/* House Price Prediction Example (L[2] onwards) */}
      <Reveal at={L[2]} dir="scale" style={{ left: 110, top: 260 }}>
        <div style={{ display: "flex", gap: 40, width: 1700, alignItems: "center" }}>
          {/* House features */}
          <Card w={680} h={380} pad={28} ring={C.blue}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 44 }}>🏡</div>
              <div>
                <div style={{ fontSize: 30, fontWeight: 900, color: C.blue }}>Real World House Features</div>
                <div style={{ fontSize: 18, color: C.sub }}>Input data for AI model</div>
              </div>
            </div>
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 12, fontSize: 22, color: C.ink }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 16px", borderRadius: 10, background: "#F1F5F9" }}>
                <span>House Size:</span> <strong style={{ color: C.blue, fontFamily: MONO }}>1200 sqft</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 16px", borderRadius: 10, background: "#F1F5F9" }}>
                <span>Bedrooms:</span> <strong style={{ color: C.blue, fontFamily: MONO }}>3</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 16px", borderRadius: 10, background: "#F1F5F9" }}>
                <span>Bathrooms:</span> <strong style={{ color: C.blue, fontFamily: MONO }}>2</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 16px", borderRadius: 10, background: "#F1F5F9" }}>
                <span>House Age:</span> <strong style={{ color: C.blue, fontFamily: MONO }}>5 years</strong>
              </div>
            </div>
          </Card>

          <div style={{ fontSize: 60, fontWeight: 900, color: C.blue }}>➔</div>

          {/* Transformed Vector */}
          <Card w={780} h={380} pad={28} ring={C.green}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 44 }}>🔢</div>
              <div>
                <div style={{ fontSize: 30, fontWeight: 900, color: C.green }}>Feature Vector (X)</div>
                <div style={{ fontSize: 18, color: C.sub }}>How AI sees the house</div>
              </div>
            </div>
            <div style={{ marginTop: 30, textAlign: "center" }}>
              <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: C.ink, background: "#DCFCE7", padding: "20px 30px", borderRadius: 18, border: `3px solid ${C.green}` }}>
                X = [ 1200, 3, 2, 5 ]
              </div>
              <div style={{ fontSize: 22, color: C.sub, marginTop: 24, lineHeight: 1.5 }}>
                AI algorithms cannot process raw words — they perform high-speed linear algebra operations on vectors!
              </div>
            </div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[6]} dir="up" style={{ left: 340, top: 690 }}>
        <Pill text="Linear Algebra translates real-world items into numbers AI can understand! 🌉" size={30} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[2]} vol={0.4} />
      <Sfx name="pop" at={L[6]} />
    </>
  );
};

/* =========================================================================
   SCENE 3: What is a Scalar? (03)
   ========================================================================= */
export const C03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  return (
    <>
      {H("03", "What is a Scalar?", "Scalar vs Vector vs Matrix", C.blue)}

      <Reveal at={L[0]} out={L[4] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="A Scalar is a single numerical value (0-dimensional quantity)! 🎯" size={32} solid color={C.blue} />
      </Reveal>

      {/* Scalar Examples (L[1] to L[4]) */}
      <Reveal at={L[1]} out={L[4] - 4} dir="scale" style={{ left: 110, top: 260 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          <Card w={545} h={180} pad={20} ring={C.blue}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.sub }}>Age (Scalar)</div>
            <div style={{ fontSize: 44, fontWeight: 900, color: C.blue, fontFamily: MONO, marginTop: 12 }}>20</div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>Single integer quantity</div>
          </Card>
          <Card w={545} h={180} pad={20} ring={C.cyan}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.sub }}>Temperature (Scalar)</div>
            <div style={{ fontSize: 44, fontWeight: 900, color: C.cyan, fontFamily: MONO, marginTop: 12 }}>30°C</div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>Single measurement value</div>
          </Card>
          <Card w={545} h={180} pad={20} ring={C.green}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.sub }}>Price (Scalar)</div>
            <div style={{ fontSize: 44, fontWeight: 900, color: C.green, fontFamily: MONO, marginTop: 12 }}>$500</div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>Single magnitude figure</div>
          </Card>
        </div>
      </Reveal>

      {/* The 3 Core Pillars: Scalar vs Vector vs Matrix (L[4] onwards) */}
      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 180 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          {/* Scalar */}
          <Card w={545} h={460} pad={28} ring={C.blue} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 48 }}>0️⃣</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.blue, marginTop: 10 }}>SCALAR</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 6 }}>Single Number (0D)</div>
            <div style={{ marginTop: 30, padding: "24px", borderRadius: 18, background: "#EFF6FF", fontFamily: MONO, fontSize: 48, fontWeight: 900, color: C.blue }}>
              5
            </div>
            <div style={{ fontSize: 20, color: C.ink, marginTop: 24, lineHeight: 1.5 }}>
              Has only magnitude.<br />No direction, no rows, no columns.
            </div>
          </Card>

          {/* Vector */}
          <Card w={545} h={460} pad={28} ring={C.cyan} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 48 }}>1️⃣</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.cyan, marginTop: 10 }}>VECTOR</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 6 }}>1D Ordered Array</div>
            <div style={{ marginTop: 30, padding: "24px", borderRadius: 18, background: "#ECFEFF", fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.cyan }}>
              [ 2, 4, 6 ]
            </div>
            <div style={{ fontSize: 20, color: C.ink, marginTop: 24, lineHeight: 1.5 }}>
              Sequence of numbers arranged in a specific 1D order.
            </div>
          </Card>

          {/* Matrix */}
          <Card w={545} h={460} pad={28} ring={C.green} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 48 }}>2️⃣</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.green, marginTop: 10 }}>MATRIX</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 6 }}>2D Rectangular Grid</div>
            <div style={{ marginTop: 30, padding: "16px", borderRadius: 18, background: "#F0FDF4", fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.green }}>
              ⎡ 1 &nbsp; 2 ⎤<br />
              ⎣ 3 &nbsp; 4 ⎦
            </div>
            <div style={{ fontSize: 20, color: C.ink, marginTop: 24, lineHeight: 1.5 }}>
              Numbers arranged in Rows and Columns (2-dimensional table).
            </div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[8]} dir="up" style={{ left: 380, top: 720 }}>
        <Pill text="Master these 3 foundational building blocks of Artificial Intelligence! 🧱" size={28} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[4]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 4: What is a Vector? (04)
   ========================================================================= */
export const C04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  return (
    <>
      {H("04", "What is a Vector?", "Vector అంటే ఏమిటి?", C.violet)}

      {/* Row vs Column Vector (L[0] to L[7]) */}
      <Reveal at={L[0]} out={L[7] - 4} dir="scale" style={{ left: 110, top: 180 }}>
        <div style={{ display: "flex", gap: 40, width: 1700 }}>
          {/* Row Vector */}
          <Card w={820} h={360} pad={28} ring={C.violet}>
            <div style={{ fontSize: 30, fontWeight: 900, color: C.violet }}>A. Row Vector (Horizontal)</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 8 }}>Numbers arranged horizontally in a single row.</div>
            <div style={{ marginTop: 24, padding: "20px", borderRadius: 16, background: "#F5F3FF", fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.violet, textAlign: "center" }}>
              [ 10, 20, 30 ]
            </div>
            <div style={{ fontSize: 20, color: C.ink, marginTop: 20, lineHeight: 1.5 }}>
              Shape: 1 × 3 (1 row, 3 columns). Standard format for feature arrays.
            </div>
          </Card>

          {/* Column Vector */}
          <Card w={820} h={360} pad={28} ring={C.blue}>
            <div style={{ fontSize: 30, fontWeight: 900, color: C.blue }}>B. Column Vector (Vertical)</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 8 }}>Numbers arranged vertically in a single column.</div>
            <div style={{ marginTop: 14, padding: "14px", borderRadius: 16, background: "#EFF6FF", fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.blue, textAlign: "center" }}>
              ⎡ 10 ⎤<br />
              ⎢ 20 ⎥<br />
              ⎣ 30 ⎦
            </div>
            <div style={{ fontSize: 20, color: C.ink, marginTop: 10, lineHeight: 1.5 }}>
              Shape: 3 × 1 (3 rows, 1 column). Preferred in linear algebra equations.
            </div>
          </Card>
        </div>
      </Reveal>

      {/* Vector Dimensions & Student Marks (L[7] onwards) */}
      <Reveal at={L[7]} dir="scale" style={{ left: 110, top: 180 }}>
        <div style={{ width: 1700 }}>
          <Pill text="Vector Dimensions = Number of elements in the vector! 📏" size={32} solid color={C.violet} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginTop: 24 }}>
            <Card w={545} h={260} pad={24} ring={C.blue}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.blue }}>1-Dimensional (1D)</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, margin: "16px 0", background: "#F1F5F9", padding: "12px", borderRadius: 12 }}>
                [ 5 ]
              </div>
              <div style={{ fontSize: 18, color: C.sub }}>Contains 1 scalar element.</div>
            </Card>

            <Card w={545} h={260} pad={24} ring={C.cyan}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.cyan }}>2-Dimensional (2D)</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, margin: "16px 0", background: "#F1F5F9", padding: "12px", borderRadius: 12 }}>
                [ 5, 10 ]
              </div>
              <div style={{ fontSize: 18, color: C.sub }}>Points in 2D Cartesian plane (X, Y).</div>
            </Card>

            <Card w={545} h={260} pad={24} ring={C.green}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.green }}>3-Dimensional (3D)</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, margin: "16px 0", background: "#F1F5F9", padding: "12px", borderRadius: 12 }}>
                [ 90, 85, 80 ]
              </div>
              <div style={{ fontSize: 18, color: C.sub }}>Student marks: [Maths, Science, English].</div>
            </Card>
          </div>
        </div>
      </Reveal>

      <Reveal at={L[10]} dir="up" style={{ left: 330, top: 680 }}>
        <Pill text="In AI & LLMs: An embedding vector may have 1536 or 4096 dimensions! 🚀" size={28} solid color={C.violet} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 5: Basic Vector Operations (05)
   ========================================================================= */
export const C05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  return (
    <>
      {H("05", "Basic Vector Operations", "వెక్టర్ ఆపరేషన్లు & Dot Product", C.green)}

      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 180 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24, width: 1700 }}>
          {/* 1. Addition */}
          <Card w={820} h={250} pad={20} ring={C.blue}>
            <div style={{ fontSize: 24, fontWeight: 900, color: C.blue }}>1. Vector Addition: A + B</div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>Add corresponding elements together:</div>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 12, background: "#EFF6FF", padding: "14px 20px", borderRadius: 12 }}>
              [ 2, 3 ] + [ 4, 5 ] = [ 2+4, 3+5 ] = <span style={{ color: C.blue }}>[ 6, 8 ]</span>
            </div>
            <div style={{ fontSize: 16, color: C.sub, marginTop: 8 }}>Vectors must have the same dimension!</div>
          </Card>

          {/* 2. Subtraction */}
          <Card w={820} h={250} pad={20} ring={C.cyan}>
            <div style={{ fontSize: 24, fontWeight: 900, color: C.cyan }}>2. Vector Subtraction: A - B</div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>Subtract corresponding elements:</div>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 12, background: "#ECFEFF", padding: "14px 20px", borderRadius: 12 }}>
              [ 8, 6 ] - [ 3, 2 ] = [ 8-3, 6-2 ] = <span style={{ color: C.cyan }}>[ 5, 4 ]</span>
            </div>
            <div style={{ fontSize: 16, color: C.sub, marginTop: 8 }}>Subtracts element-by-element.</div>
          </Card>

          {/* 3. Scalar Multiplication */}
          <Card w={820} h={250} pad={20} ring={C.amber}>
            <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>3. Scalar Multiplication: 3 · A</div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>Multiply every element by the scalar:</div>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 12, background: "#FFFBEB", padding: "14px 20px", borderRadius: 12 }}>
              3 × [ 2, 4, 6 ] = [ 3×2, 3×4, 3×6 ] = <span style={{ color: C.amber }}>[ 6, 12, 18 ]</span>
            </div>
            <div style={{ fontSize: 16, color: C.sub, marginTop: 8 }}>Scales the vector magnitude.</div>
          </Card>

          {/* 4. Dot Product */}
          <Card w={820} h={250} pad={20} ring={C.green}>
            <div style={{ fontSize: 24, fontWeight: 900, color: C.green }}>4. Dot Product: A · B 🌟 (AI Hero)</div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>Multiply pairs and sum the products:</div>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 12, background: "#F0FDF4", padding: "14px 20px", borderRadius: 12 }}>
              [ 2, 3 ] · [ 4, 5 ] = (2×4) + (3×5) = 8 + 15 = <span style={{ color: C.green }}>23 (Scalar!)</span>
            </div>
            <div style={{ fontSize: 16, color: C.green, fontWeight: 800, marginTop: 8 }}>Result is a single SCALAR, not a vector!</div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[8]} dir="up" style={{ left: 340, top: 760 }}>
        <Pill text="Dot product is the engine behind Artificial Neural Networks! 🧠" size={28} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="ting" at={L[2]} />
      <Sfx name="ting" at={L[5]} />
      <Sfx name="ting" at={L[8]} />
    </>
  );
};

/* =========================================================================
   SCENE 6: What is a Matrix? (06)
   ========================================================================= */
export const C06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  return (
    <>
      {H("06", "What is a Matrix?", "Matrix అంటే ఏమిటి?", C.cyan)}

      <Reveal at={L[0]} out={L[7] - 4} dir="scale" style={{ left: 110, top: 180 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          {/* 2x2 Matrix */}
          <Card w={820} h={360} pad={28} ring={C.cyan}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.cyan }}>2 × 2 Matrix (2 rows, 2 columns)</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 30, marginTop: 24 }}>
              <div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 900, color: C.ink, background: "#F0FDFA", padding: "20px 36px", borderRadius: 18, border: `3px solid ${C.cyan}` }}>
                ⎡ 1 &nbsp; 2 ⎤<br />
                ⎣ 3 &nbsp; 4 ⎦
              </div>
              <div style={{ fontSize: 20, color: C.sub, lineHeight: 1.6 }}>
                • Row 1: [1, 2]<br />
                • Row 2: [3, 4]<br />
                • Col 1: [1, 3]<br />
                • Col 2: [2, 4]
              </div>
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 16, textAlign: "center" }}>Dimensions: Rows × Columns = 2 × 2</div>
          </Card>

          {/* 2x3 Matrix */}
          <Card w={820} h={360} pad={28} ring={C.blue}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.blue }}>2 × 3 Matrix (2 rows, 3 columns)</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 30, marginTop: 24 }}>
              <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.ink, background: "#EFF6FF", padding: "24px 30px", borderRadius: 18, border: `3px solid ${C.blue}` }}>
                ⎡ 10 &nbsp; 20 &nbsp; 30 ⎤<br />
                ⎣ 40 &nbsp; 50 &nbsp; 60 ⎦
              </div>
              <div style={{ fontSize: 20, color: C.sub, lineHeight: 1.6 }}>
                • 2 horizontal rows<br />
                • 3 vertical columns<br />
                • Total elements = 6
              </div>
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 16, textAlign: "center" }}>Dimensions: Rows × Columns = 2 × 3</div>
          </Card>
        </div>
      </Reveal>

      {/* Real-World Student Marks Matrix (L[7] onwards) */}
      <Reveal at={L[7]} dir="scale" style={{ left: 110, top: 180 }}>
        <Card w={1700} h={480} pad={32} ring={C.green}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.green }}>Dataset Representation: 3 Students × 3 Subjects Matrix</div>
            <Pill text="Rows = Samples (Students) · Columns = Features (Subjects)" size={24} solid color={C.green} />
          </div>

          <div style={{ display: "flex", gap: 60, alignItems: "center", justifyContent: "center", marginTop: 40 }}>
            <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.ink, background: "#DCFCE7", padding: "24px 40px", borderRadius: 20, border: `3px solid ${C.green}` }}>
              ⎡ 90 &nbsp; 85 &nbsp; 80 ⎤ &nbsp;➔ Student 1<br />
              ⎢ 75 &nbsp; 88 &nbsp; 92 ⎥ &nbsp;➔ Student 2<br />
              ⎣ 95 &nbsp; 90 &nbsp; 85 ⎦ &nbsp;➔ Student 3
            </div>

            <div style={{ fontSize: 24, color: C.ink, lineHeight: 1.8 }}>
              • <strong style={{ color: C.blue }}>Col 1:</strong> Mathematics Marks [90, 75, 95]<br />
              • <strong style={{ color: C.cyan }}>Col 2:</strong> Science Marks [85, 88, 90]<br />
              • <strong style={{ color: C.violet }}>Col 3:</strong> English Marks [80, 92, 85]<br />
              • <strong style={{ color: C.green }}>Matrix Shape:</strong> 3 × 3 (3 Rows, 3 Columns)
            </div>
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[9]} dir="up" style={{ left: 360, top: 720 }}>
        <Pill text="Every table, spreadsheet, and image in AI is stored as a Matrix! 📊" size={28} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 7: Basic Matrix Operations (07)
   ========================================================================= */
export const C07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  return (
    <>
      {H("07", "Basic Matrix Operations", "Matrix Operations & Multiplication", C.amber)}

      {/* Addition & Subtraction (L[0] to L[5]) */}
      <Reveal at={L[0]} out={L[5] - 4} dir="scale" style={{ left: 110, top: 180 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          <Card w={820} h={360} pad={24} ring={C.blue}>
            <div style={{ fontSize: 26, fontWeight: 900, color: C.blue }}>Matrix Addition (Element-by-Element)</div>
            <div style={{ fontFamily: MONO, fontSize: 26, color: C.ink, marginTop: 18, background: "#EFF6FF", padding: "18px", borderRadius: 14 }}>
              ⎡ 1 &nbsp; 2 ⎤ &nbsp;+&nbsp; ⎡ 5 &nbsp; 6 ⎤ &nbsp;=&nbsp; ⎡ 1+5 &nbsp; 2+6 ⎤ &nbsp;=&nbsp; <span style={{ color: C.blue, fontWeight: 900 }}>⎡ 6 &nbsp; 8 ⎤</span><br />
              ⎣ 3 &nbsp; 4 ⎦ &nbsp; &nbsp; ⎣ 7 &nbsp; 8 ⎦ &nbsp; &nbsp; ⎣ 3+7 &nbsp; 4+8 ⎦ &nbsp; &nbsp; <span style={{ color: C.blue, fontWeight: 900 }}>⎣ 10 &nbsp; 12 ⎦</span>
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 16 }}>Both matrices must have the EXACT same dimensions!</div>
          </Card>

          <Card w={820} h={360} pad={24} ring={C.cyan}>
            <div style={{ fontSize: 26, fontWeight: 900, color: C.cyan }}>Matrix Subtraction (Element-by-Element)</div>
            <div style={{ fontFamily: MONO, fontSize: 26, color: C.ink, marginTop: 18, background: "#ECFEFF", padding: "18px", borderRadius: 14 }}>
              ⎡ 8 &nbsp; 7 ⎤ &nbsp;-&nbsp; ⎡ 2 &nbsp; 3 ⎤ &nbsp;=&nbsp; ⎡ 8-2 &nbsp; 7-3 ⎤ &nbsp;=&nbsp; <span style={{ color: C.cyan, fontWeight: 900 }}>⎡ 6 &nbsp; 4 ⎤</span><br />
              ⎣ 6 &nbsp; 5 ⎦ &nbsp; &nbsp; ⎣ 1 &nbsp; 4 ⎦ &nbsp; &nbsp; ⎣ 6-1 &nbsp; 5-4 ⎦ &nbsp; &nbsp; <span style={{ color: C.cyan, fontWeight: 900 }}>⎣ 5 &nbsp; 1 ⎦</span>
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 16 }}>Subtracts matching coordinates.</div>
          </Card>
        </div>
      </Reveal>

      {/* Matrix Multiplication (L[5] onwards) */}
      <Reveal at={L[5]} dir="scale" style={{ left: 110, top: 180 }}>
        <Card w={1700} h={520} pad={28} ring={C.amber}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.amber }}>Matrix Multiplication (Row × Column Dot Products)</div>
            <Pill text="Golden Rule: Columns of A MUST EQUAL Rows of B! (M × K) · (K × N) ➔ (M × N)" size={22} solid color={C.amber} />
          </div>

          <div style={{ display: "flex", gap: 50, alignItems: "center", justifyContent: "center", marginTop: 30 }}>
            <div style={{ fontFamily: MONO, fontSize: 30, color: C.ink, background: "#FFFBEB", padding: "20px 28px", borderRadius: 16, border: `2px solid ${C.amber}` }}>
              ⎡ 1 &nbsp; 2 ⎤ &nbsp;×&nbsp; ⎡ 5 &nbsp; 6 ⎤<br />
              ⎣ 3 &nbsp; 4 ⎦ &nbsp; &nbsp; ⎣ 7 &nbsp; 8 ⎦
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: C.amber }}>=</div>
            <div style={{ fontFamily: MONO, fontSize: 24, color: C.ink, background: "#FFFBEB", padding: "16px 24px", borderRadius: 16, border: `2px solid ${C.amber}` }}>
              ⎡ (1×5 + 2×7) &nbsp; (1×6 + 2×8) ⎤<br />
              ⎣ (3×5 + 4×7) &nbsp; (3×6 + 4×8) ⎦
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: C.amber }}>=</div>
            <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.green, background: "#DCFCE7", padding: "20px 30px", borderRadius: 16, border: `3px solid ${C.green}` }}>
              ⎡ 19 &nbsp; 22 ⎤<br />
              ⎣ 43 &nbsp; 50 ⎦
            </div>
          </div>

          <div style={{ marginTop: 24, padding: "16px", borderRadius: 14, background: "#F1F5F9", fontSize: 20, color: C.ink, lineHeight: 1.5, textAlign: "center" }}>
            Neural Networks and GPUs run billions of these Matrix Multiplications every second during training! ⚡
          </div>
        </Card>
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="ting" at={L[2]} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 8: Transpose of a Matrix (08)
   ========================================================================= */
export const C08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  return (
    <>
      {H("08", "Transpose of a Matrix", "Transpose of a Matrix (Aᵀ)", C.rose)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="Transpose: Swaps Rows into Columns and Columns into Rows! 🔄" size={32} solid color={C.rose} />
      </Reveal>

      <Reveal at={L[1]} dir="scale" style={{ left: 110, top: 260 }}>
        <div style={{ display: "flex", gap: 50, width: 1700, alignItems: "center", justifyContent: "center" }}>
          {/* Original Matrix A (2x3) */}
          <Card w={650} h={340} pad={28} ring={C.blue} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: C.blue }}>Original Matrix A (2 × 3)</div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>2 Rows, 3 Columns</div>
            <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.ink, marginTop: 24, padding: "20px", borderRadius: 18, background: "#EFF6FF", border: `2px solid ${C.blue}` }}>
              ⎡ <span style={{ color: C.blue }}>1 &nbsp; 2 &nbsp; 3</span> ⎤<br />
              ⎣ <span style={{ color: C.cyan }}>4 &nbsp; 5 &nbsp; 6</span> ⎦
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 16 }}>Row 1 = [1, 2, 3] · Row 2 = [4, 5, 6]</div>
          </Card>

          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 60, fontWeight: 900, color: C.rose }}>➔</div>
            <div style={{ fontSize: 24, fontWeight: 900, color: C.rose, fontFamily: MONO }}>Aᵀ (Transpose)</div>
          </div>

          {/* Transposed Matrix A^T (3x2) */}
          <Card w={650} h={340} pad={28} ring={C.rose} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: C.rose }}>Transpose Matrix Aᵀ (3 × 2)</div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>3 Rows, 2 Columns</div>
            <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 14, padding: "14px", borderRadius: 18, background: "#FFF1F2", border: `2px solid ${C.rose}` }}>
              ⎡ <span style={{ color: C.blue }}>1</span> &nbsp; <span style={{ color: C.cyan }}>4</span> ⎤<br />
              ⎢ <span style={{ color: C.blue }}>2</span> &nbsp; <span style={{ color: C.cyan }}>5</span> ⎥<br />
              ⎣ <span style={{ color: C.blue }}>3</span> &nbsp; <span style={{ color: C.cyan }}>6</span> ⎦
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 10 }}>Col 1 = [1, 2, 3]ᵀ · Col 2 = [4, 5, 6]ᵀ</div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[5]} dir="up" style={{ left: 340, top: 680 }}>
        <Pill text="Used everywhere in Machine Learning to align matrix dimensions for multiplication! 📐" size={28} solid color={C.rose} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[1]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 9: Installing NumPy for Linear Algebra (09)
   ========================================================================= */
const C09_CODE = [
  "# numpy_test.py",
  "import numpy as np",
  "",
  'print("NumPy successfully installed!")',
  'print("NumPy Version:", np.__version__)',
];

export const C09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  return (
    <>
      {H("09", "Installing NumPy for Linear Algebra", "NumPy ఇన్‌స్టాలేషన్ & సెటప్", C.violet)}

      <Reveal at={L[0]} out={L[4] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <div style={{ display: "flex", gap: 30 }}>
          <Card w={780} h={180} pad={20} ring={C.blue}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.blue }}>Why NumPy? (Numerical Python)</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 10, lineHeight: 1.5 }}>
              • High-speed C-optimized numerical processing library.<br />
              • The mathematical foundation for PyTorch, TensorFlow & Scikit-learn!
            </div>
          </Card>
          <Card w={780} h={180} pad={20} ring={C.green}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.green }}>Installation Command:</div>
            <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: "#fff", background: "#0F2A5C", padding: "12px 20px", borderRadius: 12, marginTop: 12 }}>
              python -m pip install numpy
            </div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[4]}
          file="numpy_test.py"
          code={C09_CODE}
          typeFrom={L[4]}
          typeTo={L[4] + 20}
          hl={[{ line: 1, from: L[5], to: L[6], color: C.cyan }]}
          term={[
            {
              at: L[5],
              lines: [
                T("pip install numpy", L[4]),
                { t: "Successfully installed numpy-2.2.0", at: L[4] + 16, kind: "ok" },
                T("python numpy_test.py", L[5]),
                { t: "NumPy successfully installed!", at: L[5] + 6, kind: "ok" },
                { t: "NumPy Version: 2.2.0", at: L[5] + 12, kind: "ok" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      <Reveal at={L[6]} dir="up" style={{ left: 400, top: 700 }}>
        <Pill text="Ready! Now let's execute live Vector & Matrix operations with NumPy! 🚀" size={28} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 10: Practical Coding: Vector Operations using NumPy (10)
   ========================================================================= */
const C10_CODE = [
  "# vector_operations.py",
  "import numpy as np",
  "",
  "# Create vectors:",
  "A = np.array([2, 3])",
  "B = np.array([4, 5])",
  "",
  'print("Vector A:", A)',
  'print("Vector B:", B)',
  "",
  'print("Addition (A + B):", A + B)',
  'print("Subtraction (A - B):", A - B)',
  'print("Scalar Mult (A * 3):", A * 3)',
  'print("Dot Product (np.dot):", np.dot(A, B))',
];

export const C10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  return (
    <>
      {H("10", "Coding: Vector Operations using NumPy", "NumPy తో Vector Operations", C.green)}

      <Reveal at={L[0]} out={L[2] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="NumPy turns complex vector math into simple, single-line Python code! 🐍" size={32} solid color={C.green} />
      </Reveal>

      <Reveal at={L[2]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[2]}
          file="vector_operations.py"
          code={C10_CODE}
          typeFrom={L[2]}
          typeTo={L[2] + 25}
          hl={[
            { line: 4, from: L[2], to: L[3], color: C.blue },
            { line: 5, from: L[2], to: L[3], color: C.blue },
            { line: 10, from: L[3], to: L[4], color: C.green },
            { line: 11, from: L[4], to: L[5], color: C.cyan },
            { line: 12, from: L[5], to: L[6], color: C.amber },
            { line: 13, from: L[6], to: L[7], color: C.violet },
          ]}
          term={[
            {
              at: L[3],
              lines: [
                T("python vector_operations.py", L[3]),
                { t: "Vector A: [2 3]", at: L[3] + 4, kind: "out" },
                { t: "Vector B: [4 5]", at: L[3] + 8, kind: "out" },
                { t: "Addition (A + B): [6 8]", at: L[3] + 14, kind: "ok" },
                { t: "Subtraction (A - B): [-2 -2]", at: L[4] + 4, kind: "ok" },
                { t: "Scalar Mult (A * 3): [6 9]", at: L[5] + 4, kind: "ok" },
                { t: "Dot Product (np.dot): 23", at: L[6] + 4, kind: "ok" },
              ],
            },
          ]}
          h={520}
          fs={23}
          lh={33}
        />
      </Reveal>

      <Reveal at={L[7]} dir="scale" style={{ left: 340, top: 740 }}>
        <Pill text="Fast, vectorized, and clean: NumPy handles everything under the hood! ⚡" size={30} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="ting" at={L[3]} />
      <Sfx name="ting" at={L[6]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 11: Practical Coding: Matrix Operations using NumPy (11)
   ========================================================================= */
const C11_CODE = [
  "# matrix_operations.py",
  "import numpy as np",
  "",
  "A = np.array([[1, 2], [3, 4]])",
  "B = np.array([[5, 6], [7, 8]])",
  "",
  'print("Addition (A + B):\\n", A + B)',
  'print("Subtraction (A - B):\\n", A - B)',
  "",
  "# Element-wise vs Matrix Multiplication:",
  'print("Element-wise (A * B):\\n", A * B)',
  'print("True Matrix Mult (A @ B):\\n", A @ B)',
  "",
  'print("Transpose (A.T):\\n", A.T)',
];

export const C11: React.FC<P> = ({ dur }) => {
  const L = Ls(10, dur);
  return (
    <>
      {H("11", "Coding: Matrix Operations using NumPy", "NumPy తో Matrix Operations", C.blue)}

      <Reveal at={L[0]} out={L[4] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="Critical distinction: 'A * B' is element-wise; 'A @ B' is Matrix Multiplication! 🎯" size={32} solid color={C.blue} />
      </Reveal>

      <Reveal at={L[2]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[2]}
          file="matrix_operations.py"
          code={C11_CODE}
          typeFrom={L[2]}
          typeTo={L[2] + 25}
          hl={[
            { line: 6, from: L[2], to: L[3], color: C.blue },
            { line: 7, from: L[3], to: L[4], color: C.cyan },
            { line: 10, from: L[4], to: L[5], color: C.amber },
            { line: 11, from: L[5], to: L[7], color: C.green },
            { line: 13, from: L[7], to: L[8], color: C.rose },
          ]}
          term={[
            {
              at: L[3],
              lines: [
                T("python matrix_operations.py", L[3]),
                { t: "Addition (A + B):\n [[ 6  8]\n  [10 12]]", at: L[3] + 4, kind: "ok" },
                { t: "Subtraction (A - B):\n [[-4 -4]\n  [-4 -4]]", at: L[4] + 4, kind: "ok" },
                { t: "Element-wise (A * B):\n [[ 5 12]\n  [21 32]]", at: L[5] + 4, kind: "dim" },
                { t: "True Matrix Mult (A @ B):\n [[19 22]\n  [43 50]]", at: L[6] + 4, kind: "ok" },
                { t: "Transpose (A.T):\n [[1 3]\n  [2 4]]", at: L[7] + 4, kind: "ok" },
              ],
            },
          ]}
          h={520}
          fs={23}
          lh={33}
        />
      </Reveal>

      <Reveal at={L[8]} dir="scale" style={{ left: 320, top: 740 }}>
        <Pill text="Always use the '@' operator (or np.matmul) for genuine Linear Algebra! 💡" size={30} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="ting" at={L[4]} />
      <Sfx name="ting" at={L[6]} />
      <Sfx name="chime" at={L[8]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 12: How are Vectors and Matrices Used in AI? (12)
   ========================================================================= */
export const C12: React.FC<P> = ({ dur }) => {
  const L = Ls(11, dur);
  return (
    <>
      {H("12", "How Vectors & Matrices are Used in AI", "AI లో Vectors & Matrices పాత్ర", C.rose)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="Every Machine Learning Prediction = Input Vectors × Weight Vectors! 🤖" size={32} solid color={C.rose} />
      </Reveal>

      {/* House Price AI Prediction Math */}
      <Reveal at={L[1]} dir="scale" style={{ left: 110, top: 260 }}>
        <Card w={1700} h={420} pad={32} ring={C.rose}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.rose }}>Linear Regression Prediction Formula: ŷ = X · W + b</div>
            <Pill text="Dot Product in Action" size={24} solid color={C.blue} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 30, marginTop: 30 }}>
            {/* Features X */}
            <div style={{ padding: "20px", borderRadius: 16, background: "#EFF6FF", border: `2px solid ${C.blue}` }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.blue }}>Input Features Vector (X)</div>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 12 }}>
                [ 1200, 3, 2, 5 ]
              </div>
              <div style={{ fontSize: 18, color: C.sub, marginTop: 8 }}>[size, bed, bath, age]</div>
            </div>

            {/* Weights W */}
            <div style={{ padding: "20px", borderRadius: 16, background: "#F5F3FF", border: `2px solid ${C.violet}` }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.violet }}>Learned Weights Vector (W)</div>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 12 }}>
                [ 100, 50k, 30k, -2k ]
              </div>
              <div style={{ fontSize: 18, color: C.sub, marginTop: 8 }}>Importance learned by AI model</div>
            </div>

            {/* Prediction */}
            <div style={{ padding: "20px", borderRadius: 16, background: "#DCFCE7", border: `3px solid ${C.green}` }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.green }}>Predicted House Price (ŷ)</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.green, marginTop: 10 }}>
                $320,000
              </div>
              <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>Calculated instantly via Dot Product!</div>
            </div>
          </div>

          <div style={{ marginTop: 24, padding: "14px 20px", borderRadius: 12, background: "#F1F5F9", fontSize: 20, color: C.ink, textAlign: "center" }}>
            When predicting for 10,000 houses simultaneously, we stack vectors into a <strong>Matrix</strong> and perform 1 fast GPU matrix multiplication!
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[5]} dir="up" style={{ left: 360, top: 720 }}>
        <Pill text="Linear Algebra is the true heartbeat of Modern Artificial Intelligence! 💓" size={28} solid color={C.rose} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[1]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 13: Summary, Homework & Next Video (13)
   ========================================================================= */
export const C13: React.FC<P> = ({ dur }) => {
  const L = Ls(12, dur);
  return (
    <>
      {H("13", "Summary, Homework & Next Video", "సారాంశం & హోమ్‌వర్క్", C.blue)}

      {/* Summary Recap (L[0] to L[3]) */}
      <Reveal at={L[0]} out={L[3] - 4} dir="scale" style={{ left: 110, top: 170 }}>
        <div style={{ width: 1700 }}>
          <Pill text="🎉 What We Mastered in Video 13:" size={32} solid color={C.blue} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginTop: 24 }}>
            {[
              { t: "Scalars", sub: "Single 0D numerical values", c: C.blue },
              { t: "Vectors", sub: "1D arrays & dimensions", c: C.cyan },
              { t: "Vector Operations", sub: "Add, sub, scalar multiply", c: C.green },
              { t: "Dot Product", sub: "Pairwise mult & sum = scalar", c: C.amber },
              { t: "Matrices", sub: "2D rectangular grids (rows × cols)", c: C.rose },
              { t: "Matrix Mult (@)", sub: "Crucial rule: cols(A) == rows(B)", c: C.blue },
              { t: "Transpose (Aᵀ)", sub: "Rows tilt into columns", c: C.violet },
              { t: "NumPy for AI", sub: "np.array, np.dot, C-speed", c: C.green },
            ].map((it) => (
              <Card key={it.t} w={405} h={140} pad={18} ring={it.c}>
                <div style={{ fontSize: 22, fontWeight: 900, color: it.c }}>{it.t}</div>
                <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>{it.sub}</div>
              </Card>
            ))}
          </div>
        </div>
      </Reveal>

      {/* 5 Homework Tasks (L[3] to L[10]) */}
      <Reveal at={L[3]} out={L[10] - 4} dir="scale" style={{ left: 110, top: 170 }}>
        <div style={{ width: 1700 }}>
          <Pill text="📝 5 Homework Tasks to Practice in VS Code:" size={32} solid color={C.amber} />
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 18 }}>
            {[
              { no: "Task 1", title: "Vector Operations", desc: "A = [5, 10, 15], B = [2, 4, 6]. Compute A+B, A-B, A*3, and np.dot(A, B).", c: C.blue, at: L[4] },
              { no: "Task 2", title: "Matrix Creation & Transpose", desc: "Create A = [[2, 4], [6, 8]] in NumPy. Display shape and transpose A.T.", c: C.cyan, at: L[5] },
              { no: "Task 3", title: "Matrix Arithmetic", desc: "Create two 2x2 matrices and perform addition and subtraction.", c: C.green, at: L[6] },
              { no: "Task 4", title: "Matrix Multiplication (@)", desc: "Multiply two 2x2 matrices using the '@' operator and verify mathematically.", c: C.rose, at: L[7] },
              { no: "Task 5", title: "Student Marks Analysis", desc: "Create a 3x3 student marks matrix. Calculate total & average marks per student.", c: C.amber, at: L[8] },
            ].map((t) => (
              <Reveal key={t.no} at={t.at} dir="left" style={{ position: "relative" as const }}>
                <Card w={1700} h={76} pad={14} ring={t.c} style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <div style={{ padding: "6px 14px", borderRadius: 10, background: t.c, color: "#fff", fontWeight: 900, fontSize: 18 }}>{t.no}</div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: t.c }}>{t.title}:</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: C.ink }}>{t.desc}</div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Next Video Teaser (L[10] onwards) */}
      <Reveal at={L[10]} dir="scale" style={{ left: 110, top: 220 }}>
        <div style={{ width: 1700 }}>
          <Card w={1700} h={460} ring={C.blue} pad={36} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 64 }}>⚡</div>
            <div style={{ fontSize: 44, fontWeight: 900, color: C.blue, marginTop: 12 }}>
              UP NEXT: VIDEO 14
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, color: C.ink, marginTop: 10 }}>
              Linear Algebra Part 2 – Determinants, Inverse & Eigenvalues
            </div>
            <div style={{ fontSize: 26, fontWeight: 600, color: C.sub, marginTop: 18, maxWidth: 1200, margin: "18px auto" }}>
              Dive deeper into matrix mathematics! Learn <span style={{ color: C.blue, fontWeight: 800 }}>Identity Matrices</span>, <span style={{ color: C.cyan, fontWeight: 800 }}>Determinants</span>, <span style={{ color: C.violet, fontWeight: 800 }}>Matrix Inverse</span>, and how <span style={{ color: C.green, fontWeight: 800 }}>Eigenvalues & Eigenvectors</span> drive PCA and Dimensionality Reduction in AI!
            </div>
            <div style={{ marginTop: 24 }}>
              <Pill text="Subscribe & Keep Coding! See you in Video 14! 🚀" size={32} solid color={C.blue} />
            </div>
          </Card>
        </div>
      </Reveal>

      <Sfx name="chime" at={L[0]} vol={0.4} />
      <Sfx name="ting" at={L[4]} />
      <Sfx name="ting" at={L[7]} />
      <Sfx name="chime" at={L[10]} vol={0.5} />
    </>
  );
};
