import React from "react";
import { useCurrentFrame } from "remotion";

export const LyricOverlay: React.FC = () => {
  const f = useCurrentFrame();

  // Helper to fade text in and out smoothly without range errors
  const getOp = (start: number, end: number, fade = 15) => {
    if (f < start || f > end) return 0;
    const dur = end - start;
    const actualFade = Math.min(fade, dur / 3);
    if (actualFade <= 0) return 1;
    if (f < start + actualFade) {
      return (f - start) / actualFade;
    }
    if (f > end - actualFade) {
      return (end - f) / actualFade;
    }
    return 1;
  };

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 50 }}>
      {/* 00:00 - 00:16 : Main Title Card */}
      {f >= 15 && f <= 480 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 260,
            textAlign: "center",
            opacity: getOp(15, 480, 30),
          }}
        >
          <div
            style={{
              fontSize: 88,
              fontWeight: 900,
              letterSpacing: 14,
              color: "#FFF8F0",
              textShadow: "0 4px 24px rgba(220,100,50,0.85), 0 0 60px rgba(255,180,100,0.6)",
              fontFamily: "'Playfair Display', Georgia, serif",
            }}
          >
            RATHINAMO
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 600,
              letterSpacing: 6,
              color: "#FFE4C4",
              marginTop: 18,
              textShadow: "0 2px 14px rgba(0,0,0,0.45)",
              fontStyle: "italic",
            }}
          >
            — The Love We Found Again —
          </div>
        </div>
      )}

      {/* 00:17 - 00:24 : Vocal Hook "Haa Haa Haa" Intro Drop */}
      {f >= 505 && f <= 730 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 155,
            textAlign: "center",
            opacity: getOp(505, 730, 15),
          }}
        >
          <div
            style={{
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: 8,
              color: "#FFF",
              textShadow: "0 0 20px rgba(255,105,180,0.85), 0 0 40px rgba(255,215,0,0.85)",
              fontStyle: "italic",
            }}
          >
            ✨ Haa... Haa... Haa... ✨
          </div>
        </div>
      )}

      {/* 00:27 - 00:46 : Separation Thought */}
      {f >= 810 && f <= 1380 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 155,
            textAlign: "center",
            opacity: getOp(810, 1380, 25),
          }}
        >
          <div
            style={{
              fontSize: 32,
              fontWeight: 600,
              color: "#F0F8FF",
              textShadow: "0 2px 16px rgba(10,30,80,0.85)",
              fontStyle: "italic",
              letterSpacing: 1,
            }}
          >
            "Misunderstandings tore them apart... but their feelings remained."
          </div>
        </div>
      )}

      {/* 00:50 - 01:10 : A Second Chance */}
      {f >= 1500 && f <= 2100 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 155,
            textAlign: "center",
            opacity: getOp(1500, 2100, 25),
          }}
        >
          <div
            style={{
              fontSize: 32,
              fontWeight: 600,
              color: "#FFF8DC",
              textShadow: "0 2px 18px rgba(180,80,20,0.85)",
              fontStyle: "italic",
              letterSpacing: 1,
            }}
          >
            "A photograph held close... and the courage to meet her again."
          </div>
        </div>
      )}

      {/* 01:15 - 01:40 : The Reunion Eyes Meet */}
      {f >= 2250 && f <= 3000 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 155,
            textAlign: "center",
            opacity: getOp(2250, 3000, 25),
          }}
        >
          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: "#FFF0F5",
              textShadow: "0 2px 20px rgba(220,50,90,0.85)",
              letterSpacing: 2,
            }}
          >
            "Across the campus garden... their eyes met once again."
          </div>
        </div>
      )}

      {/* 01:45 - 02:08 : Reconnecting with Flowers */}
      {f >= 3150 && f <= 3840 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 155,
            textAlign: "center",
            opacity: getOp(3150, 3840, 25),
          }}
        >
          <div
            style={{
              fontSize: 32,
              fontWeight: 600,
              color: "#FFF5EE",
              textShadow: "0 2px 18px rgba(200,90,30,0.85)",
              fontStyle: "italic",
            }}
          >
            "With gentle words and blooming flowers, love began to bloom anew."
          </div>
        </div>
      )}

      {/* 02:10 - 02:47 : THE CLIMAX PEAK LYRICS HIT (Moogamellam Kotti Theera...) */}
      {/* Line 1: Moogamellam Kotti Theera (02:10 - 02:15 = frames 3900 - 4060) */}
      {f >= 3900 && f <= 4060 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 155,
            textAlign: "center",
            opacity: getOp(3900, 4060, 10),
          }}
        >
          <div
            style={{
              fontSize: 52,
              fontWeight: 900,
              letterSpacing: 4,
              color: "#FFF8F0",
              textShadow: "0 0 25px rgba(255,105,180,0.95), 0 0 50px rgba(255,215,0,0.9)",
              fontFamily: "'Playfair Display', Georgia, serif",
            }}
          >
            "Moogamellam Kotti Theera..."
          </div>
          <div style={{ fontSize: 26, color: "#FFE4B5", marginTop: 8, fontStyle: "italic" }}>
            All the love longing to be poured out...
          </div>
        </div>
      )}

      {/* Line 2: Oon Natcha Paarva Yenna Kolla (02:15 - 02:20 = frames 4060 - 4210) */}
      {f >= 4060 && f <= 4210 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 155,
            textAlign: "center",
            opacity: getOp(4060, 4210, 10),
          }}
        >
          <div
            style={{
              fontSize: 52,
              fontWeight: 900,
              letterSpacing: 4,
              color: "#FFF8F0",
              textShadow: "0 0 25px rgba(255,99,71,0.95), 0 0 50px rgba(255,215,0,0.9)",
              fontFamily: "'Playfair Display', Georgia, serif",
            }}
          >
            "Oon Natcha Paarva Yenna Kolla..."
          </div>
          <div style={{ fontSize: 26, color: "#FFE4B5", marginTop: 8, fontStyle: "italic" }}>
            Your star-like gaze completely captivates me...
          </div>
        </div>
      )}

      {/* Line 3: Thindaaduren Kondaaduren (02:20 - 02:25 = frames 4210 - 4360) */}
      {f >= 4210 && f <= 4360 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 155,
            textAlign: "center",
            opacity: getOp(4210, 4360, 10),
          }}
        >
          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              letterSpacing: 4,
              color: "#FFF8F0",
              textShadow: "0 0 25px rgba(255,105,180,0.95), 0 0 50px rgba(255,223,0,0.9)",
              fontFamily: "'Playfair Display', Georgia, serif",
            }}
          >
            "Thindaaduren Kondaaduren..."
          </div>
          <div style={{ fontSize: 26, color: "#FFE4B5", marginTop: 8, fontStyle: "italic" }}>
            I stumble, yet I celebrate this beautiful feeling...
          </div>
        </div>
      )}

      {/* Line 4: Unnaalathaan (02:25 - 02:32 = frames 4360 - 4560) */}
      {f >= 4360 && f <= 4560 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 155,
            textAlign: "center",
            opacity: getOp(4360, 4560, 12),
          }}
        >
          <div
            style={{
              fontSize: 58,
              fontWeight: 900,
              letterSpacing: 6,
              color: "#FFF8F0",
              textShadow: "0 0 30px rgba(255,69,0,0.95), 0 0 60px rgba(255,215,0,0.95)",
              fontFamily: "'Playfair Display', Georgia, serif",
            }}
          >
            "Unnaalathaan... ❤️"
          </div>
          <div style={{ fontSize: 28, color: "#FFD700", marginTop: 10, fontStyle: "italic", fontWeight: 700 }}>
            Only because of you... forever you.
          </div>
        </div>
      )}

      {/* 02:48 - 03:09 : Final Ending Quote */}
      {f >= 5040 && f <= 5693 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 160,
            textAlign: "center",
            opacity: getOp(5040, 5680, 30),
          }}
        >
          <div
            style={{
              maxWidth: 1100,
              margin: "0 auto",
              padding: "20px 44px",
              borderRadius: 24,
              background: "rgba(255, 245, 235, 0.94)",
              boxShadow: "0 16px 45px rgba(180,60,20,0.4)",
              border: "2.5px solid #FFD700",
            }}
          >
            <div
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: "#8B2500",
                letterSpacing: 1.5,
                lineHeight: 1.5,
                fontFamily: "'Playfair Display', Georgia, serif",
              }}
            >
              "Some love stories don't end...
              <br />
              They just wait for the right moment to begin again. ❤️"
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
