// The Home page pictures, copied exactly from the design that was supplied.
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

// St. Anthony, St. Dymphna and St. Joan of Arc
export function HomeSceneArt({ viewBox = "0 0 390 340" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="homeSceneArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f6a55" />
          <stop offset="1" stopColor="#d9d29a" />
        </linearGradient>
        <radialGradient id="homeSceneArt-g">
          <stop offset="0" stopColor="#fff0b4" stopOpacity="0.9" />
          <stop offset=".35" stopColor="#fff0b4" stopOpacity="0.36" />
          <stop offset="1" stopColor="#fff0b4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="390" height="340" fill="url(#homeSceneArt-s)" />
      <path d="M195 150L715 158L706 246ZM195 150L681 335L660 383ZM195 150L611 462L552 528ZM195 150L479 585L434 612ZM195 150L348 647L262 666ZM195 150L169 669L117 664ZM195 150L27 642L-54 607ZM195 150L-131 555L-170 520ZM195 150L-230 449L-275 373ZM195 150L-307 286L-318 235ZM195 150L-325 142L-316 54ZM195 150L-291 -35L-270 -83ZM195 150L-221 -162L-162 -228ZM195 150L-89 -285L-44 -312ZM195 150L42 -347L128 -366ZM195 150L221 -369L273 -364ZM195 150L363 -342L444 -307ZM195 150L521 -255L560 -220ZM195 150L620 -149L665 -73ZM195 150L697 14L708 65Z" fill="#fff3c4" opacity="0.2" />
      <circle cx="195" cy="150" r="230" fill="url(#homeSceneArt-g)" />
      <path d="M0 170C70 146 130 172 200 166S330 136 390 154V340H0Z" fill="#7aa583" />
      <path d="M0 196C60 172 130 186 190 200S310 172 390 184V340H0Z" fill="#3f7f60" />
      <path d="M26 147.8C36.5 174.4 34.4 192 26 194C17.6 192 15.5 174.4 26 147.8Z" fill="#1f5240" />
      <path d="M46 163C53.5 182 52 194 46 196C40 194 38.5 182 46 163Z" fill="#1f5240" />
      <path d="M372 143.8C382.5 170.4 380.4 188 372 190C363.6 188 361.5 170.4 372 143.8Z" fill="#1f5240" />
      <path d="M354 159C361.5 178 360 190 354 192C348 190 346.5 178 354 159Z" fill="#1f5240" />
      <g transform="translate(30 82) scale(0.6)">
        <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
        <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#dfe5dc" />
      </g>
      <g transform="translate(98 150) scale(-0.43 0.43)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#7a5232" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#5c3b22" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#5c3b22" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M-62 92C-50 130 -24 150 0 152C24 150 50 130 62 92C44 76 26 74 0 74S-44 76 -62 92Z" fill="#69442a" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#bd845f" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#e3ad86" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#bd845f" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#e3ad86" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#bd845f" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#4a2a16" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#bd845f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 50 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-48 8C-58 -34 -44 -66 0 -68S58 -34 48 8C44 -8 42 -22 34 -34C16 -28 -16 -28 -34 -34C-42 -22 -44 -8 -48 8Z" fill="#4a2a16" />
        <path d="M-32 -50C-22 -66 22 -66 32 -50C16 -42 -16 -42 -32 -50Z" fill="#e3ad86" />
        <path d="M-20 82Q0 112 20 82L16 76H-16Z" fill="#4a2f1b" />
        <path d="M74 262C76 190 82 130 96 66" fill="none" stroke="#4e8a4a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M88 150C110 140 122 120 124 104C104 108 92 124 88 150Z" fill="#5a9a54" />
        <g transform="translate(98 56) rotate(10)">
          <path d="M0 18C-18 4 -22 -14 -18 -30L-7 -14 0 -34 7 -14 18 -30C22 -14 18 4 0 18Z" fill="#fffdf4" />
          <path d="M0 18C10 4 14 -12 18 -30C22 -14 18 4 0 18Z" fill="#dfe3d0" />
          <path d="M0 8V-12" fill="none" stroke="#e8b23c" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(74 92) rotate(-35)">
          <path d="M0 18C-18 4 -22 -14 -18 -30L-7 -14 0 -34 7 -14 18 -30C22 -14 18 4 0 18Z" fill="#fffdf4" />
          <path d="M0 18C10 4 14 -12 18 -30C22 -14 18 4 0 18Z" fill="#dfe3d0" />
          <path d="M0 8V-12" fill="none" stroke="#e8b23c" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(120 92) rotate(45)">
          <path d="M0 18C-18 4 -22 -14 -18 -30L-7 -14 0 -34 7 -14 18 -30C22 -14 18 4 0 18Z" fill="#fffdf4" />
          <path d="M0 18C10 4 14 -12 18 -30C22 -14 18 4 0 18Z" fill="#dfe3d0" />
          <path d="M0 8V-12" fill="none" stroke="#e8b23c" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <path d="M52 262C50 226 60 200 82 188C98 186 104 200 96 212C86 222 84 240 86 262Z" fill="#8a5f3c" />
        <ellipse cx="86" cy="196" rx="15" ry="13" fill="#e3ad86" />
      </g>
      <g transform="translate(292 150) scale(-0.43 0.43)">
        <path d="M-104 262V-120" fill="none" stroke="#7a4a24" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-104 -118C-150 -128 -176 -100 -222 -112L-204 -76 -224 -36C-180 -26 -150 -50 -104 -40Z" fill="#fffaf0" />
        <path d="M-104 -58C-150 -68 -180 -44 -224 -54L-224 -36C-180 -26 -150 -50 -104 -40Z" fill="#e4ddc8" />
        <path d="M-158 -104V-62M-174 -88H-142" fill="none" stroke="#d8a83a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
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
      </g>
      <g transform="translate(195 128) scale(0.52)">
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
      <path d="M0 220C80 206 150 220 220 218S340 206 390 214V340H0Z" fill="#1b352c" />
      <path d="M0 268C100 250 220 276 390 252V340H0Z" fill="#142a22" />
    </Art>
  );
}

// St. Francis Xavier
export function XavierArt({ viewBox = "0 0 390 220" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="xavierArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081f2a" />
          <stop offset="1" stopColor="#2a6660" />
        </linearGradient>
        <radialGradient id="xavierArt-g">
          <stop offset="0" stopColor="#fbdc94" stopOpacity="0.65" />
          <stop offset=".35" stopColor="#fbdc94" stopOpacity="0.26" />
          <stop offset="1" stopColor="#fbdc94" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="390" height="220" fill="url(#xavierArt-s)" />
      <circle cx="64" cy="65" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="187" cy="26" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="72" cy="51" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="145" cy="56" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="310" cy="27" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="17" cy="90" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="240" cy="11" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="194" cy="17" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="60" cy="75" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="177" cy="53" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="189" cy="23" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="338" cy="27" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="263" cy="74" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="386" cy="14" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="218" cy="40" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="346" cy="42" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="196" cy="34" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="104" cy="76" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="279" cy="89" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="27" cy="57" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="223" cy="34" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="70" cy="22" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="135" cy="57" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="40" cy="13" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="146" cy="64" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="350" cy="87" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="375" cy="56" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="197" cy="63" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="219" cy="44" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="188" cy="77" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="257" cy="11" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="154" cy="79" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="384" cy="69" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="98" cy="87" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="187" cy="86" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="344" cy="57" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="227" cy="78" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="208" cy="31" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="149" cy="18" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="103" cy="35" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="286" cy="90" r="170" fill="url(#xavierArt-g)" />
      <path d="M0 150C80 128 170 150 240 134S350 122 390 130V220H0Z" fill="#24584d" />
      <path d="M0 184C70 166 150 186 250 176S350 178 390 172V220H0Z" fill="#143d33" />
      <path d="M236 162C214 172 178 178 172 190S196 208 176 224" fill="none" stroke="#e6cf98" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(296 92) scale(0.62)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#2b2f3a" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#1a1d26" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#1a1d26" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M-24 74L0 110 24 74 30 84 4 128V262H-4V128L-30 84Z" fill="#3b404e" />
        <path d="M-22 76Q0 96 22 76L18 70H-18Z" fill="#fffaf0" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#b57d57" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#dba47c" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#b57d57" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#dba47c" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#b57d57" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#2a1810" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#b57d57" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 48.6 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-46 4C-46 48 -28 80 0 82S46 48 46 4C40 24 30 30 18 30Q0 24 -18 30C-30 30 -40 24 -46 4Z" fill="#2f1b12" />
        <path d="M-11 44Q0 50 11 44" fill="none" stroke="#b5604a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-50 6C-60 -48 -36 -76 4 -74C44 -76 60 -44 50 6C44 -10 42 -24 34 -34C14 -26 -10 -28 -26 -38C-38 -26 -44 -12 -50 6Z" fill="#2f1b12" />
        <path d="M100 262V-34" fill="none" stroke="#8a5a30" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M78 -8H122" fill="none" stroke="#8a5a30" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M97 262V-34" fill="none" stroke="#b07c48" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M60 262C56 220 66 186 90 172C112 172 116 192 106 206C96 220 96 240 100 262Z" fill="#3b404e" />
        <ellipse cx="99" cy="182" rx="17" ry="14" fill="#dba47c" />
        <path d="M90 176h18M89 184h19" fill="none" stroke="#b57d57" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Art>
  );
}

// Mother Teresa
export function TeresaArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="teresaArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b5d80" />
          <stop offset="1" stopColor="#8fb6c4" />
        </linearGradient>
        <radialGradient id="teresaArt-g">
          <stop offset="0" stopColor="#fff0c4" stopOpacity="0.7" />
          <stop offset=".35" stopColor="#fff0c4" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff0c4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#teresaArt-s)" />
      <path d="M200 190L820 199L809 304ZM200 190L771 431L744 487ZM200 190L669 596L594 669ZM200 190L483 742L426 767ZM200 190L298 802L194 810ZM200 190L62 794L2 778ZM200 190L-118 722L-203 661ZM200 190L-294 564L-329 513ZM200 190L-386 393L-412 291ZM200 190L-419 159L-413 97ZM200 190L-379 -31L-334 -126ZM200 190L-254 -232L-210 -275ZM200 190L-102 -352L-6 -395ZM200 190L123 -425L185 -430ZM200 190L317 -419L418 -390ZM200 190L536 -331L587 -295ZM200 190L681 -201L740 -114ZM200 190L792 7L808 67Z" fill="#fff3c4" opacity="0.16" />
      <circle cx="200" cy="200" r="260" fill="url(#teresaArt-g)" />
      <rect x="68" y="446" width="264" height="60" fill="#f7f3e8" />
      <g transform="translate(200 186) scale(1.02)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#f7f3e8" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#d9d6cc" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#d9d6cc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M0 -84C-60 -84 -78 -36 -74 16C-70 62 -84 94 -106 128C-70 150 -34 146 0 146S70 150 106 128C84 94 70 62 74 16C78 -36 60 -84 0 -84Z" fill="#fffdf6" />
        <path d="M34 -76C64 -60 78 -24 74 16C70 62 84 94 106 128C86 142 64 146 44 147C56 90 62 -20 34 -76Z" fill="#dedbd0" />
        <path d="M-68 68C-69 0 -68 -75 0 -73S69 0 68 68" fill="none" stroke="#2f5fa8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-68 76C-72 0 -71 -76 0 -76S72 0 68 76" fill="none" stroke="#2f5fa8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-68 81C-74 0 -72 -76 0 -78S74 0 68 81" fill="none" stroke="#2f5fa8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#b27c59" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#d9a47e" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#b27c59" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#d9a47e" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#b27c59" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#8a7a6c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#b27c59" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 52.1 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-40 22Q-34 34 -26 40M40 22Q34 34 26 40M-20 -36Q0 -42 20 -36M-14 -28Q0 -33 14 -28" fill="none" stroke="#b27c59" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-48 6C-52 -46 -26 -64 0 -64S52 -46 48 6C44 -24 28 -42 0 -44C-28 -42 -44 -24 -48 6Z" fill="#fffdf6" />
        <path d="M-46 -2C-46 -42 -24 -54 0 -54S46 -42 46 -2" fill="none" stroke="#2f5fa8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-84 150Q0 178 84 150M-90 162Q0 192 90 162" fill="none" stroke="#2f5fa8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="translate(0 156)">
          <path d="M-26 86C-32 40 -18 10 -3 -10C0 -15 5 -13 5 -6C20 12 32 42 26 86Z" fill="#d9a47e" />
          <path d="M1 -4C6 20 6 50 3 86H26C32 42 20 12 5 -6Z" fill="#b27c59" opacity=".6" />
          <path d="M1 -4C5 24 5 50 2 84" fill="none" stroke="#b27c59" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-96 104C-88 62 -56 44 -20 66V104ZM96 104C88 62 56 44 20 66V104Z" fill="#fffdf6" />
        </g>
      </g>
    </Art>
  );
}

