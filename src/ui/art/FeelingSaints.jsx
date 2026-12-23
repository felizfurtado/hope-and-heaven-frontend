// One saint for each feeling, drawn in code. All six share the same face and
// shoulders, so they look like a set; hair, clothes and what they carry differ.
const SKIN = "#F1CBA5";
const INK = "#4A2E1E";

function Portrait({ sky, robe, shade, back, hair, front, extra }) {
  return (
    <svg viewBox="0 0 120 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="120" height="150" fill={sky} />
      <circle cx="60" cy="56" r="52" fill="#FFF6D8" opacity="0.28" />
      <circle cx="60" cy="52" r="34" fill="#F6D57E" />
      <circle cx="60" cy="52" r="30" fill="#FBE9B4" />
      {back}
      {/* shoulders and neck */}
      <path d="M16 150 C18 108 36 90 60 90 S102 108 104 150 Z" fill={robe} />
      <path d="M70 92 C90 98 102 116 104 150 H82 C84 124 80 104 70 92 Z" fill={shade} />
      <path d="M52 74 h16 v20 q-8 7 -16 0 Z" fill="#DDAE84" />
      {/* face */}
      <ellipse cx="60" cy="58" rx="19" ry="23" fill={SKIN} />
      {hair}
      <path d="M50 58 q3.5 3 7 0 M63 58 q3.5 3 7 0" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M49 52 q4 -2.5 8 -0.5 M63 51.5 q4 -2 8 0.5" stroke={INK} strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <path d="M60 60 v7 h2.5" stroke="#C08A62" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <circle cx="47" cy="66" r="3.5" fill="#E58E7A" opacity="0.35" />
      <circle cx="73" cy="66" r="3.5" fill="#E58E7A" opacity="0.35" />
      <path d="M55 72 q5 3.5 10 0" stroke="#A4503F" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {front}
      {extra}
    </svg>
  );
}

// St Monica, who wept and prayed for years: a veil and a single tear.
export const Monica = () => (
  <Portrait
    sky="#6F8FA6" robe="#5B4A6B" shade="#46384F"
    back={<path d="M60 26 C34 26 32 54 30 80 C28 96 24 104 20 112 H100 C96 104 92 96 90 80 C88 54 86 26 60 26 Z" fill="#46384F" />}
    hair={<path d="M41 57 C38 29 82 29 79 57 C74 41 46 41 41 57 Z" fill="#F4EEE2" />}
    front={<path d="M49 63 q3 6 0 8 q-3 -2 0 -8 Z" fill="#8CC4E8" />}
  />
);

// St Dymphna, patron of the anxious: a crown and a lily.
export const Dymphna = () => (
  <Portrait
    sky="#4E8269" robe="#2F6A52" shade="#235140"
    back={<path d="M36 56 C32 20 88 20 84 56 C92 78 86 98 92 110 C76 108 70 92 70 80 H50 C50 92 44 108 28 110 C34 98 28 78 36 56 Z" fill="#8A4F2C" />}
    hair={<path d="M41 55 C40 30 80 30 79 55 C72 40 64 46 60 38 C55 47 46 42 41 55 Z" fill="#8A4F2C" />}
    front={<path d="M42 37 l-2 -16 10 8 4 -12 6 11 6 -11 4 12 10 -8 -2 16 q-18 -8 -36 0 Z" fill="#E7B84E" />}
    extra={<g transform="translate(0 -8)"><path d="M96 150 V106" stroke="#CFE3B8" strokeWidth="2.5" /><path d="M96 108 c-10 -2 -12 -12 -10 -16 c6 1 9 6 10 10 c1 -4 4 -9 10 -10 c2 4 0 14 -10 16 Z" fill="#FFFDF5" /><circle cx="96" cy="103" r="2" fill="#E7B84E" /></g>}
  />
);

