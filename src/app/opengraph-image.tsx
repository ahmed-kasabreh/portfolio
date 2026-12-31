
import { ImageResponse } from "next/og";

export const alt =
  "Ahmed Adnan Al Kasabreh - Software Engineering Portfolio";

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
          justifyContent: "space-between",
          backgroundColor: "#090e18",
          color: "#f8fafc",
          padding: "55px 65px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #334155",
            paddingBottom: 24,
          }}
        >
          <div
            style={{
              color: "#5eead4",
              fontSize: 46,
              fontWeight: 800,
            }}
          >
            AK.
          </div>

          <div
            style={{
              fontSize: 22,
              color: "#94a3b8",
              letterSpacing: 4,
            }}
          >
            PORTFOLIO
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              color: "#5eead4",
              fontSize: 24,
              letterSpacing: 4,
              marginBottom: 20,
            }}
          >
            SOFTWARE ENGINEERING
          </div>

          <div
            style={{
              fontSize: 65,
              fontWeight: 800,
            }}
          >
            Ahmed Adnan Al Kasabreh
          </div>

          <div
            style={{
              fontSize: 29,
              color: "#94a3b8",
              marginTop: 24,
            }}
          >
            Building software that solves real problems.
          </div>

          <div
            style={{
              fontSize: 23,
              color: "#5eead4",
              marginTop: 32,
            }}
          >
            BUILD / TEST / DEPLOY
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #334155",
            paddingTop: 25,
            fontSize: 21,
          }}
        >
          <div style={{ color: "#94a3b8" }}>
            Abu Dhabi, UAE
          </div>

          <div style={{ color: "#5eead4" }}>
            ahmed-kasabreh.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
