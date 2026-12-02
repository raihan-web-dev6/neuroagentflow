
import { ImageResponse } from "next/og";

export const alt =
  "NeuroAgentFlow — Build Agents. Automate Everything.";

export const size = {
  width: 1200,
  height: 630,
};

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
          padding: "80px",
          background: "#030712",
          color: "white",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "650px",
            height: "650px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.35), transparent 70%)",
            top: "-350px",
            left: "250px",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            fontSize: 30,
            fontWeight: 700,
            color: "#93C5FD",
          }}
        >
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              background: "#2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              color: "white",
            }}
          >
            N
          </div>
          NeuroAgentFlow
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 55,
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-3px",
          }}
        >
          <span>Build Agents.</span>
          <span style={{ color: "#60A5FA" }}>
            Automate Everything.
          </span>
        </div>

        <div
          style={{
            marginTop: 30,
            fontSize: 27,
            color: "#9CA3AF",
          }}
        >
          Your intelligent AI automation workspace.
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 55,
            right: 80,
            fontSize: 20,
            color: "#6B7280",
          }}
        >
          AI Agents · Automation · Intelligence
        </div>
      </div>
    ),
    size
  );
}
