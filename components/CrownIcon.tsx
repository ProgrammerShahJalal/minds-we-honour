import { useId } from "react";

type CrownIconProps = {
  size: number;
  className?: string;
};

export function CrownIcon({ size, className }: CrownIconProps) {
  const gradientId = `crown-gradient-${useId().replaceAll(":", "")}`;

  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size * 0.76}
      viewBox="0 0 100 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="10" y1="8" x2="90" y2="68" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFD93D" />
          <stop offset="1" stopColor="#F5B83D" />
        </linearGradient>
      </defs>
      <path
        d="M12 20 35 41 50 9l15 32 23-21-9 43H21l-9-43Z"
        fill={`url(#${gradientId})`}
        stroke="#C49328"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="m19 32 17 16L50 17l14 31 17-16"
        stroke="white"
        strokeOpacity=".5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 54h56M21 63h58"
        stroke="#C49328"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M25 57h50"
        stroke="white"
        strokeOpacity=".5"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="20" r="4" fill="#FFD93D" stroke="#C49328" strokeWidth="1.5" />
      <circle cx="50" cy="9" r="4" fill="#FFD93D" stroke="#C49328" strokeWidth="1.5" />
      <circle cx="88" cy="20" r="4" fill="#FFD93D" stroke="#C49328" strokeWidth="1.5" />
    </svg>
  );
}
