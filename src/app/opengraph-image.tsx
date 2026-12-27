import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const tile = await readFile(join(process.cwd(), "public/brand/di-tile.png"));
  const tileSrc = `data:image/png;base64,${tile.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1F0A5C",
          color: "#FFFFFF",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tileSrc} width={68} height={68} alt="" />
          <span style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Radience
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "20px",
              fontWeight: 600,
              color: "#C8A6FF",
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
            borderTop: "1px solid #431CA6",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#DECAFF",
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