// Padre Pio
export function PadrePioArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="padrePioArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c1a22" />
          <stop offset="1" stopColor="#5c3a26" />
        </linearGradient>
        <radialGradient id="padrePioArt-g">
          <stop offset="0" stopColor="#ffce78" stopOpacity="0.7" />
          <stop offset=".35" stopColor="#ffce78" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffce78" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#padrePioArt-s)" />
      <circle cx="168" cy="85" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="57" cy="52" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="257" cy="96" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="262" cy="22" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="159" cy="107" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="73" cy="104" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="298" cy="93" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="202" cy="92" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="155" cy="105" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="70" cy="88" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="242" cy="92" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="62" cy="89" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="321" cy="63" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="218" cy="15" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="130" cy="66" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="250" cy="93" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="247" cy="44" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="26" cy="82" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="347" cy="81" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="202" cy="114" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="282" cy="61" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="350" cy="16" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="265" cy="13" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="236" cy="53" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="319" cy="53" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="91" cy="110" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="200" cy="200" r="260" fill="url(#padrePioArt-g)" />
      <g transform="translate(200 176) scale(1.02)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#6e4527" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#4f2f19" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#4f2f19" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M-76 104C-70 60 -58 20 -54 -10L54 -10C58 20 70 60 76 104C50 140 24 152 0 154C-24 152 -50 140 -76 104Z" fill="#5c3820" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#b8805c" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#deaa84" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#b8805c" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#deaa84" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#b8805c" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#8d8478" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#b8805c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 43 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-40 22Q-34 34 -26 40M40 22Q34 34 26 40M-20 -36Q0 -42 20 -36M-14 -28Q0 -33 14 -28" fill="none" stroke="#b8805c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-46 0C-48 52 -34 104 0 112S48 52 46 0C42 22 32 30 20 30Q0 22 -20 30C-32 30 -42 22 -46 0Z" fill="#b9b0a4" />
        <path d="M10 28Q16 28 20 30C32 30 42 22 46 0C48 52 34 104 0 112C20 90 24 58 10 28Z" fill="#968c80" />
        <path d="M-13 42Q0 46 13 42" fill="none" stroke="#a8604c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-24 52Q-18 76 -8 92M20 54Q16 78 8 92M0 58V92" fill="none" stroke="#8d8478" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-50 4C-58 -40 -38 -68 0 -68S58 -40 50 4C46 -12 44 -24 38 -34C18 -44 -18 -44 -38 -34C-44 -24 -46 -12 -50 4Z" fill="#8d8478" />
        <g transform="translate(0 156)">
          <path d="M-26 86C-32 40 -18 10 -3 -10C0 -15 5 -13 5 -6C20 12 32 42 26 86Z" fill="#deaa84" />
          <path d="M1 -4C6 20 6 50 3 86H26C32 42 20 12 5 -6Z" fill="#b8805c" opacity=".6" />
          <path d="M1 -4C5 24 5 50 2 84" fill="none" stroke="#b8805c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-96 104C-88 62 -56 44 -20 66V104ZM96 104C88 62 56 44 20 66V104Z" fill="#7d5231" />
        </g>
        <path d="M-28 226C-30 206 -26 192 -20 180L22 180C27 192 30 206 28 226Z" fill="#4a2c18" />
        <circle cx="-9" cy="233" r="3.5" fill="#e8c46a" />
        <circle cx="-16" cy="243" r="3.5" fill="#e8c46a" />
        <circle cx="-27" cy="248" r="3.5" fill="#e8c46a" />
        <circle cx="-37" cy="247" r="3.5" fill="#e8c46a" />
        <circle cx="-47" cy="240" r="3.5" fill="#e8c46a" />
        <circle cx="-54" cy="229" r="3.5" fill="#e8c46a" />
        <circle cx="-56" cy="215" r="3.5" fill="#e8c46a" />
        <circle cx="-54" cy="201" r="3.5" fill="#e8c46a" />
        <circle cx="-48" cy="189" r="3.5" fill="#e8c46a" />
        <circle cx="-38" cy="182" r="3.5" fill="#e8c46a" />
        <circle cx="-28" cy="180" r="3.5" fill="#e8c46a" />
        <circle cx="-17" cy="184" r="3.5" fill="#e8c46a" />
        <path d="M-30 250v22M-38 257h16" fill="none" stroke="#e8c46a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle cx="40" cy="298" r="70" fill="url(#padrePioArt-g)" />
      <rect x="25" y="318" width="30" height="190" rx="5" fill="#fbf3da" />
      <rect x="46" y="318" width="9" height="190" rx="4" fill="#dcc994" />
      <path d="M40 272C55 292 54 313 40 314C26 313 25 292 40 272Z" fill="#f7a531" />
      <path d="M40 290C47 300 46 312 40 312C34 312 33 300 40 290Z" fill="#fff1b8" />
      <circle cx="362" cy="310" r="70" fill="url(#padrePioArt-g)" />
      <rect x="347" y="330" width="30" height="180" rx="5" fill="#fbf3da" />
      <rect x="368" y="330" width="9" height="180" rx="4" fill="#dcc994" />
      <path d="M362 284C377 304 376 325 362 326C348 325 347 304 362 284Z" fill="#f7a531" />
      <path d="M362 302C369 312 368 324 362 324C356 324 355 312 362 302Z" fill="#fff1b8" />
      <circle cx="84" cy="356" r="70" fill="url(#padrePioArt-g)" />
      <rect x="69" y="376" width="30" height="130" rx="5" fill="#fbf3da" />
      <rect x="90" y="376" width="9" height="130" rx="4" fill="#dcc994" />
      <path d="M84 330C99 350 98 371 84 372C70 371 69 350 84 330Z" fill="#f7a531" />
      <path d="M84 348C91 358 90 370 84 370C78 370 77 358 84 348Z" fill="#fff1b8" />
      <circle cx="322" cy="364" r="70" fill="url(#padrePioArt-g)" />
      <rect x="307" y="384" width="30" height="120" rx="5" fill="#fbf3da" />
      <rect x="328" y="384" width="9" height="120" rx="4" fill="#dcc994" />
      <path d="M322 338C337 358 336 379 322 380C308 379 307 358 322 338Z" fill="#f7a531" />
      <path d="M322 356C329 366 328 378 322 378C316 378 315 366 322 356Z" fill="#fff1b8" />
    </Art>
  );
}

