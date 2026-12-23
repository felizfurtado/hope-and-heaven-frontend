// Artwork, drawn in code. Each drawing is a normal React component: <Name className="..." />
import { useId } from "react";

const useSafeId = () => useId().replace(/\W/g, "") + "-";

export function SadCard(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 190 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#0C3230" />
    <stop offset=".45" stopColor="#2C7068" />
    <stop offset=".8" stopColor="#A9CDB8" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#EAF6E6" stopOpacity=".95" />
    <stop offset="1" stopColor="#EAF6E6" stopOpacity="0" /></radialGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M118 66 L326 82 L323 104Z" fill="#EAF6E6" opacity=".13" />
    <path d="M118 66 L290 184 L276 202Z" fill="#EAF6E6" opacity=".13" />
    <path d="M118 66 L208 254 L187 263Z" fill="#EAF6E6" opacity=".13" />
    <path d="M118 66 L102 274 L79 271Z" fill="#EAF6E6" opacity=".13" />
    <path d="M118 66 L0 239 L-18 225Z" fill="#EAF6E6" opacity=".13" />
    <path d="M118 66 L-71 157 L-79 135Z" fill="#EAF6E6" opacity=".13" />
    <path d="M118 66 L-91 50 L-88 28Z" fill="#EAF6E6" opacity=".13" />
    <path d="M118 66 L-55 -52 L-41 -70Z" fill="#EAF6E6" opacity=".13" />
    <path d="M118 66 L27 -122 L48 -131Z" fill="#EAF6E6" opacity=".13" />
    <path d="M118 66 L133 -142 L156 -139Z" fill="#EAF6E6" opacity=".13" />
    <path d="M118 66 L236 -107 L254 -93Z" fill="#EAF6E6" opacity=".13" />
    <path d="M118 66 L306 -25 L315 -3Z" fill="#EAF6E6" opacity=".13" />
    <circle cx="118" cy="66" r="66" fill={"url(#" + u + "g1)"} />
    <circle cx="118" cy="66" r="23" fill="#F3F7E4" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" fill="#5E9C8A" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" fill="#2F7366" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" fill="#17504A" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" fill="#0C3230" />
    <path d="M60 14 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M26 21 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M101 17 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M39 11 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M17 10 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M102 40 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M74 44 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M15 35 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M133 40 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M92 36 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M44 67 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M27 58 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M54 68 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M6 67 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M164 66 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M66 88 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M69 79 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M42 80 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M74 86 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M187 89 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M95 99 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M155 103 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M171 104 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M129 101 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M45 101 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M121 124 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M22 134 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M140 133 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M76 120 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M74 129 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M180 156 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M79 155 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M130 145 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M105 148 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M153 146 l-6 18" stroke="#DFF3FB" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.86" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function SadWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#0C3230" />
    <stop offset=".45" stopColor="#2C7068" />
    <stop offset=".8" stopColor="#A9CDB8" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#EAF6E6" stopOpacity=".95" />
    <stop offset="1" stopColor="#EAF6E6" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g0)"} />
    <path d="M200 64 L639 97 L632 145Z" fill="#EAF6E6" opacity=".13" />
    <path d="M200 64 L563 312 L534 351Z" fill="#EAF6E6" opacity=".13" />
    <path d="M200 64 L391 461 L346 479Z" fill="#EAF6E6" opacity=".13" />
    <path d="M200 64 L167 503 L119 497Z" fill="#EAF6E6" opacity=".13" />
    <path d="M200 64 L-48 428 L-86 398Z" fill="#EAF6E6" opacity=".13" />
    <path d="M200 64 L-196 255 L-215 211Z" fill="#EAF6E6" opacity=".13" />
    <path d="M200 64 L-239 31 L-232 -17Z" fill="#EAF6E6" opacity=".13" />
    <path d="M200 64 L-163 -184 L-134 -222Z" fill="#EAF6E6" opacity=".13" />
    <path d="M200 64 L9 -332 L54 -351Z" fill="#EAF6E6" opacity=".13" />
    <path d="M200 64 L233 -374 L281 -368Z" fill="#EAF6E6" opacity=".13" />
    <path d="M200 64 L448 -299 L486 -270Z" fill="#EAF6E6" opacity=".13" />
    <path d="M200 64 L596 -126 L615 -82Z" fill="#EAF6E6" opacity=".13" />
    <circle cx="200" cy="64" r="97" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="64" r="34" fill="#F3F7E4" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" fill="#5E9C8A" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" fill="#2F7366" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" fill="#17504A" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" fill="#0C3230" />
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.88" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function AnxiousCard(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 190 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#14553F" />
    <stop offset=".45" stopColor="#4BA57C" />
    <stop offset=".8" stopColor="#DDEFC4" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#F6FFE4" stopOpacity=".95" />
    <stop offset="1" stopColor="#F6FFE4" stopOpacity="0" /></radialGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M118 66 L326 82 L323 104Z" fill="#F6FFE4" opacity=".13" />
    <path d="M118 66 L290 184 L276 202Z" fill="#F6FFE4" opacity=".13" />
    <path d="M118 66 L208 254 L187 263Z" fill="#F6FFE4" opacity=".13" />
    <path d="M118 66 L102 274 L79 271Z" fill="#F6FFE4" opacity=".13" />
    <path d="M118 66 L0 239 L-18 225Z" fill="#F6FFE4" opacity=".13" />
    <path d="M118 66 L-71 157 L-79 135Z" fill="#F6FFE4" opacity=".13" />
    <path d="M118 66 L-91 50 L-88 28Z" fill="#F6FFE4" opacity=".13" />
    <path d="M118 66 L-55 -52 L-41 -70Z" fill="#F6FFE4" opacity=".13" />
    <path d="M118 66 L27 -122 L48 -131Z" fill="#F6FFE4" opacity=".13" />
    <path d="M118 66 L133 -142 L156 -139Z" fill="#F6FFE4" opacity=".13" />
    <path d="M118 66 L236 -107 L254 -93Z" fill="#F6FFE4" opacity=".13" />
    <path d="M118 66 L306 -25 L315 -3Z" fill="#F6FFE4" opacity=".13" />
    <circle cx="118" cy="66" r="66" fill={"url(#" + u + "g1)"} />
    <circle cx="118" cy="66" r="23" fill="#FFF0BE" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" fill="#8CC79A" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" fill="#469A74" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" fill="#1F6B50" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" fill="#14392C" />
    <g fill="none" stroke="#F1FFF5" strokeWidth="5" strokeLinecap="round" opacity=".9">
    <path d="M-10 70 H96 a20 20 0 1 0 -20 -20" />
    <path d="M20 100 H150 a18 18 0 1 1 -18 18" />
    <path d="M-10 128 H70" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.86" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function AnxiousWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#14553F" />
    <stop offset=".45" stopColor="#4BA57C" />
    <stop offset=".8" stopColor="#DDEFC4" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#F6FFE4" stopOpacity=".95" />
    <stop offset="1" stopColor="#F6FFE4" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g0)"} />
    <path d="M200 64 L639 97 L632 145Z" fill="#F6FFE4" opacity=".13" />
    <path d="M200 64 L563 312 L534 351Z" fill="#F6FFE4" opacity=".13" />
    <path d="M200 64 L391 461 L346 479Z" fill="#F6FFE4" opacity=".13" />
    <path d="M200 64 L167 503 L119 497Z" fill="#F6FFE4" opacity=".13" />
    <path d="M200 64 L-48 428 L-86 398Z" fill="#F6FFE4" opacity=".13" />
    <path d="M200 64 L-196 255 L-215 211Z" fill="#F6FFE4" opacity=".13" />
    <path d="M200 64 L-239 31 L-232 -17Z" fill="#F6FFE4" opacity=".13" />
    <path d="M200 64 L-163 -184 L-134 -222Z" fill="#F6FFE4" opacity=".13" />
    <path d="M200 64 L9 -332 L54 -351Z" fill="#F6FFE4" opacity=".13" />
    <path d="M200 64 L233 -374 L281 -368Z" fill="#F6FFE4" opacity=".13" />
    <path d="M200 64 L448 -299 L486 -270Z" fill="#F6FFE4" opacity=".13" />
    <path d="M200 64 L596 -126 L615 -82Z" fill="#F6FFE4" opacity=".13" />
    <circle cx="200" cy="64" r="97" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="64" r="34" fill="#FFF0BE" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" fill="#8CC79A" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" fill="#469A74" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" fill="#1F6B50" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" fill="#14392C" />
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.88" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function AngryCard(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 190 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#5E3A0C" />
    <stop offset=".45" stopColor="#C07A1C" />
    <stop offset=".8" stopColor="#FFD27A" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFEDC0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFEDC0" stopOpacity="0" /></radialGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M95 79 L303 95 L300 118Z" fill="#FFEDC0" opacity=".13" />
    <path d="M95 79 L268 197 L254 215Z" fill="#FFEDC0" opacity=".13" />
    <path d="M95 79 L186 268 L164 276Z" fill="#FFEDC0" opacity=".13" />
    <path d="M95 79 L79 288 L57 285Z" fill="#FFEDC0" opacity=".13" />
    <path d="M95 79 L-23 252 L-41 238Z" fill="#FFEDC0" opacity=".13" />
    <path d="M95 79 L-93 170 L-102 149Z" fill="#FFEDC0" opacity=".13" />
    <path d="M95 79 L-113 64 L-110 41Z" fill="#FFEDC0" opacity=".13" />
    <path d="M95 79 L-78 -39 L-64 -57Z" fill="#FFEDC0" opacity=".13" />
    <path d="M95 79 L4 -109 L26 -118Z" fill="#FFEDC0" opacity=".13" />
    <path d="M95 79 L111 -129 L133 -126Z" fill="#FFEDC0" opacity=".13" />
    <path d="M95 79 L213 -93 L231 -79Z" fill="#FFEDC0" opacity=".13" />
    <path d="M95 79 L283 -11 L292 10Z" fill="#FFEDC0" opacity=".13" />
    <circle cx="95" cy="79" r="66" fill={"url(#" + u + "g1)"} />
    <circle cx="95" cy="79" r="23" fill="#FFE08E" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" fill="#C98A2C" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" fill="#8A5E1C" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" fill="#46471F" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" fill="#173A2B" />
    <g transform="translate(95 168)">
    <path d="M0 0 C-46 -4 -46 -52 -18 -78 C-16 -60 -8 -58 -4 -62 C-12 -96 8 -116 18 -128 C16 -100 48 -82 44 -40 C42 -14 24 0 0 0Z" fill="#FF6A3D" />
    <path d="M2 0 C-24 -2 -26 -32 -8 -50 C-4 -40 4 -42 6 -48 C6 -64 12 -72 18 -78 C18 -58 34 -46 30 -24 C28 -8 16 0 2 0Z" fill="#FFC247" />
    <path d="M4 0 C-8 -2 -8 -18 2 -28 C6 -36 18 -20 14 -8 C12 -2 8 0 4 0Z" fill="#FFF3C0" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.86" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function AngryWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#5E3A0C" />
    <stop offset=".45" stopColor="#C07A1C" />
    <stop offset=".8" stopColor="#FFD27A" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFEDC0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFEDC0" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g0)"} />
    <path d="M200 64 L639 97 L632 145Z" fill="#FFEDC0" opacity=".13" />
    <path d="M200 64 L563 312 L534 351Z" fill="#FFEDC0" opacity=".13" />
    <path d="M200 64 L391 461 L346 479Z" fill="#FFEDC0" opacity=".13" />
    <path d="M200 64 L167 503 L119 497Z" fill="#FFEDC0" opacity=".13" />
    <path d="M200 64 L-48 428 L-86 398Z" fill="#FFEDC0" opacity=".13" />
    <path d="M200 64 L-196 255 L-215 211Z" fill="#FFEDC0" opacity=".13" />
    <path d="M200 64 L-239 31 L-232 -17Z" fill="#FFEDC0" opacity=".13" />
    <path d="M200 64 L-163 -184 L-134 -222Z" fill="#FFEDC0" opacity=".13" />
    <path d="M200 64 L9 -332 L54 -351Z" fill="#FFEDC0" opacity=".13" />
    <path d="M200 64 L233 -374 L281 -368Z" fill="#FFEDC0" opacity=".13" />
    <path d="M200 64 L448 -299 L486 -270Z" fill="#FFEDC0" opacity=".13" />
    <path d="M200 64 L596 -126 L615 -82Z" fill="#FFEDC0" opacity=".13" />
    <circle cx="200" cy="64" r="97" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="64" r="34" fill="#FFE08E" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" fill="#C98A2C" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" fill="#8A5E1C" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" fill="#46471F" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" fill="#173A2B" />
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.88" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function GratefulCard(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 190 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#E9A92F" />
    <stop offset=".45" stopColor="#FFD25E" />
    <stop offset=".8" stopColor="#FFF3C6" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFBE4" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFBE4" stopOpacity="0" /></radialGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M118 66 L326 82 L323 104Z" fill="#FFFBE4" opacity=".13" />
    <path d="M118 66 L290 184 L276 202Z" fill="#FFFBE4" opacity=".13" />
    <path d="M118 66 L208 254 L187 263Z" fill="#FFFBE4" opacity=".13" />
    <path d="M118 66 L102 274 L79 271Z" fill="#FFFBE4" opacity=".13" />
    <path d="M118 66 L0 239 L-18 225Z" fill="#FFFBE4" opacity=".13" />
    <path d="M118 66 L-71 157 L-79 135Z" fill="#FFFBE4" opacity=".13" />
    <path d="M118 66 L-91 50 L-88 28Z" fill="#FFFBE4" opacity=".13" />
    <path d="M118 66 L-55 -52 L-41 -70Z" fill="#FFFBE4" opacity=".13" />
    <path d="M118 66 L27 -122 L48 -131Z" fill="#FFFBE4" opacity=".13" />
    <path d="M118 66 L133 -142 L156 -139Z" fill="#FFFBE4" opacity=".13" />
    <path d="M118 66 L236 -107 L254 -93Z" fill="#FFFBE4" opacity=".13" />
    <path d="M118 66 L306 -25 L315 -3Z" fill="#FFFBE4" opacity=".13" />
    <circle cx="118" cy="66" r="66" fill={"url(#" + u + "g1)"} />
    <circle cx="118" cy="66" r="23" fill="#FFFDF2" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" fill="#E8BE4A" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" fill="#A6AB48" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" fill="#4F9460" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" fill="#1F6547" />
    <g transform="translate(52 150) scale(0.95)">
    <path d="M0 0 V74" stroke="#2C6B3E" strokeWidth="6" />
    <path d="M0 50 C16 34 30 36 36 40 C28 54 12 58 0 54Z" fill="#3F8A4C" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(0)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(30)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(60)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(90)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(120)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(150)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(180)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(210)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(240)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(270)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(300)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(330)" />
    <circle r="16" fill="#7A431E" />
    <circle r="9" fill="#A5622B" /></g>
    <g transform="translate(138 158) scale(0.85)">
    <path d="M0 0 V74" stroke="#2C6B3E" strokeWidth="6" />
    <path d="M0 50 C16 34 30 36 36 40 C28 54 12 58 0 54Z" fill="#3F8A4C" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(0)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(30)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(60)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(90)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(120)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(150)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(180)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(210)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(240)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(270)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(300)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(330)" />
    <circle r="16" fill="#7A431E" />
    <circle r="9" fill="#A5622B" /></g>
    <g transform="translate(95 128) scale(1.25)">
    <path d="M0 0 V74" stroke="#2C6B3E" strokeWidth="6" />
    <path d="M0 50 C16 34 30 36 36 40 C28 54 12 58 0 54Z" fill="#3F8A4C" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(0)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(30)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(60)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(90)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(120)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(150)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(180)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(210)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(240)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(270)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#F7A823" transform="rotate(300)" />
    <ellipse cy="-24" rx="9" ry="17" fill="#FFD23E" transform="rotate(330)" />
    <circle r="16" fill="#7A431E" />
    <circle r="9" fill="#A5622B" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.86" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function GratefulWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#E9A92F" />
    <stop offset=".45" stopColor="#FFD25E" />
    <stop offset=".8" stopColor="#FFF3C6" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFBE4" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFBE4" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g0)"} />
    <path d="M200 64 L639 97 L632 145Z" fill="#FFFBE4" opacity=".13" />
    <path d="M200 64 L563 312 L534 351Z" fill="#FFFBE4" opacity=".13" />
    <path d="M200 64 L391 461 L346 479Z" fill="#FFFBE4" opacity=".13" />
    <path d="M200 64 L167 503 L119 497Z" fill="#FFFBE4" opacity=".13" />
    <path d="M200 64 L-48 428 L-86 398Z" fill="#FFFBE4" opacity=".13" />
    <path d="M200 64 L-196 255 L-215 211Z" fill="#FFFBE4" opacity=".13" />
    <path d="M200 64 L-239 31 L-232 -17Z" fill="#FFFBE4" opacity=".13" />
    <path d="M200 64 L-163 -184 L-134 -222Z" fill="#FFFBE4" opacity=".13" />
    <path d="M200 64 L9 -332 L54 -351Z" fill="#FFFBE4" opacity=".13" />
    <path d="M200 64 L233 -374 L281 -368Z" fill="#FFFBE4" opacity=".13" />
    <path d="M200 64 L448 -299 L486 -270Z" fill="#FFFBE4" opacity=".13" />
    <path d="M200 64 L596 -126 L615 -82Z" fill="#FFFBE4" opacity=".13" />
    <circle cx="200" cy="64" r="97" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="64" r="34" fill="#FFFDF2" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" fill="#E8BE4A" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" fill="#A6AB48" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" fill="#4F9460" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" fill="#1F6547" />
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.88" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function FarCard(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 190 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#061C18" />
    <stop offset=".45" stopColor="#12443A" />
    <stop offset=".8" stopColor="#4F8A70" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#F8EBC2" stopOpacity=".95" />
    <stop offset="1" stopColor="#F8EBC2" stopOpacity="0" /></radialGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M118 66 L326 82 L323 104Z" fill="#F8EBC2" opacity=".13" />
    <path d="M118 66 L290 184 L276 202Z" fill="#F8EBC2" opacity=".13" />
    <path d="M118 66 L208 254 L187 263Z" fill="#F8EBC2" opacity=".13" />
    <path d="M118 66 L102 274 L79 271Z" fill="#F8EBC2" opacity=".13" />
    <path d="M118 66 L0 239 L-18 225Z" fill="#F8EBC2" opacity=".13" />
    <path d="M118 66 L-71 157 L-79 135Z" fill="#F8EBC2" opacity=".13" />
    <path d="M118 66 L-91 50 L-88 28Z" fill="#F8EBC2" opacity=".13" />
    <path d="M118 66 L-55 -52 L-41 -70Z" fill="#F8EBC2" opacity=".13" />
    <path d="M118 66 L27 -122 L48 -131Z" fill="#F8EBC2" opacity=".13" />
    <path d="M118 66 L133 -142 L156 -139Z" fill="#F8EBC2" opacity=".13" />
    <path d="M118 66 L236 -107 L254 -93Z" fill="#F8EBC2" opacity=".13" />
    <path d="M118 66 L306 -25 L315 -3Z" fill="#F8EBC2" opacity=".13" />
    <circle cx="118" cy="66" r="66" fill={"url(#" + u + "g1)"} />
    <circle cx="118" cy="66" r="23" fill="#FFF4D2" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" fill="#2F6B58" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" fill="#1D4F42" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" fill="#12392F" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" fill="#0A2620" />
    <path d="M66 260 C110 214 74 192 96 168 C104 158 98 150 95 146 L101 146 C112 158 112 170 106 180 C94 200 138 220 126 260Z" fill="#F6D9A0" />
    <path d="M54 36 l5 17 17 5 -17 5 -5 17 -5 -17 -17 -5 17 -5z" fill="#FFF4D6" />
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.86" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function FarWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#061C18" />
    <stop offset=".45" stopColor="#12443A" />
    <stop offset=".8" stopColor="#4F8A70" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#F8EBC2" stopOpacity=".95" />
    <stop offset="1" stopColor="#F8EBC2" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g0)"} />
    <path d="M200 64 L639 97 L632 145Z" fill="#F8EBC2" opacity=".13" />
    <path d="M200 64 L563 312 L534 351Z" fill="#F8EBC2" opacity=".13" />
    <path d="M200 64 L391 461 L346 479Z" fill="#F8EBC2" opacity=".13" />
    <path d="M200 64 L167 503 L119 497Z" fill="#F8EBC2" opacity=".13" />
    <path d="M200 64 L-48 428 L-86 398Z" fill="#F8EBC2" opacity=".13" />
    <path d="M200 64 L-196 255 L-215 211Z" fill="#F8EBC2" opacity=".13" />
    <path d="M200 64 L-239 31 L-232 -17Z" fill="#F8EBC2" opacity=".13" />
    <path d="M200 64 L-163 -184 L-134 -222Z" fill="#F8EBC2" opacity=".13" />
    <path d="M200 64 L9 -332 L54 -351Z" fill="#F8EBC2" opacity=".13" />
    <path d="M200 64 L233 -374 L281 -368Z" fill="#F8EBC2" opacity=".13" />
    <path d="M200 64 L448 -299 L486 -270Z" fill="#F8EBC2" opacity=".13" />
    <path d="M200 64 L596 -126 L615 -82Z" fill="#F8EBC2" opacity=".13" />
    <circle cx="200" cy="64" r="97" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="64" r="34" fill="#FFF4D2" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" fill="#2F6B58" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" fill="#1D4F42" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" fill="#12392F" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" fill="#0A2620" />
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.88" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function TemptedCard(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 190 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#3A3A14" />
    <stop offset=".45" stopColor="#8C7A2A" />
    <stop offset=".8" stopColor="#F6DC92" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF3CC" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF3CC" stopOpacity="0" /></radialGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M95 66 L303 82 L300 104Z" fill="#FFF3CC" opacity=".13" />
    <path d="M95 66 L268 184 L254 202Z" fill="#FFF3CC" opacity=".13" />
    <path d="M95 66 L186 254 L164 263Z" fill="#FFF3CC" opacity=".13" />
    <path d="M95 66 L79 274 L57 271Z" fill="#FFF3CC" opacity=".13" />
    <path d="M95 66 L-23 239 L-41 225Z" fill="#FFF3CC" opacity=".13" />
    <path d="M95 66 L-93 157 L-102 135Z" fill="#FFF3CC" opacity=".13" />
    <path d="M95 66 L-113 50 L-110 28Z" fill="#FFF3CC" opacity=".13" />
    <path d="M95 66 L-78 -52 L-64 -70Z" fill="#FFF3CC" opacity=".13" />
    <path d="M95 66 L4 -122 L26 -131Z" fill="#FFF3CC" opacity=".13" />
    <path d="M95 66 L111 -142 L133 -139Z" fill="#FFF3CC" opacity=".13" />
    <path d="M95 66 L213 -107 L231 -93Z" fill="#FFF3CC" opacity=".13" />
    <path d="M95 66 L283 -25 L292 -3Z" fill="#FFF3CC" opacity=".13" />
    <circle cx="95" cy="66" r="66" fill={"url(#" + u + "g1)"} />
    <circle cx="95" cy="66" r="23" fill="#FFE9A8" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 152 C34 182 65 177 95 152 S156 125 195 162 V335 H-5Z" fill="#9A9048" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 193 C34 164 65 168 95 193 S156 220 195 183 V335 H-5Z" fill="#5F7440" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 235 C34 264 65 259 95 235 S156 207 195 245 V335 H-5Z" fill="#2B5640" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 276 C34 246 65 251 95 276 S156 303 195 266 V335 H-5Z" fill="#12352A" />
    <path d="M95 172 V74 M66 102 H124" stroke="#FFF1C9" strokeWidth="13" strokeLinecap="round" />
    <path d="M99 172 V74 M95 106 H124" stroke="#F2C76E" strokeWidth="4.5" />
    <path d="M-10 196 C30 160 40 214 80 184 S150 214 200 176" stroke="#0E2A20" strokeWidth="7" fill="none" />
    <path d="M22 180 l5 -13 7 13z M58 196 l3 -15 9 12z M112 190 l8 -13 5 14z M150 196 l4 -14 8 12z" fill="#0E2A20" />
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.86" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="190" height="330" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function TemptedWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#3A3A14" />
    <stop offset=".45" stopColor="#8C7A2A" />
    <stop offset=".8" stopColor="#F6DC92" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF3CC" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF3CC" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g0)"} />
    <path d="M200 64 L639 97 L632 145Z" fill="#FFF3CC" opacity=".13" />
    <path d="M200 64 L563 312 L534 351Z" fill="#FFF3CC" opacity=".13" />
    <path d="M200 64 L391 461 L346 479Z" fill="#FFF3CC" opacity=".13" />
    <path d="M200 64 L167 503 L119 497Z" fill="#FFF3CC" opacity=".13" />
    <path d="M200 64 L-48 428 L-86 398Z" fill="#FFF3CC" opacity=".13" />
    <path d="M200 64 L-196 255 L-215 211Z" fill="#FFF3CC" opacity=".13" />
    <path d="M200 64 L-239 31 L-232 -17Z" fill="#FFF3CC" opacity=".13" />
    <path d="M200 64 L-163 -184 L-134 -222Z" fill="#FFF3CC" opacity=".13" />
    <path d="M200 64 L9 -332 L54 -351Z" fill="#FFF3CC" opacity=".13" />
    <path d="M200 64 L233 -374 L281 -368Z" fill="#FFF3CC" opacity=".13" />
    <path d="M200 64 L448 -299 L486 -270Z" fill="#FFF3CC" opacity=".13" />
    <path d="M200 64 L596 -126 L615 -82Z" fill="#FFF3CC" opacity=".13" />
    <circle cx="200" cy="64" r="97" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="64" r="34" fill="#FFE9A8" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 112 C72 137 136 133 200 112 S328 89 405 120 V285 H-5Z" fill="#9A9048" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 151 C72 126 136 130 200 151 S328 174 405 143 V285 H-5Z" fill="#5F7440" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 190 C72 215 136 211 200 190 S328 167 405 199 V285 H-5Z" fill="#2B5640" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 229 C72 204 136 208 200 229 S328 252 405 221 V285 H-5Z" fill="#12352A" />
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.88" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g2)"} /></svg>
  );
}
