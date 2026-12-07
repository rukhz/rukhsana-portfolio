export default function BlobFallbackSVG({ celebrate = false }) {
  return (
    <svg
      viewBox="0 0 120 110"
      className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]"
      aria-hidden="true"
    >
      <ellipse cx="60" cy="99" rx="34" ry="7" fill="rgba(0,0,0,0.42)" />
      {/* Arms */}
      <ellipse cx="20" cy="60" rx="8" ry="12" transform="rotate(20 20 60)" fill="#ece9e2" />
      <ellipse cx="100" cy="60" rx="8" ry="12" transform="rotate(-20 100 60)" fill="#ece9e2" />
      {/* Body */}
      <path
        d="M24 66 C20 34, 37 16, 60 16 C83 16, 100 34, 96 66 C94 82, 85 90, 74 88 C66 86, 65 90, 60 90 C55 90, 54 86, 46 88 C35 90, 26 82, 24 66 Z"
        fill="#f5f3ee"
        stroke="#d4d4d8"
        strokeWidth="1.5"
      />
      {/* Eyes */}
      <circle cx="44" cy="54" r="5.5" fill="#18181b" />
      <circle cx="42.5" cy="52" r="1.7" fill="#ffffff" />
      <circle cx="76" cy="54" r="5.5" fill="#18181b" />
      <circle cx="74.5" cy="52" r="1.7" fill="#ffffff" />
      {/* Smile */}
      <path
        d="M53 62 Q60 68 67 62"
        fill="none"
        stroke="#18181b"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Cheeks */}
      <ellipse
        cx="35"
        cy="61"
        rx="4.5"
        ry="2.5"
        fill={celebrate ? "#fb923c" : "#d4d4d8"}
        opacity={celebrate ? "0.75" : "0.45"}
      />
      <ellipse
        cx="85"
        cy="61"
        rx="4.5"
        ry="2.5"
        fill={celebrate ? "#fb923c" : "#d4d4d8"}
        opacity={celebrate ? "0.75" : "0.45"}
      />
    </svg>
  );
}