// St. Catherine of Alexandria
export function CatherineArt({ viewBox = "0 0 390 200" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="catherineArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1420" />
          <stop offset="1" stopColor="#8a4a3a" />
        </linearGradient>
        <radialGradient id="catherineArt-g">
          <stop offset="0" stopColor="#fbdc94" stopOpacity="0.6" />
          <stop offset=".35" stopColor="#fbdc94" stopOpacity="0.24" />
          <stop offset="1" stopColor="#fbdc94" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="390" height="200" fill="url(#catherineArt-s)" />
      <path d="M292 86L752 93L744 171ZM292 86L716 265L696 306ZM292 86L640 387L584 441ZM292 86L502 495L460 514ZM292 86L365 540L287 546ZM292 86L190 534L145 522ZM292 86L56 481L-7 435ZM292 86L-75 364L-101 326ZM292 86L-143 237L-162 161ZM292 86L-167 63L-163 17ZM292 86L-138 -78L-104 -148ZM292 86L-45 -227L-12 -259ZM292 86L68 -316L139 -348ZM292 86L235 -370L281 -374ZM292 86L379 -366L454 -345ZM292 86L542 -300L579 -274ZM292 86L649 -204L693 -140ZM292 86L732 -50L743 -5Z" fill="#f8e9b8" opacity="0.12" />
      <circle cx="292" cy="86" r="170" fill="url(#catherineArt-g)" />
      <path d="M0 156C90 134 170 154 250 144S350 134 390 138V200H0Z" fill="#4a1d22" />
      <g transform="translate(290 88) scale(0.6)">
        <g transform="translate(-112 158)">
          <circle r="92" fill="none" stroke="#7a4a24" strokeWidth="16" />
          <circle r="92" fill="none" stroke="#a06a38" strokeWidth="5" />
          <circle r="17" fill="#7a4a24" />
          <path d="M0 0L86 0M0 0L61 61M0 0L0 86M0 0L-61 61M0 0L-86 0M0 0L-61 -61M0 0L-0 -86M0 0L61 -61" fill="none" stroke="#7a4a24" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(0) translate(0 -99)" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(30) translate(0 -99)" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(60) translate(0 -99)" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(90) translate(0 -99)" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(120) translate(0 -99)" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(150) translate(0 -99)" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(180) translate(0 -99)" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(210) translate(0 -99)" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(240) translate(0 -99)" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(270) translate(0 -99)" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(300) translate(0 -99)" />
          <path d="M-8 0L0 -24 8 0Z" fill="#c3ccd0" transform="rotate(330) translate(0 -99)" />
        </g>
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M0 -84C-62 -84 -74 -34 -68 20C-64 70 -80 110 -74 158H74C80 110 64 70 68 20C74 -34 62 -84 0 -84Z" fill="#7c3a1a" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#b23a2c" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#87261d" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#87261d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M-130 262C-128 170 -96 118 -44 88C-70 140 -80 200 -78 262ZM130 262C128 170 96 118 44 88C70 140 80 200 78 262Z" fill="#2f5a86" />
        <path d="M-34 84Q0 122 34 84L28 74H-28Z" fill="#ecbb97" />
        <path d="M-36 86Q0 128 36 86" fill="none" stroke="#f3c64f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#cb926d" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#ecbb97" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#cb926d" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#ecbb97" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#cb926d" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#7c3a1a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#cb926d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 50 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-52 40C-60 -50 -30 -72 0 -72S60 -50 52 40C46 10 44 -10 30 -34C12 -46 -12 -46 -30 -34C-44 -10 -46 10 -52 40Z" fill="#94481f" />
        <path d="M-46 -62L-52 -104 -26 -86 0 -116 26 -86 52 -104 46 -62Q0 -78 -46 -62Z" fill="#f3c64f" />
        <path d="M-46 -62Q0 -78 46 -62L45 -53Q0 -69 -45 -53Z" fill="#d1962a" />
        <circle cx="0" cy="-92" r="6" fill="#2f5fa8" />
        <g transform="translate(0 150)">
          <path d="M-26 86C-32 40 -18 10 -3 -10C0 -15 5 -13 5 -6C20 12 32 42 26 86Z" fill="#ecbb97" />
          <path d="M1 -4C6 20 6 50 3 86H26C32 42 20 12 5 -6Z" fill="#cb926d" opacity=".6" />
          <path d="M1 -4C5 24 5 50 2 84" fill="none" stroke="#cb926d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-96 104C-88 62 -56 44 -20 66V104ZM96 104C88 62 56 44 20 66V104Z" fill="#c4493a" />
        </g>
      </g>
    </Art>
  );
}

