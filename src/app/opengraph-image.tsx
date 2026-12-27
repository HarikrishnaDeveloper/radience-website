import { ImageResponse } from "next/og";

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
          backgroundColor: "#0A192F",
          color: "#FFFFFF",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              backgroundColor: "#112240",
              border: "2px solid #26426E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            R
          </div>
          <span style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Radience
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "20px",
              fontWeight: 600,
              color: "#3385FF",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Ideas into Innovation. Technology into Impact.
          </div>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
            }}
          >
            Building Digital Products for a Smarter Tomorrow.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1E3A5F",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#CBD5E1",
          }}
        >
          <span>SaaS Platforms · Business Software · EdTech · Digital Platforms</span>
          <span style={{ color: "#FFFFFF", fontWeight: 600 }}>radience.in</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