// St Francis de Sales, known for mastering his temper: a gentle bishop.
export const DeSales = () => (
  <Portrait
    sky="#A8705A" robe="#6E2F5C" shade="#552447"
    hair={<><path d="M41 54 C39 30 81 30 79 54 C74 38 46 38 41 54 Z" fill="#6B4429" /><path d="M41 58 C40 86 50 96 60 96 S80 86 79 58 C74 72 70 66 60 66 S46 72 41 58 Z" fill="#6B4429" /></>}
    front={<path d="M45 38 q15 -15 30 0 q-15 -5 -30 0 Z" fill="#8E3D78" />}
    extra={<g><path d="M44 90 L60 104 L76 90 L72 88 L60 98 L48 88 Z" fill="#FFFDF5" /><path d="M60 108 v18 M53 114 h14" stroke="#F0C15A" strokeWidth="4" strokeLinecap="round" /></g>}
  />
);

// St Francis of Assisi, who praised God for all creation: a habit and a bird.
export const Assisi = () => (
  <Portrait
    sky="#D99A3D" robe="#7A5535" shade="#604228"
    back={<path d="M28 108 C26 72 40 84 36 60 C40 82 80 82 84 60 C80 84 94 72 92 108 Z" fill="#604228" />}
    hair={<><path d="M41 58 C36 30 84 30 79 58 C76 42 68 40 60 40 S44 42 41 58 Z" fill="#5A3A22" /><ellipse cx="60" cy="36" rx="10" ry="4" fill={SKIN} /><path d="M43 66 C44 88 52 92 60 92 S76 88 77 66 C70 76 68 68 60 68 S50 76 43 66 Z" fill="#5A3A22" /></>}
    extra={<g transform="translate(0 -6)"><path d="M82 100 q2 -12 14 -9 l8 -5 -3 9 q2 11 -11 13 q-8 0 -8 -8 Z" fill="#FFFDF5" /><circle cx="94" cy="96" r="1.4" fill={INK} /><path d="M104 86 l6 0 -5 4 Z" fill="#E7962E" /><path d="M46 112 q14 8 28 0" stroke="#E9DDBE" strokeWidth="3" fill="none" /></g>}
  />
);

// St Augustine, whose restless heart found its way home: a mitre and a heart.
export const Augustine = () => (
  <Portrait
    sky="#2F5570" robe="#9C3F33" shade="#7C3128"
    hair={<path d="M41 58 C40 92 52 100 60 100 S80 92 79 58 C74 76 68 68 60 68 S46 76 41 58 Z" fill="#D9D3C7" />}
    front={<g><path d="M41 42 C42 22 52 12 60 4 C68 12 78 22 79 42 Q60 33 41 42 Z" fill="#FFFDF5" /><path d="M60 7 V37 M43 37 q17 -8 34 0" stroke="#E7B84E" strokeWidth="3.5" fill="none" /></g>}
    extra={<g transform="translate(0 -10)"><path d="M94 128 C80 118 80 106 88 104 q4 -1 6 4 q2 -5 6 -4 C108 106 108 118 94 128 Z" fill="#E4553F" /><path d="M94 104 c-6 -6 2 -9 0 -16 c9 6 8 11 0 16 Z" fill="#F6B53C" /></g>}
  />
);

// St Anthony of the Desert, who stood firm against temptation: hood and staff.
export const Anthony = () => (
  <Portrait
    sky="#7D6A86" robe="#8A7A5E" shade="#6C5F49"
    back={<path d="M60 22 C32 22 34 58 30 84 C28 98 22 106 18 114 H102 C98 106 92 98 90 84 C86 58 88 22 60 22 Z" fill="#6C5F49" />}
    hair={<><path d="M41 52 C42 32 78 32 79 52 C72 42 48 42 41 52 Z" fill="#F4F0E6" /><path d="M41 60 C36 94 50 114 60 118 C70 114 84 94 79 60 C74 76 68 68 60 68 S46 76 41 60 Z" fill="#F4F0E6" /></>}
    extra={<path d="M100 150 V70 M90 70 h20" stroke="#E2B65C" strokeWidth="5" strokeLinecap="round" />}
  />
);