// St. Monica
export function SadArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="sadArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#123f49" />
          <stop offset="0.8" stopColor="#3a7777" />
        </linearGradient>
        <radialGradient id="sadArt-g">
          <stop offset="0" stopColor="#cfe9e4" stopOpacity="0.35" />
          <stop offset=".35" stopColor="#cfe9e4" stopOpacity="0.14" />
          <stop offset="1" stopColor="#cfe9e4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#sadArt-s)" />
      <path d="M200 190L820 199L809 304ZM200 190L744 487L712 539ZM200 190L579 680L491 738ZM200 190L308 801L246 808ZM200 190L53 792L-47 759ZM200 190L-210 655L-255 612ZM200 190L-363 451L-399 352ZM200 190L-419 159L-413 97ZM200 190L-355 -87L-300 -177ZM200 190L-162 -313L-110 -347ZM200 190L71 -416L176 -430ZM200 190L368 -407L427 -387ZM200 190L594 -289L669 -215ZM200 190L771 -51L793 7Z" fill="#dff0e6" opacity="0.06" />
      <circle cx="200" cy="200" r="250" fill="url(#sadArt-g)" />
      <path d="M0 330C70 280 130 290 200 318S330 330 400 270V500H0Z" fill="#2d6666" />
      <path d="M0 372C90 330 160 372 230 384S350 372 400 346V500H0Z" fill="#1f5052" />
      <path d="M0 428C80 396 150 408 220 424S340 440 400 412V500H0Z" fill="#17403f" />
      <path d="M364 223l-7 27" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.59" />
      <path d="M394 389l-6 22" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
      <path d="M365 201l-6 22" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
      <path d="M384 337l-5 19" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.49" />
      <path d="M70 169l-7 27" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
      <path d="M316 102l-5 20" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.46" />
      <path d="M311 249l-5 21" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.66" />
      <path d="M80 82l-4 17" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.71" />
      <path d="M345 129l-5 18" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.64" />
      <path d="M351 260l-5 21" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.74" />
      <path d="M311 189l-6 25" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <path d="M311 306l-7 26" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.73" />
      <path d="M388 71l-4 17" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.62" />
      <path d="M350 382l-5 21" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.56" />
      <path d="M375 67l-5 21" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.71" />
      <path d="M33 371l-5 20" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.78" />
      <path d="M325 343l-5 21" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.71" />
      <path d="M84 349l-6 24" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.67" />
      <path d="M318 348l-4 17" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <path d="M78 82l-6 24" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.35" />
      <path d="M355 62l-7 27" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.54" />
      <path d="M83 215l-6 25" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.61" />
      <path d="M24 174l-4 17" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
      <path d="M48 317l-7 26" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.36" />
      <path d="M384 171l-4 18" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      <path d="M353 152l-7 26" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.59" />
      <path d="M76 201l-4 18" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.71" />
      <path d="M52 62l-4 16" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.42" />
      <path d="M22 164l-7 26" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.35" />
      <path d="M343 386l-5 19" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.69" />
      <path d="M30 178l-4 17" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.79" />
      <path d="M392 142l-5 21" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.73" />
      <path d="M62 328l-5 21" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.74" />
      <path d="M13 325l-7 26" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.72" />
      <path d="M30 96c-22 0-34-14-34-30 0-18 14-30 32-28 5-24 26-38 50-36 22 1 38 14 44 34 26-6 46 10 46 32 0 18-14 28-32 28Z" fill="#87aaa7" />
      <path d="M282 74c-16 0-26-10-26-23s11-22 25-21c4-17 19-27 37-26 16 1 28 11 32 25 19-4 34 8 34 23s-10 22-24 22Z" fill="#6d9492" />
      <g transform="translate(200 190) scale(0.96)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#33425e" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#222d44" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#222d44" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M0 -84C-62 -84 -80 -36 -76 16C-72 62 -86 96 -108 132C-70 154 -34 148 0 148S70 154 108 132C86 96 72 62 76 16C80 -36 62 -84 0 -84Z" fill="#3d4f70" />
        <path d="M34 -76C66 -60 80 -24 76 16C72 62 86 96 108 132C88 146 64 149 44 149C56 90 62 -20 34 -76Z" fill="#28344e" />
        <path d="M0 -64C-52 -64 -58 -20 -56 20C-54 60 -50 90 -36 108Q0 126 36 108C50 90 54 60 56 20C58 -20 52 -64 0 -64Z" fill="#fbf6ea" />
        <path d="M22 -60C52 -48 58 -14 56 20C54 60 50 90 36 108Q24 114 12 116C40 80 44 0 22 -60Z" fill="#d8d2c2" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#d9a47e" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#b27c59" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#d9a47e" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#b27c59" opacity=".55" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#b27c59" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-32 6Q-21 14 -10 5M10 5Q21 14 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-35 -9Q-24 -17 -10 -23M10 -23Q24 -17 35 -9" fill="none" stroke="#5a3a28" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-11 48Q0 41 11 48" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-24 16c-6 9 -6 15 0 15s6 -6 0 -15Z" fill="#9fd3e6" />
        <path d="M23 24c-6 9 -6 15 0 15s6 -6 0 -15Z" fill="#9fd3e6" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-48 2C-52 -46 -26 -62 0 -62S52 -46 48 2C42 -22 26 -36 0 -40C-26 -36 -42 -22 -48 2Z" fill="#fbf6ea" />
        <g transform="translate(0 152)">
          <path d="M-26 86C-32 40 -18 10 -3 -10C0 -15 5 -13 5 -6C20 12 32 42 26 86Z" fill="#d9a47e" />
          <path d="M1 -4C6 20 6 50 3 86H26C32 42 20 12 5 -6Z" fill="#b27c59" opacity=".6" />
          <path d="M1 -4C5 24 5 50 2 84" fill="none" stroke="#b27c59" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-96 104C-88 62 -56 44 -20 66V104ZM96 104C88 62 56 44 20 66V104Z" fill="#4a5e84" />
        </g>
      </g>
      <path d="M0 446C100 430 280 434 400 450V500H0Z" fill="#102e2f" />
    </Art>
  );
}

