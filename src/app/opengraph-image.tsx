import { ImageResponse } from "next/og";

export const alt = "Mavvix Software - Web systems, websites, and e-commerce stores";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "linear-gradient(135deg,#070b12,#111827)",
          color: "white",
          padding: 72,
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 20,
            background: "linear-gradient(135deg,#2563eb,#14b8a6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 44,
            fontWeight: 900,
          }}
        >
          M
        </div>
        <div style={{ marginTop: 42, fontSize: 72, fontWeight: 900, letterSpacing: -1 }}>
          Mavvix Software
        </div>
        <div style={{ marginTop: 20, maxWidth: 850, fontSize: 34, lineHeight: 1.35, color: "#cbd5e1" }}>
          Web systems, websites, e-commerce stores, and WhatsApp flows built around business goals.
        </div>
      </div>
    ),
    size,
  );
}
