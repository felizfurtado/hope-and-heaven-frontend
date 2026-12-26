// Three candles in the dark, for the prayer screen.
const CANDLES = [[118, 196, 34], [200, 150, 42], [284, 216, 34]];

export default function CandlesPicture() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 330" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="candle-glow">
          <stop offset="0" stopColor="#ffdf9c" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffdf9c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="330" fill="#142a22" />
      {CANDLES.map(([x, y, w]) => (
        <g key={x}>
          <circle cx={x} cy={y - 26} r="86" fill="url(#candle-glow)" />
          <rect x={x - w / 2} y={y} width={w} height={330 - y} rx="8" fill="#f3e6c4" />
          <rect x={x} y={y} width={w / 2} height={330 - y} rx="8" fill="#e0cc98" />
          <path d={`M${x} ${y} v-10`} stroke="#4a2d17" strokeWidth="3" />
          <g className="flick">
            <path d={`M${x} ${y - 52} c14 18 16 26 14 32 a14 14 0 0 1 -28 0 c-2 -6 0 -14 14 -32z`} fill="#f5a93a" />
            <path d={`M${x} ${y - 32} c7 9 8 13 7 16 a7 7 0 0 1 -14 0 c-1 -3 0 -7 7 -16z`} fill="#fff0bd" />
          </g>
        </g>
      ))}
    </svg>
  );
}