// St. Dymphna
export function AnxiousArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="anxiousArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f9f7a" />
          <stop offset="0.8" stopColor="#8fcba6" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#anxiousArt-s)" />
      <path d="M0 300C80 260 140 300 210 280S340 290 400 250V500H0Z" fill="#3f8c69" />
      <path d="M0 380C90 350 160 390 230 380S350 380 400 350V500H0Z" fill="#24664a" />
      <path d="M-10 70H74a26 26 0 1 0-26-26M410 96H320a24 24 0 1 1 24-24M-10 250H60a20 20 0 1 1-20 20M410 290H338" fill="none" stroke="#eef8ee" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity=".8" />
      <path d="M52 170q12-14 28-5q-10 17-28 5Z" fill="#f0dca7" transform="rotate(20 52 170)" />
      <path d="M352 186q12-14 28-5q-10 17-28 5Z" fill="#f0dca7" transform="rotate(-30 352 186)" />
      <path d="M30 330q12-14 28-5q-10 17-28 5Z" fill="#f0dca7" transform="rotate(50 30 330)" />
      <path d="M372 340q12-14 28-5q-10 17-28 5Z" fill="#f0dca7" transform="rotate(10 372 340)" />
      <path d="M330 30q12-14 28-5q-10 17-28 5Z" fill="#f0dca7" transform="rotate(30 330 30)" />
      <g transform="translate(200 190) scale(0.96)">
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
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#c68d69" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 4Q-21 -8 -8 4Q-21 13 -34 4Z" fill="#fffaf0" />
        <circle cx="-21" cy="3" r="5.5" fill="#3a2015" />
        <path d="M-34 4Q-21 -8 -8 4" fill="none" stroke="#3a2015" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 4Q21 -8 34 4Q21 13 8 4Z" fill="#fffaf0" />
        <circle cx="21" cy="3" r="5.5" fill="#3a2015" />
        <path d="M8 4Q21 -8 34 4" fill="none" stroke="#3a2015" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-36 -14Q-24 -24 -10 -25M10 -25Q24 -24 36 -14" fill="none" stroke="#7a4320" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-11 46q5.5 -6 11 0t11 0" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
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
      <path d="M0 446C100 430 280 434 400 450V500H0Z" fill="#0e3125" />
    </Art>
  );
}

// St. Jerome
export function AngryArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="angryArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a1508" />
          <stop offset="0.8" stopColor="#a8481a" />
        </linearGradient>
        <radialGradient id="angryArt-g">
          <stop offset="0" stopColor="#ff9d3a" stopOpacity="0.7" />
          <stop offset=".35" stopColor="#ff9d3a" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ff9d3a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#angryArt-s)" />
      <circle cx="200" cy="240" r="250" fill="url(#angryArt-g)" />
      <path d="M14 470C-20 350 40 300 36 200C70 226 82 256 84 280C108 214 86 130 140 40C150 90 190 110 204 150C222 120 224 90 216 60C280 110 300 170 312 240C330 220 336 196 334 170C384 250 420 350 380 470Z" fill="#d8431f" />
      <path d="M56 470C36 370 84 330 88 270C110 290 116 306 118 326C136 260 130 180 172 110C178 160 224 190 234 260C248 246 250 230 250 212C300 270 350 370 330 470Z" fill="#f58a2a" />
      <g transform="translate(200 190) scale(0.96)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#b5342a" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#85211b" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#85211b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M-80 118C-60 90 -44 76 -30 72H30C44 76 60 90 80 118C52 146 26 154 0 154S-52 146 -80 118Z" fill="#cf4a3a" />
        <path d="M30 72C44 76 60 90 80 118C64 136 44 146 24 151C44 130 44 96 18 76Z" fill="#9c2a21" />
        <path d="M-50 -2C-62 20 -60 44 -50 56L-38 30ZM50 -2C62 20 60 44 50 56L38 30Z" fill="#d9d4c8" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#b67e5a" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#dba680" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#b67e5a" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#dba680" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#b67e5a" opacity=".55" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#b67e5a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 4Q-21 -8 -8 4Q-21 13 -34 4Z" fill="#fffaf0" />
        <circle cx="-21" cy="4" r="5.5" fill="#3a2015" />
        <path d="M-34 4Q-21 -8 -8 4" fill="none" stroke="#3a2015" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 4Q21 -8 34 4Q21 13 8 4Z" fill="#fffaf0" />
        <circle cx="21" cy="4" r="5.5" fill="#3a2015" />
        <path d="M8 4Q21 -8 34 4" fill="none" stroke="#3a2015" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-36 -20L-9 -7M36 -20L9 -7" fill="none" stroke="#d9d4c8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-3 -22v9M4 -22v9" fill="none" stroke="#b67e5a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-13 48Q0 39 13 48" fill="none" stroke="#a8503c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-20 -36Q0 -42 20 -36M-14 -28Q0 -33 14 -28" fill="none" stroke="#b67e5a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-46 2C-54 60 -40 120 0 142S54 60 46 2C42 24 32 32 20 32Q0 24 -20 32C-32 32 -42 24 -46 2Z" fill="#eeeae0" />
        <path d="M12 30Q18 30 22 32C34 32 42 24 46 2C54 60 40 120 0 142C24 108 26 64 12 30Z" fill="#c9c4b6" />
        <path d="M-13 49Q0 40 13 49" fill="none" stroke="#a8503c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-26 58Q-20 90 -8 118M24 60Q18 92 8 118M0 64V122" fill="none" stroke="#c9c4b6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-48 6C-60 -10 -58 -30 -46 -38C-42 -26 -44 -10 -48 6ZM48 6C60 -10 58 -30 46 -38C42 -26 44 -10 48 6Z" fill="#eeeae0" />
      </g>
      <g transform="translate(322 384) scale(0.98)">
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#c87428" transform="rotate(0)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#a85a1e" transform="rotate(20)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#c87428" transform="rotate(40)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#a85a1e" transform="rotate(60)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#c87428" transform="rotate(80)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#a85a1e" transform="rotate(100)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#c87428" transform="rotate(120)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#a85a1e" transform="rotate(140)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#c87428" transform="rotate(160)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#a85a1e" transform="rotate(180)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#c87428" transform="rotate(200)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#a85a1e" transform="rotate(220)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#c87428" transform="rotate(240)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#a85a1e" transform="rotate(260)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#c87428" transform="rotate(280)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#a85a1e" transform="rotate(300)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#c87428" transform="rotate(320)" />
        <path d="M-13 0C-16 -40 -6 -62 0 -74C6 -62 16 -40 13 0Z" fill="#a85a1e" transform="rotate(340)" />
        <ellipse cx="-34" cy="-34" rx="12" ry="12" fill="#d99a4a" />
        <ellipse cx="34" cy="-34" rx="12" ry="12" fill="#d99a4a" />
        <path d="M-40 -10C-40 -46 40 -46 40 -10C40 24 24 46 0 46S-40 24 -40 -10Z" fill="#eab766" />
        <ellipse cx="-11" cy="20" rx="15" ry="12" fill="#f8dca2" />
        <ellipse cx="11" cy="20" rx="15" ry="12" fill="#f8dca2" />
        <path d="M-9 6H9L0 16Z" fill="#5a2c12" />
        <path d="M0 16V24M0 24Q-8 32 -16 27M0 24Q8 32 16 27" fill="none" stroke="#5a2c12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-17" cy="-8" r="4.5" fill="#3a2015" />
        <circle cx="17" cy="-8" r="4.5" fill="#3a2015" />
        <path d="M-26 -20L-10 -15M26 -20L10 -15" fill="none" stroke="#8a4a1a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M0 444C100 428 280 432 400 448V500H0Z" fill="#3a1006" />
    </Art>
  );
}

