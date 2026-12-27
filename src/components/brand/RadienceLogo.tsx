import React from "react";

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
  const textColor = variant === "light" ? "text-white" : "text-navy-900";
  const subColor = variant === "light" ? "text-slate-300" : "text-slate-500";
  const primaryFill = variant === "light" ? "#FFFFFF" : "#0A192F";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural frame */}
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="9"
          fill={variant === "light" ? "#112240" : "#F2F7FF"}
          stroke={variant === "light" ? "#26426E" : "#D5E5FF"}
          strokeWidth="1.5"
        />
        {/* Stylized 'R' stem & radiating prism */}
        <path
          d="M11 25.5V10.5H18.5C21.5376 10.5 24 12.7386 24 15.5C24 17.784 22.3175 19.7112 20.02 20.312L24.5 25.5H20.6L16.7 20.65H14.2V25.5H11ZM14.2 17.85H18.3C19.7912 17.85 20.8 16.8412 20.8 15.5C20.8 14.1588 19.7912 13.15 18.3 13.15H14.2V17.85Z"
          fill={primaryFill}
        />
        {/* Electric blue innovation spark */}
        <circle cx="25.5" cy="10.5" r="2.75" fill="#0066FF" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-display)] text-xl font-bold tracking-tight ${textColor}`}
        >
          Radience
        </span>
        {showTagline ? (
          <span className={`mt-1 text-[11px] font-medium tracking-wide ${subColor}`}>
            Ideas into Innovation
          </span>
        ) : null}
      </span>
    </span>
  );
}
