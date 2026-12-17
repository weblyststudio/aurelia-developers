import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Aurelia Developers & Estate — Now booking Phase II: 5, 10 Marla & 1 Kanal plots on 4-year installments";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GOLD = "#D4AF37";
const IVORY = "#F8FAFC";
const MIST = "#94A3B8";

const FONT_DIR = join(process.cwd(), "node_modules/@fontsource");

// Cached so the image is generated once at build time instead of on each request.
async function loadFonts(): Promise<Uint8Array[]> {
  "use cache";
  const files = await Promise.all([
    readFile(join(FONT_DIR, "cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff")),
    readFile(join(FONT_DIR, "cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff")),
    readFile(join(FONT_DIR, "manrope/files/manrope-latin-500-normal.woff")),
    readFile(join(FONT_DIR, "manrope/files/manrope-latin-700-normal.woff")),
  ]);
  return files.map((b) => new Uint8Array(b));
}

export default async function OpengraphImage() {
  const [serif, serifItalic, sans, sansBold] = (await loadFonts()).map((f) => Buffer.from(f));

  const badges = ["LDA / CDA / DHA Approved", "100% Clear Title & NOC", "4-Year Installments"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0A0D12",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(212,175,55,0.22) 0%, rgba(10,13,18,0) 45%), radial-gradient(circle at 10% 110%, rgba(42,51,70,0.9) 0%, rgba(10,13,18,0) 55%)",
          fontFamily: "Manrope",
          color: IVORY,
        }}
      >
        {/* Drafting grid */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(rgba(212,175,55,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.07) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Gold frame */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            display: "flex",
            border: "1px solid rgba(212,175,55,0.35)",
          }}
        />

        {/* Architectural mark, right side */}
        <svg
          width="380"
          height="440"
          viewBox="0 0 32 37"
          style={{ position: "absolute", right: 70, top: 95, opacity: 0.16 }}
        >
          <path d="M16 1 2 36h6L16 15.5 24 36h6L16 1Z" fill={GOLD} />
        </svg>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "70px 80px",
            width: "100%",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: 64,
                height: 64,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1.5px solid rgba(212,175,55,0.6)",
                borderRadius: 4,
              }}
            >
              <svg width="36" height="36" viewBox="0 0 32 32">
                <path d="M16 3 4 29h5.2L16 13.6 22.8 29H28L16 3Z" fill={GOLD} />
                <path d="M11.5 22h9" stroke="#0A0D12" strokeWidth="2" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginLeft: 20 }}>
              <div style={{ fontFamily: "Cormorant", fontSize: 38, letterSpacing: 8, lineHeight: 1 }}>
                AURELIA
              </div>
              <div
                style={{
                  fontSize: 14,
                  letterSpacing: 6,
                  color: GOLD,
                  marginTop: 6,
                  fontWeight: 700,
                }}
              >
                DEVELOPERS &amp; ESTATE
              </div>
            </div>
          </div>

          {/* Headline */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignSelf: "flex-start",
                border: "1.5px solid rgba(212,175,55,0.5)",
                borderRadius: 999,
                padding: "9px 22px 9px 16px",
                fontSize: 21,
                fontWeight: 700,
                backgroundColor: "rgba(10,13,18,0.7)",
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: "#34D399",
                  marginRight: 12,
                }}
              />
              <span style={{ color: GOLD, marginRight: 8 }}>Now Booking:</span>
              <span>Phase II — 5, 10 Marla &amp; 1 Kanal Plots</span>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Cormorant",
                fontSize: 96,
                lineHeight: 0.98,
                marginTop: 26,
                letterSpacing: -1,
              }}
            >
              <span>Where heritage</span>
              <div style={{ display: "flex" }}>
                <span>meets&nbsp;</span>
                <span style={{ fontFamily: "Cormorant Italic", color: GOLD }}>high yield.</span>
              </div>
            </div>

            <div style={{ fontSize: 24, color: MIST, marginTop: 22 }}>
              Plots, villas &amp; commercial in Lahore · Islamabad · Bahawalpur
            </div>
          </div>

          {/* Trust badges */}
          <div style={{ display: "flex", alignItems: "center" }}>
            {badges.map((b, i) => (
              <div key={b} style={{ display: "flex", alignItems: "center" }}>
                {i > 0 && (
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      backgroundColor: GOLD,
                      transform: "rotate(45deg)",
                      margin: "0 22px",
                    }}
                  />
                )}
                <span style={{ fontSize: 20, fontWeight: 700, color: IVORY }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: serif, weight: 600, style: "normal" },
        { name: "Cormorant Italic", data: serifItalic, weight: 500, style: "normal" },
        { name: "Manrope", data: sans, weight: 500, style: "normal" },
        { name: "Manrope", data: sansBold, weight: 700, style: "normal" },
      ],
    },
  );
}