// St. Francis of Assisi
export function GratefulArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="gratefulArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0a92c" />
          <stop offset="0.7" stopColor="#fbd985" />
        </linearGradient>
        <radialGradient id="gratefulArt-g">
          <stop offset="0" stopColor="#fffbe0" stopOpacity="0.8" />
          <stop offset=".35" stopColor="#fffbe0" stopOpacity="0.32" />
          <stop offset="1" stopColor="#fffbe0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#gratefulArt-s)" />
      <path d="M200 190L820 199L809 304ZM200 190L771 431L744 487ZM200 190L669 596L594 669ZM200 190L483 742L426 767ZM200 190L298 802L194 810ZM200 190L62 794L2 778ZM200 190L-118 722L-203 661ZM200 190L-294 564L-329 513ZM200 190L-386 393L-412 291ZM200 190L-419 159L-413 97ZM200 190L-379 -31L-334 -126ZM200 190L-254 -232L-210 -275ZM200 190L-102 -352L-6 -395ZM200 190L123 -425L185 -430ZM200 190L317 -419L418 -390ZM200 190L536 -331L587 -295ZM200 190L681 -201L740 -114ZM200 190L792 7L808 67Z" fill="#fff8d8" opacity="0.3" />
      <circle cx="200" cy="190" r="250" fill="url(#gratefulArt-g)" />
      <path d="M0 330C70 280 130 290 200 318S330 330 400 270V500H0Z" fill="#e0a53c" />
      <path d="M0 372C90 330 160 372 230 384S350 372 400 346V500H0Z" fill="#8f9139" />
      <path d="M0 428C80 396 150 408 220 424S340 440 400 412V500H0Z" fill="#3d5a2a" />
      <g transform="translate(200 190) scale(0.96)">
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
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#b98059" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-32 8Q-21 -5 -10 8M10 8Q21 -5 32 8" fill="none" stroke="#3a2015" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -14Q-22 -23 -9 -16M9 -16Q22 -23 34 -14" fill="none" stroke="#3d2414" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-17 38Q0 44 17 38Q13 58 0 58T-17 38Z" fill="#fff" />
        <path d="M-17 38Q0 44 17 38" fill="none" stroke="#a8503c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-46 8C-46 48 -26 78 0 80S46 48 46 8C42 26 34 34 22 34L18 38Q0 34 -18 38L-22 34C-34 34 -42 26 -46 8Z" fill="#4a2c18" />
        <path d="M-17 38Q0 44 17 38Q13 58 0 58T-17 38Z" fill="#fff" />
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
      <g transform="translate(52 96) scale(1.05 1.05)">
        <path d="M-30 6L-52 -4 -46 12C-34 28 -8 30 10 18C22 10 26 0 26 -8L36 -10 26 -16C20 -28 2 -26 -4 -14C-10 -2 -20 6 -30 6Z" fill="#5d86a8" />
        <path d="M-20 8C-10 18 6 14 8 0C-2 -4 -14 0 -20 8Z" fill="#3f6788" />
        <circle cx="15" cy="-14" r="2.5" fill="#2a1a10" />
        <path d="M25 -14L38 -10 25 -7Z" fill="#e8a23c" />
        <path d="M-4 24v10M6 22v10" fill="none" stroke="#8a5a30" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(350 120) scale(-0.95 0.95)">
        <path d="M-30 6L-52 -4 -46 12C-34 28 -8 30 10 18C22 10 26 0 26 -8L36 -10 26 -16C20 -28 2 -26 -4 -14C-10 -2 -20 6 -30 6Z" fill="#c8623f" />
        <path d="M-20 8C-10 18 6 14 8 0C-2 -4 -14 0 -20 8Z" fill="#9c4527" />
        <circle cx="15" cy="-14" r="2.5" fill="#2a1a10" />
        <path d="M25 -14L38 -10 25 -7Z" fill="#e8a23c" />
        <path d="M-4 24v10M6 22v10" fill="none" stroke="#8a5a30" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(300 318) scale(-0.9 0.9)">
        <path d="M-30 6L-52 -4 -46 12C-34 28 -8 30 10 18C22 10 26 0 26 -8L36 -10 26 -16C20 -28 2 -26 -4 -14C-10 -2 -20 6 -30 6Z" fill="#fffaf0" />
        <path d="M-20 8C-10 18 6 14 8 0C-2 -4 -14 0 -20 8Z" fill="#d8d3c4" />
        <circle cx="15" cy="-14" r="2.5" fill="#2a1a10" />
        <path d="M25 -14L38 -10 25 -7Z" fill="#e8a23c" />
        <path d="M-4 24v10M6 22v10" fill="none" stroke="#8a5a30" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M0 456C100 440 280 444 400 460V500H0Z" fill="#24401f" />
      <g transform="translate(40 418) scale(1.2)">
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(0)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(45)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(90)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(135)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(180)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(225)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(270)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(315)" />
        <circle r="10" fill="#6b3a16" />
      </g>
      <g transform="translate(92 444) scale(0.95)">
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#fff6e0" transform="rotate(0)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#fff6e0" transform="rotate(45)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#fff6e0" transform="rotate(90)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#fff6e0" transform="rotate(135)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#fff6e0" transform="rotate(180)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#fff6e0" transform="rotate(225)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#fff6e0" transform="rotate(270)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#fff6e0" transform="rotate(315)" />
        <circle r="10" fill="#e09a20" />
      </g>
      <g transform="translate(362 414) scale(1.2)">
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(0)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(45)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(90)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(135)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(180)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(225)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(270)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#f6b92a" transform="rotate(315)" />
        <circle r="10" fill="#6b3a16" />
      </g>
      <g transform="translate(308 444) scale(0.95)">
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#e8745a" transform="rotate(0)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#e8745a" transform="rotate(45)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#e8745a" transform="rotate(90)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#e8745a" transform="rotate(135)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#e8745a" transform="rotate(180)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#e8745a" transform="rotate(225)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#e8745a" transform="rotate(270)" />
        <ellipse cx="0" cy="-17" rx="9" ry="16" fill="#e8745a" transform="rotate(315)" />
        <circle r="10" fill="#ffe08a" />
      </g>
    </Art>
  );
}

