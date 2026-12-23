// Pictures for the Home banners. The words sit on the left, so each scene
// keeps its subject on the right.
const frame = { viewBox: "0 0 360 150", preserveAspectRatio: "xMaxYMid slice", "aria-hidden": true };

// Sunrise over still water, an olive tree and a dove.
export function ComfortScene() {
  const leaves = [[282, 50, 25], [305, 36, 28], [330, 52, 25], [304, 60, 27], [272, 68, 17], [340, 72, 17]];
  return (
    <svg {...frame}>
      <defs>
        <linearGradient id="cm-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b5a68" />
          <stop offset="0.6" stopColor="#c8907a" />
          <stop offset="1" stopColor="#f5d79a" />
        </linearGradient>
        <radialGradient id="cm-sun">
          <stop offset="0" stopColor="#fff6d0" />
          <stop offset="1" stopColor="#fff6d0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="360" height="150" fill="url(#cm-sky)" />
      <circle cx="232" cy="88" r="56" fill="url(#cm-sun)" />
      <circle cx="232" cy="90" r="19" fill="#fff0bd" />
      <path d="M0 96 Q70 70 150 92 T290 84 T360 80 V110 H0z" fill="#5e8a78" />
      <rect y="100" width="360" height="50" fill="#2f6259" />
      <path d="M212 108h40M218 117h28M206 127h52M222 138h20" stroke="#fbe5ab" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <path d="M262 150 Q300 108 360 112 V150z" fill="#1d4735" />
      <path d="M303 126 C308 104 298 92 306 62 M306 90 L284 66 M305 82 L330 60" stroke="#4a3524" strokeWidth="7" strokeLinecap="round" fill="none" />
      {leaves.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#3f7a55" : "#2f6446"} />)}
      {[[290, 40], [316, 30], [328, 62], [276, 62], [300, 54]].map(([x, y]) => <circle key={x + "-" + y} cx={x} cy={y} r="3" fill="#f5d98e" opacity="0.8" />)}
      <path d="M174 46 q10 -3 14 4 q3 -13 17 -16 q-3 12 -9 19 q9 0 13 -4 q-5 14 -20 13 q-11 -1 -15 -16z" fill="#fffaf0" />
    </svg>
  );
}

// Candles standing in a ring.
export function CircleScene() {
  // [x, foot, height] for each candle, back of the ring first.
  const ring = [[232, 78, 26], [268, 70, 30], [304, 78, 26], [208, 100, 34], [328, 100, 34], [230, 124, 42], [306, 124, 42], [268, 134, 50]];
  return (
    <svg {...frame}>
      <defs>
        <radialGradient id="pc-room" cx="0.74" cy="0.55" r="0.65">
          <stop offset="0" stopColor="#8a5a22" />
          <stop offset="0.45" stopColor="#35462a" />
          <stop offset="1" stopColor="#0f2b20" />
        </radialGradient>
        <radialGradient id="pc-glow">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pc-wax" x1="0" x2="1">
          <stop offset="0" stopColor="#fff8e6" />
          <stop offset="1" stopColor="#d9bd8a" />
        </linearGradient>
      </defs>
      <rect width="360" height="150" fill="url(#pc-room)" />
      <ellipse cx="268" cy="108" rx="62" ry="30" fill="none" stroke="#f0c873" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" />
      <path d="M264 84h8v12h10v7h-10v25h-8v-25h-10v-7h10z" fill="#ffe7a8" opacity="0.55" />
      {ring.map(([x, foot, h]) => {
        const w = 8 + h / 10;
        const top = foot - h;
        return (
          <g key={x + "-" + foot}>
            <circle cx={x} cy={top - 8} r={h * 0.5} fill="url(#pc-glow)" />
            <ellipse cx={x} cy={foot} rx={w} ry="3.5" fill="#0a2017" opacity="0.6" />
            <rect x={x - w / 2} y={top} width={w} height={h} rx="2.5" fill="url(#pc-wax)" />
            <path d={`M${x} ${top - 16} q7 9 0 14 q-7 -5 0 -14z`} fill="#ffb648" />
            <path d={`M${x} ${top - 9} q3.500 4.500 0 6.500 q-3.500 -2 0 -6.500z`} fill="#fff3c4" />
          </g>
        );
      })}
    </svg>
  );
}

// Top of the sign-in screen. Everything that matters sits in the middle, so it
// stays whole whether the space is short and wide or tall.
export function WelcomeScene() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2F6553" />
          <stop offset="0.5" stopColor="#A9BC93" />
          <stop offset="0.8" stopColor="#F8E2AC" />
        </linearGradient>
        <radialGradient id="wc-glow">
          <stop offset="0" stopColor="#FFF3CF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFF3CF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#wc-sky)" />
      <circle cx="262" cy="150" r="110" fill="url(#wc-glow)" />
      <circle cx="262" cy="150" r="38" fill="#F0C15A" />
      <path d="M0 190 Q90 150 200 182 T400 172 V300 H0z" fill="#6F9A7F" />
      <path d="M0 222 Q110 188 220 214 T400 206 V300 H0z" fill="#3E705B" />
      <path d="M0 250 Q120 224 250 248 T400 242 V300 H0z" fill="#14392C" />
      {/* church */}
      <path d="M92 196 h54 v-24 l-27 -18 -27 18z" fill="#F3E7C6" />
      <path d="M88 174 l31 -22 31 22z" fill="#A4564A" />
      <path d="M110 158 v-20 h18 v20z" fill="#F3E7C6" />
      <path d="M108 139 l11 -14 11 14z" fill="#A4564A" />
      <path d="M119 125 v-14 M114 115 h10" stroke="#F0C15A" strokeWidth="3" />
      <path d="M113 196 v-12 a6 6 0 0 1 12 0 v12z" fill="#8a6a2f" />
      {/* dove */}
      <path d="M168 138 q14 -4 19 5 q4 -18 23 -22 q-4 17 -12 26 q12 0 18 -6 q-7 20 -28 18 q-15 -1 -20 -21z" fill="#FFFDF5" />
      {/* trees */}
      <path d="M318 206 q-10 -22 0 -46 q10 24 0 46z M336 208 q-8 -16 0 -34 q8 18 0 34z" fill="#1d4735" />
    </svg>
  );
}
