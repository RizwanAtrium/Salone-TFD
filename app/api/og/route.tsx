import { ImageResponse } from "next/og";

export const runtime = "edge";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#FAF7F2",
          color: "#1C1C1C",
          padding: 80
        }}
      >
        <div style={{ fontSize: 88, letterSpacing: 4 }}>LUMIÈRE</div>
        <div style={{ marginTop: 24, fontSize: 34, color: "#B76E79" }}>
          Luxury Salon & Beauty
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630
    }
  );
}