// St. Augustine
export function FarFromGodArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="farFromGodArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#071f24" />
          <stop offset="0.75" stopColor="#2a6a62" />
        </linearGradient>
        <radialGradient id="farFromGodArt-g">
          <stop offset="0" stopColor="#fae7ae" stopOpacity="0.5" />
          <stop offset=".35" stopColor="#fae7ae" stopOpacity="0.2" />
          <stop offset="1" stopColor="#fae7ae" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#farFromGodArt-s)" />
      <circle cx="343" cy="186" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="154" cy="86" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="235" cy="186" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="178" cy="109" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="307" cy="48" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="41" cy="55" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="365" cy="218" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="39" cy="42" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="362" cy="239" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="37" cy="228" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="212" cy="104" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="316" cy="259" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="203" cy="86" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="173" cy="158" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="166" cy="12" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="121" cy="216" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="322" cy="57" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="329" cy="70" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="348" cy="243" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="48" cy="16" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="219" cy="79" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="248" cy="216" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="105" cy="15" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="315" cy="235" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="115" cy="216" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="128" cy="35" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="142" cy="72" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="238" cy="142" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="337" cy="31" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="32" cy="117" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="72" cy="250" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="53" cy="53" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="121" cy="83" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="236" cy="87" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="166" cy="192" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="347" cy="242" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="165" cy="50" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="237" cy="116" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="256" cy="199" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="253" cy="56" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="289" cy="251" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="302" cy="95" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="286" cy="224" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="27" cy="15" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="220" cy="109" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="259" cy="162" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="298" cy="244" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="350" cy="195" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="321" cy="100" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="359" cy="237" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="200" cy="190" r="240" fill="url(#farFromGodArt-g)" />
      <path d="M0 330C70 280 130 290 200 318S330 330 400 270V500H0Z" fill="#215a50" />
      <path d="M0 372C90 330 160 372 230 384S350 372 400 346V500H0Z" fill="#1a4a41" />
      <path d="M0 428C80 396 150 408 220 424S340 440 400 412V500H0Z" fill="#123a32" />
      <g transform="translate(346 300) scale(0.5)">
        <path d="M-56 -44H6V0H-56Z" fill="#eadfc4" />
        <path d="M-64 -42L-50 -66H2L12 -42Z" fill="#a5522e" />
        <path d="M-16 -84H16V0H-16Z" fill="#fbf3da" />
        <path d="M-22 -82L0 -120 22 -82Z" fill="#c0643a" />
        <path d="M0 -120V-140M-7 -133H7" fill="none" stroke="#f0dca7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-8 0v-20a8 8 0 0 1 16 0v20Z" fill="#6b3a16" />
        <path d="M-5 -54v-10a5 5 0 0 1 10 0v10Z" fill="#ffcf5c" />
        <path d="M-48 -16v-12a5 5 0 0 1 10 0v12ZM-31 -16v-12a5 5 0 0 1 10 0v12Z" fill="#ffcf5c" />
      </g>
      <path d="M346 300C356 330 300 340 330 380S360 420 330 470" fill="none" stroke="#e6cf98" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 40q4 30 28 34q-24 4-28 34q-4-30-28-34q24-4 28-34Z" fill="#fbeecb" />
      <g transform="translate(200 190) scale(0.96)">
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-130 262C-128 156 -84 112 -30 72H30C84 112 128 156 130 262Z" fill="#22242c" />
        <path d="M30 72C84 112 128 156 130 262H58C66 184 58 128 18 86Z" fill="#14151b" />
        <path d="M-76 262C-80 216 -72 180 -58 154M-46 262C-48 230 -44 206 -38 188" fill="none" stroke="#14151b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
        <path d="M-130 262C-128 164 -92 116 -36 86L-14 262ZM130 262C128 164 92 116 36 86L14 262Z" fill="#c9962f" />
        <path d="M130 262C128 164 92 116 36 86L58 262Z" fill="#a37420" />
        <path d="M-38 90L-16 262M38 90L16 262" fill="none" stroke="#f3d27a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-54 -34L-46 -86Q-30 -118 0 -146Q30 -118 46 -86L54 -34Q0 -54 -54 -34Z" fill="#fbf3da" />
        <path d="M12 -136Q34 -112 46 -86L54 -34Q38 -41 20 -44C34 -80 28 -110 12 -136Z" fill="#ded3b0" />
        <path d="M-54 -34Q0 -54 54 -34L52 -48Q0 -68 -52 -48Z" fill="#d9a32f" />
        <path d="M0 -120V-72M-15 -100H15" fill="none" stroke="#d9a32f" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#80512f" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#a9734c" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#80512f" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#a9734c" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#80512f" opacity=".55" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#80512f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-32 8Q-21 15 -10 8M10 8Q21 15 32 8" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-35 -10Q-24 -17 -10 -20M10 -20Q24 -17 35 -10" fill="none" stroke="#2a1810" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-10 45H10" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-46 4C-46 50 -28 84 0 86S46 50 46 4C41 26 32 32 20 32Q0 26 -20 32C-32 32 -41 26 -46 4Z" fill="#2a1810" />
        <path d="M-10 46H10" fill="none" stroke="#a8604c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 118C16 134 22 150 14 164C22 160 26 154 27 148C36 166 22 182 0 182S-36 166 -27 148C-26 154 -22 160 -14 164C-22 150 -10 138 0 118Z" fill="#f7a531" />
        <path d="M0 238C-38 210 -40 176 -18 174Q-4 174 0 186Q4 174 18 174C40 176 38 210 0 238Z" fill="#d8402c" />
        <path d="M0 238C22 222 30 200 28 184C38 200 28 220 0 238Z" fill="#a92a1c" />
        <path d="M-80 262C-74 226 -52 214 -30 222C-16 228 -12 240 -14 262ZM80 262C74 226 52 214 30 222C16 228 12 240 14 262Z" fill="#a9734c" />
      </g>
      <path d="M0 452C100 436 280 440 400 456V500H0Z" fill="#0b2a2c" />
    </Art>
  );
}

