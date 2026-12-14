import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#2563eb",
        }}
      >
        <div
          style={{
            width: 56,
            height: 28,
            border: "11px solid #ffffff",
            borderBottom: "none",
            borderRadius: "16px 16px 0 0",
          }}
        />
        <div style={{ width: 112, height: 68, background: "#ffffff", borderRadius: 10 }} />
      </div>
    ),
    { ...size },
  );
}
