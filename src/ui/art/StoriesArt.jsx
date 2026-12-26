// The Stories page pictures, copied exactly from the design that was supplied.
/* ---------- Pictures (SVG) ---------- */

function Art({ viewBox, children }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {children}
    </svg>
  );
}

// St. Maximilian Kolbe, wide picture for Today's saint
export function TodayMaximilianArt({ viewBox = "0 0 390 320" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="todayMaximilianArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5212" />
          <stop offset="1" stopColor="#d99a3a" />
        </linearGradient>
        <radialGradient id="todayMaximilianArt-g">
          <stop offset="0" stopColor="#ffe9ae" stopOpacity="0.75" />
          <stop offset=".35" stopColor="#ffe9ae" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffe9ae" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="390" height="320" fill="url(#todayMaximilianArt-s)" />
      <path d="M276 138L836 146L826 241ZM276 138L799 337L777 389ZM276 138L724 474L661 545ZM276 138L582 607L534 635ZM276 138L441 673L348 693ZM276 138L248 697L192 692ZM276 138L95 668L8 630ZM276 138L-75 574L-117 537ZM276 138L-182 460L-230 378ZM276 138L-265 284L-276 230ZM276 138L-284 130L-274 35ZM276 138L-247 -61L-225 -113ZM276 138L-172 -198L-109 -269ZM276 138L-30 -331L18 -359ZM276 138L111 -397L204 -417ZM276 138L304 -421L360 -416ZM276 138L457 -392L544 -354ZM276 138L627 -298L669 -261ZM276 138L734 -184L782 -102ZM276 138L817 -8L828 46Z" fill="#fff0c0" opacity="0.13" />
      <circle cx="276" cy="138" r="230" fill="url(#todayMaximilianArt-g)" />
      <path d="M0 232C90 206 170 236 250 220S350 206 390 212V320H0Z" fill="#5b4a20" />
      <path d="M0 268C90 246 200 280 390 252V320H0Z" fill="#2b3a22" />
      <g transform="translate(206 40) scale(0.6)">
        <path d="M-34 14L-40 -20 -20 -4 0 -30 20 -4 40 -20 34 14Q0 4 -34 14Z" fill="#d8402c" />
        <path d="M-34 14Q0 4 34 14L33 24Q0 14 -33 24Z" fill="#a92a1c" />
      </g>
      <g transform="translate(346 40) scale(0.6)">
        <path d="M-34 14L-40 -20 -20 -4 0 -30 20 -4 40 -20 34 14Q0 4 -34 14Z" fill="#fffaf0" />
        <path d="M-34 14Q0 4 34 14L33 24Q0 14 -33 24Z" fill="#d8d3c4" />
      </g>
      <g transform="translate(276 140) scale(0.76)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#33363f" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#1f2128" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#1f2128" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M-62 92C-50 130 -24 150 0 152C24 150 50 130 62 92C44 76 26 74 0 74S-44 76 -62 92Z" fill="#40444f" />
        <path d="M10 74C30 74 46 78 62 92C50 130 26 150 2 152C34 128 34 96 10 74Z" fill="#282a32" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#c0855f" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#e6b08a" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#c0855f" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#e6b08a" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#c0855f" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#3b2417" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#c0855f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 47.9 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-46 6C-46 52 -30 100 0 106S46 52 46 6C41 26 32 32 20 32Q0 25 -20 32C-32 32 -41 26 -46 6Z" fill="#4a2d1c" />
        <path d="M12 30Q17 30 20 32C32 32 41 26 46 6C46 52 30 100 0 106C22 84 26 54 12 30Z" fill="#341e12" />
        <path d="M-11 45Q0 50 11 45" fill="none" stroke="#b5604a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-49 4C-58 -40 -40 -70 0 -71S58 -40 49 4C45 -10 43 -20 38 -32C16 -42 -16 -42 -38 -32C-43 -20 -45 -10 -49 4Z" fill="#3b2417" />
        <g fill="none" stroke="#1c1a1a" strokeWidth="4">
          <circle cx="-21" cy="5" r="16" />
          <circle cx="21" cy="5" r="16" />
          <path d="M-5 3Q0 -1 5 3M-37 2L-46 -2M37 2L46 -2" />
        </g>
        <g transform="translate(0 152)">
          <path d="M-26 86C-32 40 -18 10 -3 -10C0 -15 5 -13 5 -6C20 12 32 42 26 86Z" fill="#e6b08a" />
          <path d="M1 -4C6 20 6 50 3 86H26C32 42 20 12 5 -6Z" fill="#c0855f" opacity=".6" />
          <path d="M1 -4C5 24 5 50 2 84" fill="none" stroke="#c0855f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-96 104C-88 62 -56 44 -20 66V104ZM96 104C88 62 56 44 20 66V104Z" fill="#4b4f5c" />
        </g>
      </g>
    </Art>
  );
}

// St. Dymphna
export function DymphnaWindow({ viewBox = "0 0 300 400" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <radialGradient id="dymphnaWindow-g">
          <stop offset="0" stopColor="#fff3c8" stopOpacity="0.6" />
          <stop offset=".35" stopColor="#fff3c8" stopOpacity="0.24" />
          <stop offset="1" stopColor="#fff3c8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M150 160L610 160L575 336Z" fill="#e8b04a" />
      <path d="M150 160L575 336L475 485Z" fill="#d99a2e" />
      <path d="M150 160L475 485L326 585Z" fill="#e8b04a" />
      <path d="M150 160L326 585L150 620Z" fill="#d99a2e" />
      <path d="M150 160L150 620L-26 585Z" fill="#e8b04a" />
      <path d="M150 160L-26 585L-175 485Z" fill="#d99a2e" />
      <path d="M150 160L-175 485L-275 336Z" fill="#e8b04a" />
      <path d="M150 160L-275 336L-310 160Z" fill="#d99a2e" />
      <path d="M150 160L-310 160L-275 -16Z" fill="#e8b04a" />
      <path d="M150 160L-275 -16L-175 -165Z" fill="#d99a2e" />
      <path d="M150 160L-175 -165L-26 -265Z" fill="#e8b04a" />
      <path d="M150 160L-26 -265L150 -300Z" fill="#d99a2e" />
      <path d="M150 160L150 -300L326 -265Z" fill="#e8b04a" />
      <path d="M150 160L326 -265L475 -165Z" fill="#d99a2e" />
      <path d="M150 160L475 -165L575 -16Z" fill="#e8b04a" />
      <path d="M150 160L575 -16L610 160Z" fill="#d99a2e" />
      <path d="M150 160L610 160" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 336" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 485" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 585" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 620" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 585" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 485" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 336" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-310 160" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 -16" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 -165" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 -265" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 -300" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 -265" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 -165" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 -16" fill="none" stroke="#b87a1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="150" cy="160" r="176" fill="none" stroke="#b87a1c" strokeWidth="3" />
      <circle cx="150" cy="160" r="170" fill="url(#dymphnaWindow-g)" />
      <g transform="translate(150 166) scale(.94)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#2c7a5c" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#1f5b45" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#1f5b45" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M0 -92C-66 -92 -84 -40 -78 16C-74 58 -84 86 -98 112C-66 138 -34 134 0 134S66 138 98 112C84 86 74 58 78 16C84 -40 66 -92 0 -92Z" fill="#23684e" />
        <path d="M0 -92C-40 -92 -66 -68 -74 -30C-78 20 -72 62 -88 116C-70 128 -54 132 -40 132C-50 80 -58 0 0 -62C58 0 50 80 40 132C60 131 80 126 98 112C84 86 74 58 78 16C84 -40 66 -92 0 -92Z" fill="#349069" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#c68d69" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#e8b590" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#c68d69" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#e8b590" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#c68d69" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#7a4320" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#c68d69" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 50 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-48 2C-52 -50 -26 -68 0 -68S52 -50 48 2C42 -26 26 -42 0 -48C-26 -42 -42 -26 -48 2Z" fill="#8a4d24" />
        <path d="M-52 -76L-58 -120 -30 -100 0 -134 30 -100 58 -120 52 -76Q0 -92 -52 -76Z" fill="#f3c64f" />
        <path d="M-52 -76Q0 -92 52 -76L50 -66Q0 -82 -50 -66Z" fill="#d1962a" />
        <circle cx="0" cy="-108" r="7" fill="#c8452f" />
        <path d="M-60 108Q0 146 60 108L64 120Q0 162 -64 120Z" fill="#f0c75a" />
        <g transform="translate(0 150)">
          <path d="M-26 86C-32 40 -18 10 -3 -10C0 -15 5 -13 5 -6C20 12 32 42 26 86Z" fill="#e8b590" />
          <path d="M1 -4C6 20 6 50 3 86H26C32 42 20 12 5 -6Z" fill="#c68d69" opacity=".6" />
          <path d="M1 -4C5 24 5 50 2 84" fill="none" stroke="#c68d69" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-96 104C-88 62 -56 44 -20 66V104ZM96 104C88 62 56 44 20 66V104Z" fill="#3f9a74" />
        </g>
      </g>
    </Art>
  );
}

// St. Rita
export function RitaWindow({ viewBox = "0 0 300 400" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <radialGradient id="ritaWindow-g">
          <stop offset="0" stopColor="#fff3c8" stopOpacity="0.6" />
          <stop offset=".35" stopColor="#fff3c8" stopOpacity="0.24" />
          <stop offset="1" stopColor="#fff3c8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M150 160L610 160L575 336Z" fill="#bb5a4a" />
      <path d="M150 160L575 336L475 485Z" fill="#a8443c" />
      <path d="M150 160L475 485L326 585Z" fill="#bb5a4a" />
      <path d="M150 160L326 585L150 620Z" fill="#a8443c" />
      <path d="M150 160L150 620L-26 585Z" fill="#bb5a4a" />
      <path d="M150 160L-26 585L-175 485Z" fill="#a8443c" />
      <path d="M150 160L-175 485L-275 336Z" fill="#bb5a4a" />
      <path d="M150 160L-275 336L-310 160Z" fill="#a8443c" />
      <path d="M150 160L-310 160L-275 -16Z" fill="#bb5a4a" />
      <path d="M150 160L-275 -16L-175 -165Z" fill="#a8443c" />
      <path d="M150 160L-175 -165L-26 -265Z" fill="#bb5a4a" />
      <path d="M150 160L-26 -265L150 -300Z" fill="#a8443c" />
      <path d="M150 160L150 -300L326 -265Z" fill="#bb5a4a" />
      <path d="M150 160L326 -265L475 -165Z" fill="#a8443c" />
      <path d="M150 160L475 -165L575 -16Z" fill="#bb5a4a" />
      <path d="M150 160L575 -16L610 160Z" fill="#a8443c" />
      <path d="M150 160L610 160" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 336" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 485" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 585" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 620" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 585" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 485" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 336" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-310 160" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 -16" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 -165" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 -265" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 -300" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 -265" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 -165" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 -16" fill="none" stroke="#842f2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="150" cy="160" r="176" fill="none" stroke="#842f2a" strokeWidth="3" />
      <circle cx="150" cy="160" r="170" fill="url(#ritaWindow-g)" />
      <g transform="translate(150 166) scale(.94)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#2b2932" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#19181e" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#19181e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M0 -84C-62 -84 -80 -36 -76 16C-72 62 -86 96 -108 132C-70 154 -34 148 0 148S70 154 108 132C86 96 72 62 76 16C80 -36 62 -84 0 -84Z" fill="#35323d" />
        <path d="M34 -76C66 -60 80 -24 76 16C72 62 86 96 108 132C88 146 64 149 44 149C56 90 62 -20 34 -76Z" fill="#201e26" />
        <path d="M0 -64C-52 -64 -58 -20 -56 20C-54 60 -56 92 -44 112Q0 134 44 112C56 92 54 60 56 20C58 -20 52 -64 0 -64Z" fill="#fffaf0" />
        <path d="M22 -60C52 -48 58 -14 56 20C54 60 56 92 44 112Q30 120 14 122C40 80 44 0 22 -60Z" fill="#dcd6c6" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#e6b08a" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#c0855f" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#e6b08a" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#c0855f" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#5a3a28" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#c0855f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 47.2 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-48 2C-52 -46 -26 -62 0 -62S52 -46 48 2C42 -22 26 -36 0 -40C-26 -36 -42 -22 -48 2Z" fill="#fffaf0" />
        <circle cx="2" cy="-34" r="4.5" fill="#c23a2c" />
        <g transform="translate(0 152)">
          <path d="M-26 86C-32 40 -18 10 -3 -10C0 -15 5 -13 5 -6C20 12 32 42 26 86Z" fill="#e6b08a" />
          <path d="M1 -4C6 20 6 50 3 86H26C32 42 20 12 5 -6Z" fill="#c0855f" opacity=".6" />
          <path d="M1 -4C5 24 5 50 2 84" fill="none" stroke="#c0855f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-96 104C-88 62 -56 44 -20 66V104ZM96 104C88 62 56 44 20 66V104Z" fill="#45414f" />
        </g>
        <path d="M52 262C46 226 52 198 66 170" fill="none" stroke="#4e8a4a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M52 214C38 210 32 200 32 190C46 192 54 202 52 214Z" fill="#5a9a54" />
        <ellipse cx="68" cy="152" rx="25" ry="24" fill="#c8352c" />
        <path d="M68 128C84 130 94 142 92 156C88 170 78 176 68 176C82 164 82 142 68 128Z" fill="#9a2219" />
        <path d="M56 150q12-14 24 0q-2 14-14 12q-8-6 2-11" fill="none" stroke="#f08a78" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Art>
  );
}

// St. Francis
export function FrancisWindow({ viewBox = "0 0 300 400" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <radialGradient id="francisWindow-g">
          <stop offset="0" stopColor="#fff3c8" stopOpacity="0.6" />
          <stop offset=".35" stopColor="#fff3c8" stopOpacity="0.24" />
          <stop offset="1" stopColor="#fff3c8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M150 160L610 160L575 336Z" fill="#3f8f6e" />
      <path d="M150 160L575 336L475 485Z" fill="#2f7a5c" />
      <path d="M150 160L475 485L326 585Z" fill="#3f8f6e" />
      <path d="M150 160L326 585L150 620Z" fill="#2f7a5c" />
      <path d="M150 160L150 620L-26 585Z" fill="#3f8f6e" />
      <path d="M150 160L-26 585L-175 485Z" fill="#2f7a5c" />
      <path d="M150 160L-175 485L-275 336Z" fill="#3f8f6e" />
      <path d="M150 160L-275 336L-310 160Z" fill="#2f7a5c" />
      <path d="M150 160L-310 160L-275 -16Z" fill="#3f8f6e" />
      <path d="M150 160L-275 -16L-175 -165Z" fill="#2f7a5c" />
      <path d="M150 160L-175 -165L-26 -265Z" fill="#3f8f6e" />
      <path d="M150 160L-26 -265L150 -300Z" fill="#2f7a5c" />
      <path d="M150 160L150 -300L326 -265Z" fill="#3f8f6e" />
      <path d="M150 160L326 -265L475 -165Z" fill="#2f7a5c" />
      <path d="M150 160L475 -165L575 -16Z" fill="#3f8f6e" />
      <path d="M150 160L575 -16L610 160Z" fill="#2f7a5c" />
      <path d="M150 160L610 160" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 336" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 485" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 585" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 620" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 585" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 485" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 336" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-310 160" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 -16" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 -165" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 -265" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 -300" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 -265" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 -165" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 -16" fill="none" stroke="#215c44" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="150" cy="160" r="176" fill="none" stroke="#215c44" strokeWidth="3" />
      <circle cx="150" cy="160" r="170" fill="url(#francisWindow-g)" />
      <g transform="translate(150 166) scale(.94)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#8a6038" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#694626" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#694626" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M-62 92C-50 130 -24 150 0 152C24 150 50 130 62 92C44 76 26 74 0 74S-44 76 -62 92Z" fill="#76502d" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#b98059" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#dfa981" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#b98059" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#dfa981" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#b98059" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#3d2414" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#b98059" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 50 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-46 6C-46 46 -26 76 0 78S46 46 46 6C42 25 33 32 20 32Q0 26 -20 32C-33 32 -42 25 -46 6Z" fill="#4a2c18" />
        <path d="M-11 45Q0 51 11 45" fill="none" stroke="#b5604a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-48 8C-58 -34 -44 -66 0 -68S58 -34 48 8C44 -8 42 -22 34 -34C16 -28 -16 -28 -34 -34C-42 -22 -44 -8 -48 8Z" fill="#4a2c18" />
        <path d="M-32 -50C-22 -66 22 -66 32 -50C16 -42 -16 -42 -32 -50Z" fill="#dfa981" />
        <path d="M-20 82Q0 112 20 82L16 76H-16Z" fill="#4a2f1b" />
        <g transform="translate(0 156)">
          <path d="M-26 86C-32 40 -18 10 -3 -10C0 -15 5 -13 5 -6C20 12 32 42 26 86Z" fill="#dfa981" />
          <path d="M1 -4C6 20 6 50 3 86H26C32 42 20 12 5 -6Z" fill="#b98059" opacity=".6" />
          <path d="M1 -4C5 24 5 50 2 84" fill="none" stroke="#b98059" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-96 104C-88 62 -56 44 -20 66V104ZM96 104C88 62 56 44 20 66V104Z" fill="#9a7046" />
        </g>
      </g>
      <g transform="translate(46 84) scale(0.62 0.62)">
        <path d="M-30 6L-52 -4 -46 12C-34 28 -8 30 10 18C22 10 26 0 26 -8L36 -10 26 -16C20 -28 2 -26 -4 -14C-10 -2 -20 6 -30 6Z" fill="#fffaf0" />
        <path d="M-20 8C-10 18 6 14 8 0C-2 -4 -14 0 -20 8Z" fill="#d8d3c4" />
        <circle cx="15" cy="-14" r="2.5" fill="#2a1a10" />
        <path d="M25 -14L38 -10 25 -7Z" fill="#e8a23c" />
      </g>
      <g transform="translate(262 110) scale(-0.55 0.55)">
        <path d="M-30 6L-52 -4 -46 12C-34 28 -8 30 10 18C22 10 26 0 26 -8L36 -10 26 -16C20 -28 2 -26 -4 -14C-10 -2 -20 6 -30 6Z" fill="#e2a13a" />
        <path d="M-20 8C-10 18 6 14 8 0C-2 -4 -14 0 -20 8Z" fill="#b97a1e" />
        <circle cx="15" cy="-14" r="2.5" fill="#2a1a10" />
        <path d="M25 -14L38 -10 25 -7Z" fill="#e8a23c" />
      </g>
    </Art>
  );
}

// St. Joan of Arc
export function JoanWindow({ viewBox = "0 0 300 400" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <radialGradient id="joanWindow-g">
          <stop offset="0" stopColor="#fff3c8" stopOpacity="0.6" />
          <stop offset=".35" stopColor="#fff3c8" stopOpacity="0.24" />
          <stop offset="1" stopColor="#fff3c8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M150 160L610 160L575 336Z" fill="#3b7196" />
      <path d="M150 160L575 336L475 485Z" fill="#2b5d80" />
      <path d="M150 160L475 485L326 585Z" fill="#3b7196" />
      <path d="M150 160L326 585L150 620Z" fill="#2b5d80" />
      <path d="M150 160L150 620L-26 585Z" fill="#3b7196" />
      <path d="M150 160L-26 585L-175 485Z" fill="#2b5d80" />
      <path d="M150 160L-175 485L-275 336Z" fill="#3b7196" />
      <path d="M150 160L-275 336L-310 160Z" fill="#2b5d80" />
      <path d="M150 160L-310 160L-275 -16Z" fill="#3b7196" />
      <path d="M150 160L-275 -16L-175 -165Z" fill="#2b5d80" />
      <path d="M150 160L-175 -165L-26 -265Z" fill="#3b7196" />
      <path d="M150 160L-26 -265L150 -300Z" fill="#2b5d80" />
      <path d="M150 160L150 -300L326 -265Z" fill="#3b7196" />
      <path d="M150 160L326 -265L475 -165Z" fill="#2b5d80" />
      <path d="M150 160L475 -165L575 -16Z" fill="#3b7196" />
      <path d="M150 160L575 -16L610 160Z" fill="#2b5d80" />
      <path d="M150 160L610 160" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 336" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 485" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 585" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 620" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 585" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 485" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 336" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-310 160" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 -16" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 -165" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 -265" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 -300" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 -265" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 -165" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 -16" fill="none" stroke="#1e4662" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="150" cy="160" r="176" fill="none" stroke="#1e4662" strokeWidth="3" />
      <circle cx="150" cy="160" r="170" fill="url(#joanWindow-g)" />
      <g transform="translate(150 166) scale(.94)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-124 262C-122 170 -92 122 -36 82H36C92 122 122 170 124 262Z" fill="#aab6bb" />
        <path d="M36 82C92 122 122 170 124 262H50C64 186 54 130 20 90Z" fill="#7f8d94" />
        <path d="M0 104V262M-52 180Q0 204 52 180M-56 222Q0 246 56 222" fill="none" stroke="#6f7d84" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="scale(-1 1)">
          <path d="M44 100C92 92 126 130 124 176C100 184 66 166 44 100Z" fill="#c9d2d5" />
          <path d="M58 122C82 128 102 146 112 170" fill="none" stroke="#6f7d84" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="scale(1 1)">
          <path d="M44 100C92 92 126 130 124 176C100 184 66 166 44 100Z" fill="#96a3a9" />
          <path d="M58 122C82 128 102 146 112 170" fill="none" stroke="#6f7d84" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <path d="M-32 78H32L40 106Q0 128 -40 106Z" fill="#c9d2d5" />
        <path d="M-56 34C-66 -50 -40 -78 0 -78S66 -50 56 34C50 46 40 48 34 44V-20H-34V44C-40 48 -50 46 -56 34Z" fill="#5a3018" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#c98f6b" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#ebb893" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#c98f6b" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#ebb893" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#c98f6b" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#5a3018" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#c98f6b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 45.8 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-48 22C-54 -40 -34 -72 0 -72S54 -40 48 22C44 2 42 -14 36 -26C12 -20 -14 -22 -34 -32C-40 -16 -44 2 -48 22Z" fill="#74401f" />
        <g transform="translate(0 152)">
          <path d="M-26 86C-32 40 -18 10 -3 -10C0 -15 5 -13 5 -6C20 12 32 42 26 86Z" fill="#ebb893" />
          <path d="M1 -4C6 20 6 50 3 86H26C32 42 20 12 5 -6Z" fill="#c98f6b" opacity=".6" />
          <path d="M1 -4C5 24 5 50 2 84" fill="none" stroke="#c98f6b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-96 104C-88 62 -56 44 -20 66V104ZM96 104C88 62 56 44 20 66V104Z" fill="#c9d2d5" />
        </g>
      </g>
    </Art>
  );
}

// St. Clare
export function ClareWindow({ viewBox = "0 0 300 400" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <radialGradient id="clareWindow-g">
          <stop offset="0" stopColor="#fff3c8" stopOpacity="0.6" />
          <stop offset=".35" stopColor="#fff3c8" stopOpacity="0.24" />
          <stop offset="1" stopColor="#fff3c8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M150 160L610 160L575 336Z" fill="#80984a" />
      <path d="M150 160L575 336L475 485Z" fill="#6d8436" />
      <path d="M150 160L475 485L326 585Z" fill="#80984a" />
      <path d="M150 160L326 585L150 620Z" fill="#6d8436" />
      <path d="M150 160L150 620L-26 585Z" fill="#80984a" />
      <path d="M150 160L-26 585L-175 485Z" fill="#6d8436" />
      <path d="M150 160L-175 485L-275 336Z" fill="#80984a" />
      <path d="M150 160L-275 336L-310 160Z" fill="#6d8436" />
      <path d="M150 160L-310 160L-275 -16Z" fill="#80984a" />
      <path d="M150 160L-275 -16L-175 -165Z" fill="#6d8436" />
      <path d="M150 160L-175 -165L-26 -265Z" fill="#80984a" />
      <path d="M150 160L-26 -265L150 -300Z" fill="#6d8436" />
      <path d="M150 160L150 -300L326 -265Z" fill="#80984a" />
      <path d="M150 160L326 -265L475 -165Z" fill="#6d8436" />
      <path d="M150 160L475 -165L575 -16Z" fill="#80984a" />
      <path d="M150 160L575 -16L610 160Z" fill="#6d8436" />
      <path d="M150 160L610 160" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 336" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 485" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 585" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 620" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 585" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 485" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 336" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-310 160" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 -16" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 -165" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 -265" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 -300" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 -265" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 -165" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 -16" fill="none" stroke="#516424" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="150" cy="160" r="176" fill="none" stroke="#516424" strokeWidth="3" />
      <circle cx="150" cy="160" r="170" fill="url(#clareWindow-g)" />
      <g transform="translate(150 166) scale(.94)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#80593a" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#5f4029" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#5f4029" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M0 -84C-62 -84 -80 -36 -76 16C-72 62 -86 96 -108 132C-70 154 -34 148 0 148S70 154 108 132C86 96 72 62 76 16C80 -36 62 -84 0 -84Z" fill="#3a2c26" />
        <path d="M34 -76C66 -60 80 -24 76 16C72 62 86 96 108 132C88 146 64 149 44 149C56 90 62 -20 34 -76Z" fill="#251b17" />
        <path d="M0 -64C-52 -64 -58 -20 -56 20C-54 60 -56 92 -44 112Q0 134 44 112C56 92 54 60 56 20C58 -20 52 -64 0 -64Z" fill="#fffaf0" />
        <path d="M22 -60C52 -48 58 -14 56 20C54 60 56 92 44 112Q30 120 14 122C40 80 44 0 22 -60Z" fill="#dcd6c6" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#e6b08a" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#c0855f" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#e6b08a" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#c0855f" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#6a4630" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#c0855f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 50 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-48 2C-52 -46 -26 -62 0 -62S52 -46 48 2C42 -22 26 -36 0 -40C-26 -36 -42 -22 -48 2Z" fill="#fffaf0" />
        <path d="M-86 262C-80 214 -56 196 -26 206V262ZM86 262C80 214 56 196 26 206V262Z" fill="#96704c" />
        <path d="M30 172L42 172M28 183L46 191M21 193L30 202M11 200L19 218M0 202L0 214M-11 200L-19 218M-21 193L-30 202M-28 183L-46 191M-30 172L-42 172M-28 161L-46 153M-21 151L-30 142M-11 144L-19 126M-0 142L-0 130M11 144L19 126M21 151L30 142M28 161L46 153" fill="none" stroke="#f3c64f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cy="172" r="31" fill="#e0a834" />
        <circle cy="172" r="21" fill="#fffdf6" />
        <path d="M0 162V182M-8 170H8" fill="none" stroke="#e0a834" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-6 202H6L10 236H-10Z" fill="#e0a834" />
        <path d="M-26 262Q-26 236 0 234Q26 236 26 262Z" fill="#c08a24" />
        <ellipse cx="-20" cy="228" rx="17" ry="14" fill="#e6b08a" />
        <ellipse cx="20" cy="228" rx="17" ry="14" fill="#c0855f" />
      </g>
    </Art>
  );
}

// St. Maximilian Kolbe
export function MaximilianWindow({ viewBox = "0 0 300 400" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <radialGradient id="maximilianWindow-g">
          <stop offset="0" stopColor="#fff3c8" stopOpacity="0.6" />
          <stop offset=".35" stopColor="#fff3c8" stopOpacity="0.24" />
          <stop offset="1" stopColor="#fff3c8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M150 160L610 160L575 336Z" fill="#d18f3a" />
      <path d="M150 160L575 336L475 485Z" fill="#c07a24" />
      <path d="M150 160L475 485L326 585Z" fill="#d18f3a" />
      <path d="M150 160L326 585L150 620Z" fill="#c07a24" />
      <path d="M150 160L150 620L-26 585Z" fill="#d18f3a" />
      <path d="M150 160L-26 585L-175 485Z" fill="#c07a24" />
      <path d="M150 160L-175 485L-275 336Z" fill="#d18f3a" />
      <path d="M150 160L-275 336L-310 160Z" fill="#c07a24" />
      <path d="M150 160L-310 160L-275 -16Z" fill="#d18f3a" />
      <path d="M150 160L-275 -16L-175 -165Z" fill="#c07a24" />
      <path d="M150 160L-175 -165L-26 -265Z" fill="#d18f3a" />
      <path d="M150 160L-26 -265L150 -300Z" fill="#c07a24" />
      <path d="M150 160L150 -300L326 -265Z" fill="#d18f3a" />
      <path d="M150 160L326 -265L475 -165Z" fill="#c07a24" />
      <path d="M150 160L475 -165L575 -16Z" fill="#d18f3a" />
      <path d="M150 160L575 -16L610 160Z" fill="#c07a24" />
      <path d="M150 160L610 160" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 336" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 485" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 585" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 620" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 585" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 485" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 336" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-310 160" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-275 -16" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-175 -165" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L-26 -265" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L150 -300" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L326 -265" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L475 -165" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M150 160L575 -16" fill="none" stroke="#965a14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="150" cy="160" r="176" fill="none" stroke="#965a14" strokeWidth="3" />
      <circle cx="150" cy="160" r="170" fill="url(#maximilianWindow-g)" />
      <g transform="translate(150 166) scale(.94)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#33363f" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#1f2128" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#1f2128" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M-62 92C-50 130 -24 150 0 152C24 150 50 130 62 92C44 76 26 74 0 74S-44 76 -62 92Z" fill="#40444f" />
        <path d="M10 74C30 74 46 78 62 92C50 130 26 150 2 152C34 128 34 96 10 74Z" fill="#282a32" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#c0855f" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#e6b08a" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#c0855f" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#e6b08a" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#c0855f" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#3b2417" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#c0855f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 47.9 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-46 6C-46 52 -30 100 0 106S46 52 46 6C41 26 32 32 20 32Q0 25 -20 32C-32 32 -41 26 -46 6Z" fill="#4a2d1c" />
        <path d="M12 30Q17 30 20 32C32 32 41 26 46 6C46 52 30 100 0 106C22 84 26 54 12 30Z" fill="#341e12" />
        <path d="M-11 45Q0 50 11 45" fill="none" stroke="#b5604a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-49 4C-58 -40 -40 -70 0 -71S58 -40 49 4C45 -10 43 -20 38 -32C16 -42 -16 -42 -38 -32C-43 -20 -45 -10 -49 4Z" fill="#3b2417" />
        <g fill="none" stroke="#1c1a1a" strokeWidth="4">
          <circle cx="-21" cy="5" r="16" />
          <circle cx="21" cy="5" r="16" />
          <path d="M-5 3Q0 -1 5 3M-37 2L-46 -2M37 2L46 -2" />
        </g>
        <g transform="translate(0 152)">
          <path d="M-26 86C-32 40 -18 10 -3 -10C0 -15 5 -13 5 -6C20 12 32 42 26 86Z" fill="#e6b08a" />
          <path d="M1 -4C6 20 6 50 3 86H26C32 42 20 12 5 -6Z" fill="#c0855f" opacity=".6" />
          <path d="M1 -4C5 24 5 50 2 84" fill="none" stroke="#c0855f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-96 104C-88 62 -56 44 -20 66V104ZM96 104C88 62 56 44 20 66V104Z" fill="#4b4f5c" />
        </g>
      </g>
    </Art>
  );
}
