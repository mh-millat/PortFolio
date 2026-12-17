import { ImageResponse } from "next/og";

export const alt = "Millat Sarker Himel — Full-Stack MERN Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          color: "#f3f4f6",
          background: "#0b0f17",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ color: "#62c6d3", fontSize: 28, marginBottom: 24 }}>
          Full-Stack / MERN Stack Developer
        </div>
        <div style={{ fontSize: 78, lineHeight: 1.05, maxWidth: 980, fontWeight: 800 }}>
          Millat Sarker Himel
        </div>
        <div style={{ color: "#62c6d3", fontSize: 40, marginTop: 18 }}>
          Building High-Performance Web Applications
        </div>
        <div style={{ marginTop: 42, color: "#94a7c2", fontSize: 24 }}>
          Rangpur, Bangladesh
        </div>
      </div>
    ),
    size,
  );
}