// St. Michael
export function TemptedArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="temptedArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3c4a18" />
          <stop offset="0.8" stopColor="#a9a04c" />
        </linearGradient>
        <radialGradient id="temptedArt-g">
          <stop offset="0" stopColor="#fff0b0" stopOpacity="0.6" />
          <stop offset=".35" stopColor="#fff0b0" stopOpacity="0.24" />
          <stop offset="1" stopColor="#fff0b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#temptedArt-s)" />
      <path d="M200 190L820 199L809 304ZM200 190L771 431L744 487ZM200 190L669 596L594 669ZM200 190L483 742L426 767ZM200 190L298 802L194 810ZM200 190L62 794L2 778ZM200 190L-118 722L-203 661ZM200 190L-294 564L-329 513ZM200 190L-386 393L-412 291ZM200 190L-419 159L-413 97ZM200 190L-379 -31L-334 -126ZM200 190L-254 -232L-210 -275ZM200 190L-102 -352L-6 -395ZM200 190L123 -425L185 -430ZM200 190L317 -419L418 -390ZM200 190L536 -331L587 -295ZM200 190L681 -201L740 -114ZM200 190L792 7L808 67Z" fill="#fff0b8" opacity="0.16" />
      <circle cx="200" cy="190" r="250" fill="url(#temptedArt-g)" />
      <path d="M0 400C90 370 160 400 230 396S350 380 400 370V500H0Z" fill="#2f3a14" />
      <g transform="translate(200 190) scale(0.96)">
        <g transform="scale(-1 1)">
          <path d="M40 112C70 40 130 -40 188 -92C196 -40 190 20 170 66C186 60 188 90 164 112C174 112 170 140 146 154C150 164 130 186 96 190Z" fill="#f6f1e4" />
          <path d="M52 116C86 70 140 10 176 -30C176 10 168 44 152 72ZM64 136C100 110 136 86 158 78C156 96 146 112 134 122ZM76 158C104 146 128 136 146 128C142 144 130 154 118 160Z" fill="#d5d9da" />
        </g>
        <path d="M40 112C70 40 130 -40 188 -92C196 -40 190 20 170 66C186 60 188 90 164 112C174 112 170 140 146 154C150 164 130 186 96 190Z" fill="#f6f1e4" />
        <path d="M52 116C86 70 140 10 176 -30C176 10 168 44 152 72ZM64 136C100 110 136 86 158 78C156 96 146 112 134 122ZM76 158C104 146 128 136 146 128C142 144 130 154 118 160Z" fill="#d5d9da" />
        <path d="M111 0L118 0M109 22L126 25M103 42L109 45M92 62L106 71M78 78L83 83M62 92L71 106M42 103L45 109M22 109L25 126M0 111L0 118M-22 109L-25 126M-42 103L-45 109M-62 92L-71 106M-78 78L-83 83M-92 62L-106 71M-103 42L-109 45M-109 22L-126 25M-111 0L-118 0M-109 -22L-126 -25M-103 -42L-109 -45M-92 -62L-106 -71M-78 -78L-83 -83M-62 -92L-71 -106M-42 -103L-45 -109M-22 -109L-25 -126M-0 -111L-0 -118M22 -109L25 -126M42 -103L45 -109M62 -92L71 -106M78 -78L83 -83M92 -62L106 -71M103 -42L109 -45M109 -22L126 -25" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="104" fill="#e2aa36" />
        <circle r="96" fill="#fbe7a8" />
        <circle r="84" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-128 262C-124 170 -92 120 -40 88H40C92 120 124 170 128 262Z" fill="#b5342a" />
        <path d="M-86 262C-84 180 -66 118 -34 82H34C66 118 84 180 86 262Z" fill="#e0b04a" />
        <path d="M34 82C66 118 84 180 86 262H40C56 190 48 130 16 88Z" fill="#b98526" />
        <path d="M0 100V262M-44 160Q0 184 44 160M-52 210Q0 232 52 210" fill="none" stroke="#9c6c1c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 78H34L42 104Q0 126 -42 104Z" fill="#f3d27a" />
        <circle cx="-46" cy="-6" r="17" fill="#c98a2c" />
        <circle cx="-50" cy="20" r="15" fill="#c98a2c" />
        <circle cx="46" cy="-6" r="17" fill="#a86c1c" />
        <circle cx="50" cy="20" r="15" fill="#a86c1c" />
        <circle cx="-44" cy="40" r="12" fill="#c98a2c" />
        <circle cx="44" cy="40" r="12" fill="#a86c1c" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#cb926d" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#ecbb97" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#cb926d" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#ecbb97" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#cb926d" opacity=".55" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#cb926d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 4Q-21 -8 -8 4Q-21 13 -34 4Z" fill="#fffaf0" />
        <circle cx="-21" cy="3" r="5.5" fill="#3a2015" />
        <path d="M-34 4Q-21 -8 -8 4" fill="none" stroke="#3a2015" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 4Q21 -8 34 4Q21 13 8 4Z" fill="#fffaf0" />
        <circle cx="21" cy="3" r="5.5" fill="#3a2015" />
        <path d="M8 4Q21 -8 34 4" fill="none" stroke="#3a2015" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-35 -12Q-22 -20 -9 -14M9 -14Q22 -20 35 -12" fill="none" stroke="#9a621c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-11 45Q0 48 11 45" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-46 0C-56 -44 -36 -72 0 -72S56 -44 46 0C44 -14 38 -24 30 -30C22 -20 10 -22 2 -32C-8 -20 -22 -20 -30 -28C-40 -20 -44 -10 -46 0Z" fill="#dba23c" />
        <path d="M-50 -28Q0 -44 50 -28" fill="none" stroke="#f3d27a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M94 172L88 -44 100 -72 112 -44 106 172Z" fill="#dfe7ea" />
        <path d="M100 -72L112 -44 106 172H100Z" fill="#a9b7bd" />
        <path d="M66 168H134V180H66Z" fill="#e0b04a" />
        <path d="M94 180H106V218H94Z" fill="#6b3a16" />
        <ellipse cx="100" cy="198" rx="17" ry="15" fill="#ecbb97" />
        <path d="M90 192h19M90 200h19" fill="none" stroke="#cb926d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M0 448C100 432 280 436 400 452V500H0Z" fill="#1c1e0a" />
      <g transform="translate(400 0) scale(-1 1)">
        <path d="M-20 470C60 480 90 420 150 440S250 480 300 440S350 372 312 372" fill="none" stroke="#16350f" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-20 470C60 480 90 420 150 440S250 480 300 440S350 372 312 372" fill="none" stroke="#7fae3a" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-20 470C60 480 90 420 150 440S250 480 300 440S350 372 312 372" fill="none" stroke="#c9d86a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3 20" />
        <path d="M330 358C312 344 280 352 272 372C272 388 298 396 318 388C334 382 340 368 330 358Z" fill="#7fae3a" stroke="#16350f" strokeWidth="4" />
        <circle cx="300" cy="366" r="5" fill="#ffe28a" />
        <circle cx="299" cy="366" r="2.5" fill="#1c1e0a" />
        <path d="M272 376L254 382M254 382L244 376M254 382L246 392" fill="none" stroke="#d8362a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Art>
  );
}
