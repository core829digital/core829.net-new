import { ImageResponse } from "next/og";

export const alt = "CORE829";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Immagine di anteprima (social, messaggistica) per tutte le pagine che non ne hanno una propria. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f8f8f8", color: "#141416" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", position: "relative", width: 96, height: 56 }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 56, height: 56, borderRadius: 56, border: "9px solid #141416" }} />
            <div style={{ position: "absolute", left: 40, top: 0, width: 56, height: 56, borderRadius: 56, border: "9px solid #ff2743" }} />
          </div>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>CORE829</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>Software, design, servers &amp; digital marketing.</div>
          <div style={{ fontSize: 30, color: "#58585d" }}>core829.net</div>
        </div>
        <div style={{ position: "absolute", right: 0, bottom: 0, width: 14, height: 630, background: "#ff2743" }} />
      </div>
    ),
    size
  );
}
