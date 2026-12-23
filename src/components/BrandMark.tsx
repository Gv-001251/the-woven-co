import React from "react";

export function BrandEmblem({
  className = "w-7 h-7",
  strokeColor = "currentColor",
  accentColor = "#A94738",
}: {
  className?: string;
  strokeColor?: string;
  accentColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Interlaced warp & weft textile mark */}
      <rect
        x="3"
        y="3"
        width="30"
        height="30"
        rx="8"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeDasharray="4 2"
        opacity="0.7"
      />
      <path
        d="M10 11V25M18 9V27M26 11V25"
        stroke={strokeColor}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M8 14.5H28M8 21.5H28"
        stroke={accentColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="18" cy="18" r="2.2" fill={strokeColor} />
    </svg>
  );
}

export function StitchSwatchesGraphic({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="60"
        cy="60"
        r="46"
        stroke="#191716"
        strokeOpacity="0.14"
        strokeWidth="1.2"
        strokeDasharray="5 5"
      />
      <circle
        cx="60"
        cy="60"
        r="30"
        stroke="#A94738"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      <path
        d="M24 60H96M60 24V96"
        stroke="#191716"
        strokeOpacity="0.12"
        strokeWidth="1"
      />
      <rect
        x="52"
        y="52"
        width="16"
        height="16"
        rx="4"
        transform="rotate(45 60 60)"
        fill="#A94738"
        fillOpacity="0.18"
        stroke="#A94738"
        strokeWidth="1.2"
      />
    </svg>
  );
}
