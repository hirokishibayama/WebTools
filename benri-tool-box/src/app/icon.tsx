import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Toolbox mark: blue tile with a white box and handle. */
export default function Icon() {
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
          borderRadius: 7,
        }}
      >
        <div
          style={{
            width: 10,
            height: 5,
            border: "2px solid #ffffff",
            borderBottom: "none",
            borderRadius: "3px 3px 0 0",
          }}
        />
        <div style={{ width: 20, height: 12, background: "#ffffff", borderRadius: 2 }} />
      </div>
    ),
    { ...size },
  );
}
