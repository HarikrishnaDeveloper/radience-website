import React from "react";
import Image from "next/image";

interface RadienceLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

export function RadienceLogo({
  variant = "dark",
  showTagline = false,
  className = "",
}: RadienceLogoProps) {
  // The wordmark artwork is dark ink, so it is only used on light backgrounds.
  if (variant === "dark") {
    return (
      <Image
        src="/brand/radience-wordmark.webp"
        alt="Radience"
        width={477}
        height={120}
        priority
        unoptimized
        className={`h-9 w-auto select-none ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <Image
        src="/brand/di-tile.webp"
        alt=""
        width={40}
        height={40}
        unoptimized
        className="shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span
          className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-white"
        >
          Radience
        </span>
        {showTagline ? (
          <span className="mt-1 text-[11px] font-medium tracking-wide text-slate-300">
            Ideas into Innovation
          </span>
        ) : null}
      </span>
    </span>
  );
}
