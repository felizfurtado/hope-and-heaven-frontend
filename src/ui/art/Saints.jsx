// Artwork, drawn in code. Each drawing is a normal React component: <Name className="..." />
import { useId } from "react";

const useSafeId = () => useId().replace(/\W/g, "") + "-";

export function DymphnaPortrait(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 166 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#E0A02C" />
    <stop offset=".45" stopColor="#FFD261" />
    <stop offset=".8" stopColor="#FFF6D2" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFCEA" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFCEA" stopOpacity="0" /></radialGradient></defs>
    <rect width="166" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M83 75 L265 88 L262 108Z" fill="#FFFCEA" opacity=".13" />
    <path d="M83 75 L234 178 L222 194Z" fill="#FFFCEA" opacity=".13" />
    <path d="M83 75 L162 239 L144 247Z" fill="#FFFCEA" opacity=".13" />
    <path d="M83 75 L69 257 L49 254Z" fill="#FFFCEA" opacity=".13" />
    <path d="M83 75 L-20 226 L-36 213Z" fill="#FFFCEA" opacity=".13" />
    <path d="M83 75 L-82 154 L-89 135Z" fill="#FFFCEA" opacity=".13" />
    <path d="M83 75 L-99 61 L-96 41Z" fill="#FFFCEA" opacity=".13" />
    <path d="M83 75 L-68 -28 L-56 -44Z" fill="#FFFCEA" opacity=".13" />
    <path d="M83 75 L4 -90 L22 -97Z" fill="#FFFCEA" opacity=".13" />
    <path d="M83 75 L97 -107 L117 -105Z" fill="#FFFCEA" opacity=".13" />
    <path d="M83 75 L186 -76 L202 -64Z" fill="#FFFCEA" opacity=".13" />
    <path d="M83 75 L248 -4 L255 14Z" fill="#FFFCEA" opacity=".13" />
    <circle cx="83" cy="75" r="77" fill={"url(#" + u + "g1)"} />
    <circle cx="83" cy="75" r="27" fill="#FFFBEA" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" fill="#E3B44C" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" fill="#9A9A48" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" fill="#437E58" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" fill="#1D553F" />
    <g transform="translate(83 134) scale(1.16)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-22 -64 C-24 -96 24 -96 22 -64 C24 -46 30 -34 36 -18 L-36 -18 C-30 -34 -24 -46 -22 -64Z" fill="#2C5E49" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#3F7F64" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#2C5E49" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#2C5E49" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-20 -36 C-10 -28 10 -28 20 -36 L16 -28 C6 -22 -6 -22 -16 -28Z" fill="#E7C36F" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-14 -68 C-16 -88 16 -88 14 -68 C8 -78 -8 -78 -14 -68Z" fill="#8A5A34" />
    <path d="M-17 -84 l-3 -15 9 7 4 -12 7 10 7 -10 4 12 9 -7 -3 15 C8 -90 -8 -90 -17 -84Z" fill="#E7B84E" />
    <circle cy="-90" r="2.5" fill="#A94B38" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#3F7F64" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#2C5E49" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g></svg>
  );
}

export function DymphnaWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#E0A02C" />
    <stop offset=".45" stopColor="#FFD261" />
    <stop offset=".8" stopColor="#FFF6D2" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFCEA" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFCEA" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M310 57 L749 90 L742 138Z" fill="#FFFCEA" opacity=".13" />
    <path d="M310 57 L673 305 L644 344Z" fill="#FFFCEA" opacity=".13" />
    <path d="M310 57 L501 454 L456 472Z" fill="#FFFCEA" opacity=".13" />
    <path d="M310 57 L277 496 L229 490Z" fill="#FFFCEA" opacity=".13" />
    <path d="M310 57 L62 421 L24 391Z" fill="#FFFCEA" opacity=".13" />
    <path d="M310 57 L-86 248 L-105 203Z" fill="#FFFCEA" opacity=".13" />
    <path d="M310 57 L-129 24 L-122 -24Z" fill="#FFFCEA" opacity=".13" />
    <path d="M310 57 L-53 -191 L-24 -229Z" fill="#FFFCEA" opacity=".13" />
    <path d="M310 57 L119 -339 L164 -358Z" fill="#FFFCEA" opacity=".13" />
    <path d="M310 57 L343 -382 L391 -375Z" fill="#FFFCEA" opacity=".13" />
    <path d="M310 57 L558 -306 L596 -277Z" fill="#FFFCEA" opacity=".13" />
    <path d="M310 57 L706 -134 L725 -89Z" fill="#FFFCEA" opacity=".13" />
    <circle cx="310" cy="57" r="100" fill={"url(#" + u + "g1)"} />
    <circle cx="310" cy="57" r="34" fill="#FFFBEA" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" fill="#E3B44C" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" fill="#9A9A48" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" fill="#437E58" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" fill="#1D553F" />
    <g transform="translate(310 136) scale(1.2)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-22 -64 C-24 -96 24 -96 22 -64 C24 -46 30 -34 36 -18 L-36 -18 C-30 -34 -24 -46 -22 -64Z" fill="#2C5E49" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#3F7F64" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#2C5E49" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#2C5E49" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-20 -36 C-10 -28 10 -28 20 -36 L16 -28 C6 -22 -6 -22 -16 -28Z" fill="#E7C36F" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-14 -68 C-16 -88 16 -88 14 -68 C8 -78 -8 -78 -14 -68Z" fill="#8A5A34" />
    <path d="M-17 -84 l-3 -15 9 7 4 -12 7 10 7 -10 4 12 9 -7 -3 15 C8 -90 -8 -90 -17 -84Z" fill="#E7B84E" />
    <circle cy="-90" r="2.5" fill="#A94B38" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#3F7F64" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#2C5E49" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.72" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function DymphnaHero(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#E0A02C" />
    <stop offset=".45" stopColor="#FFD261" />
    <stop offset=".8" stopColor="#FFF6D2" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFCEA" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFCEA" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M200 89 L639 122 L632 170Z" fill="#FFFCEA" opacity=".13" />
    <path d="M200 89 L563 337 L534 375Z" fill="#FFFCEA" opacity=".13" />
    <path d="M200 89 L391 486 L346 504Z" fill="#FFFCEA" opacity=".13" />
    <path d="M200 89 L167 528 L119 522Z" fill="#FFFCEA" opacity=".13" />
    <path d="M200 89 L-48 453 L-86 423Z" fill="#FFFCEA" opacity=".13" />
    <path d="M200 89 L-196 280 L-215 235Z" fill="#FFFCEA" opacity=".13" />
    <path d="M200 89 L-239 56 L-232 8Z" fill="#FFFCEA" opacity=".13" />
    <path d="M200 89 L-163 -159 L-134 -197Z" fill="#FFFCEA" opacity=".13" />
    <path d="M200 89 L9 -307 L54 -326Z" fill="#FFFCEA" opacity=".13" />
    <path d="M200 89 L233 -350 L281 -343Z" fill="#FFFCEA" opacity=".13" />
    <path d="M200 89 L448 -274 L486 -245Z" fill="#FFFCEA" opacity=".13" />
    <path d="M200 89 L596 -102 L615 -57Z" fill="#FFFCEA" opacity=".13" />
    <circle cx="200" cy="89" r="149" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="89" r="51" fill="#FFFBEA" />
    <path d="M48 79 q6 -6 10 0 q4 -6 10 0 M88 56 q5 -5 8 0 q3 -5 8 0" stroke="#FFFCEA" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" fill="#E3B44C" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" fill="#9A9A48" />
    <g transform="translate(344.0 225.16744186046515) scale(0.7857142857142857)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#437E58" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#1D553F" /></g>
    <g transform="translate(368.0 228.46744186046516) scale(1.0)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#437E58" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#1D553F" /></g>
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" fill="#437E58" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" fill="#1D553F" />
    <g transform="translate(200 206) scale(1.75)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-22 -64 C-24 -96 24 -96 22 -64 C24 -46 30 -34 36 -18 L-36 -18 C-30 -34 -24 -46 -22 -64Z" fill="#2C5E49" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#3F7F64" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#2C5E49" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#2C5E49" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-20 -36 C-10 -28 10 -28 20 -36 L16 -28 C6 -22 -6 -22 -16 -28Z" fill="#E7C36F" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-14 -68 C-16 -88 16 -88 14 -68 C8 -78 -8 -78 -14 -68Z" fill="#8A5A34" />
    <path d="M-17 -84 l-3 -15 9 7 4 -12 7 10 7 -10 4 12 9 -7 -3 15 C8 -90 -8 -90 -17 -84Z" fill="#E7B84E" />
    <circle cy="-90" r="2.5" fill="#A94B38" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#3F7F64" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#2C5E49" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g>
    <g transform="translate(66 236) scale(0.95)">
    <path d="M-34 0 v-24 l14 -12 14 12 v24z" fill="#FBF4E2" />
    <path d="M-37 -23 L-20 -39 L22 -39 L32 -23Z" fill="#A7593F" />
    <path d="M-6 0 v-23 h38 v23z" fill="#EBDDBF" />
    <path d="M2 -23 v-32 h17 v32z" fill="#FBF4E2" />
    <path d="M12 -23 v-32 h7 v32z" fill="#DCCBA6" />
    <path d="M-1 -54 L10.5 -74 L22 -54Z" fill="#A7593F" />
    <path d="M10.5 -74 v-14 M6 -83 h9" stroke="#FFFFFF" strokeWidth="2.5" />
    <path d="M-25 0 v-11 a5 5 0 0 1 10 0 v11z M7 -40 a3.5 3.5 0 0 1 7 0 v7 h-7z M8 -5 v-7 a4 4 0 0 1 8 0 v7z M21 -5 v-7 a4 4 0 0 1 8 0 v7z" fill="#C98A2E" /></g></svg>
  );
}

export function RitaPortrait(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 166 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#C98A1E" />
    <stop offset=".45" stopColor="#F4BE48" />
    <stop offset=".8" stopColor="#FFF0BC" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFAE0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFAE0" stopOpacity="0" /></radialGradient></defs>
    <rect width="166" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M83 75 L265 88 L262 108Z" fill="#FFFAE0" opacity=".13" />
    <path d="M83 75 L234 178 L222 194Z" fill="#FFFAE0" opacity=".13" />
    <path d="M83 75 L162 239 L144 247Z" fill="#FFFAE0" opacity=".13" />
    <path d="M83 75 L69 257 L49 254Z" fill="#FFFAE0" opacity=".13" />
    <path d="M83 75 L-20 226 L-36 213Z" fill="#FFFAE0" opacity=".13" />
    <path d="M83 75 L-82 154 L-89 135Z" fill="#FFFAE0" opacity=".13" />
    <path d="M83 75 L-99 61 L-96 41Z" fill="#FFFAE0" opacity=".13" />
    <path d="M83 75 L-68 -28 L-56 -44Z" fill="#FFFAE0" opacity=".13" />
    <path d="M83 75 L4 -90 L22 -97Z" fill="#FFFAE0" opacity=".13" />
    <path d="M83 75 L97 -107 L117 -105Z" fill="#FFFAE0" opacity=".13" />
    <path d="M83 75 L186 -76 L202 -64Z" fill="#FFFAE0" opacity=".13" />
    <path d="M83 75 L248 -4 L255 14Z" fill="#FFFAE0" opacity=".13" />
    <circle cx="83" cy="75" r="77" fill={"url(#" + u + "g1)"} />
    <circle cx="83" cy="75" r="27" fill="#FFF4CE" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" fill="#D9A640" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" fill="#8E8638" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" fill="#3E6E4A" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" fill="#1B4636" />
    <g transform="translate(83 134) scale(1.16)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-22 -64 C-24 -96 24 -96 22 -64 C24 -46 30 -34 36 -18 L-36 -18 C-30 -34 -24 -46 -22 -64Z" fill="#1E1B21" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#2E2A31" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#1E1B21" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#1E1B21" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-18 -70 C-18 -92 18 -92 18 -70 L21 -38 C10 -24 -10 -24 -21 -38Z" fill="#FBF6EA" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <circle cx="0" cy="-80" r="1.8" fill="#A94B38" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#2E2A31" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#1E1B21" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" />
    <path d="M8 6 C14 -4 16 -10 17 -18" stroke="#3F7F64" strokeWidth="2" fill="none" />
    <circle cx="18" cy="-22" r="6.5" fill="#A94B38" />
    <path d="M14 -23 q4 -4 8 0 q-3 4 -8 0" fill="#CF6B55" /></g></svg>
  );
}

export function RitaWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#C98A1E" />
    <stop offset=".45" stopColor="#F4BE48" />
    <stop offset=".8" stopColor="#FFF0BC" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFAE0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFAE0" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M310 57 L749 90 L742 138Z" fill="#FFFAE0" opacity=".13" />
    <path d="M310 57 L673 305 L644 344Z" fill="#FFFAE0" opacity=".13" />
    <path d="M310 57 L501 454 L456 472Z" fill="#FFFAE0" opacity=".13" />
    <path d="M310 57 L277 496 L229 490Z" fill="#FFFAE0" opacity=".13" />
    <path d="M310 57 L62 421 L24 391Z" fill="#FFFAE0" opacity=".13" />
    <path d="M310 57 L-86 248 L-105 203Z" fill="#FFFAE0" opacity=".13" />
    <path d="M310 57 L-129 24 L-122 -24Z" fill="#FFFAE0" opacity=".13" />
    <path d="M310 57 L-53 -191 L-24 -229Z" fill="#FFFAE0" opacity=".13" />
    <path d="M310 57 L119 -339 L164 -358Z" fill="#FFFAE0" opacity=".13" />
    <path d="M310 57 L343 -382 L391 -375Z" fill="#FFFAE0" opacity=".13" />
    <path d="M310 57 L558 -306 L596 -277Z" fill="#FFFAE0" opacity=".13" />
    <path d="M310 57 L706 -134 L725 -89Z" fill="#FFFAE0" opacity=".13" />
    <circle cx="310" cy="57" r="100" fill={"url(#" + u + "g1)"} />
    <circle cx="310" cy="57" r="34" fill="#FFF4CE" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" fill="#D9A640" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" fill="#8E8638" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" fill="#3E6E4A" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" fill="#1B4636" />
    <g transform="translate(310 136) scale(1.2)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-22 -64 C-24 -96 24 -96 22 -64 C24 -46 30 -34 36 -18 L-36 -18 C-30 -34 -24 -46 -22 -64Z" fill="#1E1B21" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#2E2A31" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#1E1B21" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#1E1B21" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-18 -70 C-18 -92 18 -92 18 -70 L21 -38 C10 -24 -10 -24 -21 -38Z" fill="#FBF6EA" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <circle cx="0" cy="-80" r="1.8" fill="#A94B38" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#2E2A31" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#1E1B21" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" />
    <path d="M8 6 C14 -4 16 -10 17 -18" stroke="#3F7F64" strokeWidth="2" fill="none" />
    <circle cx="18" cy="-22" r="6.5" fill="#A94B38" />
    <path d="M14 -23 q4 -4 8 0 q-3 4 -8 0" fill="#CF6B55" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.72" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function RitaHero(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#C98A1E" />
    <stop offset=".45" stopColor="#F4BE48" />
    <stop offset=".8" stopColor="#FFF0BC" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFAE0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFAE0" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M200 89 L639 122 L632 170Z" fill="#FFFAE0" opacity=".13" />
    <path d="M200 89 L563 337 L534 375Z" fill="#FFFAE0" opacity=".13" />
    <path d="M200 89 L391 486 L346 504Z" fill="#FFFAE0" opacity=".13" />
    <path d="M200 89 L167 528 L119 522Z" fill="#FFFAE0" opacity=".13" />
    <path d="M200 89 L-48 453 L-86 423Z" fill="#FFFAE0" opacity=".13" />
    <path d="M200 89 L-196 280 L-215 235Z" fill="#FFFAE0" opacity=".13" />
    <path d="M200 89 L-239 56 L-232 8Z" fill="#FFFAE0" opacity=".13" />
    <path d="M200 89 L-163 -159 L-134 -197Z" fill="#FFFAE0" opacity=".13" />
    <path d="M200 89 L9 -307 L54 -326Z" fill="#FFFAE0" opacity=".13" />
    <path d="M200 89 L233 -350 L281 -343Z" fill="#FFFAE0" opacity=".13" />
    <path d="M200 89 L448 -274 L486 -245Z" fill="#FFFAE0" opacity=".13" />
    <path d="M200 89 L596 -102 L615 -57Z" fill="#FFFAE0" opacity=".13" />
    <circle cx="200" cy="89" r="149" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="89" r="51" fill="#FFF4CE" />
    <path d="M48 79 q6 -6 10 0 q4 -6 10 0 M88 56 q5 -5 8 0 q3 -5 8 0" stroke="#FFFAE0" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" fill="#D9A640" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" fill="#8E8638" />
    <g transform="translate(344.0 225.16744186046515) scale(0.7857142857142857)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#3E6E4A" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#1B4636" /></g>
    <g transform="translate(368.0 228.46744186046516) scale(1.0)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#3E6E4A" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#1B4636" /></g>
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" fill="#3E6E4A" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" fill="#1B4636" />
    <g transform="translate(200 206) scale(1.75)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-22 -64 C-24 -96 24 -96 22 -64 C24 -46 30 -34 36 -18 L-36 -18 C-30 -34 -24 -46 -22 -64Z" fill="#1E1B21" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#2E2A31" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#1E1B21" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#1E1B21" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-18 -70 C-18 -92 18 -92 18 -70 L21 -38 C10 -24 -10 -24 -21 -38Z" fill="#FBF6EA" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <circle cx="0" cy="-80" r="1.8" fill="#A94B38" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#2E2A31" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#1E1B21" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" />
    <path d="M8 6 C14 -4 16 -10 17 -18" stroke="#3F7F64" strokeWidth="2" fill="none" />
    <circle cx="18" cy="-22" r="6.5" fill="#A94B38" />
    <path d="M14 -23 q4 -4 8 0 q-3 4 -8 0" fill="#CF6B55" /></g>
    <g transform="translate(66 236) scale(0.95)">
    <path d="M-34 0 v-24 l14 -12 14 12 v24z" fill="#FBF4E2" />
    <path d="M-37 -23 L-20 -39 L22 -39 L32 -23Z" fill="#A7593F" />
    <path d="M-6 0 v-23 h38 v23z" fill="#EBDDBF" />
    <path d="M2 -23 v-32 h17 v32z" fill="#FBF4E2" />
    <path d="M12 -23 v-32 h7 v32z" fill="#DCCBA6" />
    <path d="M-1 -54 L10.5 -74 L22 -54Z" fill="#A7593F" />
    <path d="M10.5 -74 v-14 M6 -83 h9" stroke="#FFFFFF" strokeWidth="2.5" />
    <path d="M-25 0 v-11 a5 5 0 0 1 10 0 v11z M7 -40 a3.5 3.5 0 0 1 7 0 v7 h-7z M8 -5 v-7 a4 4 0 0 1 8 0 v7z M21 -5 v-7 a4 4 0 0 1 8 0 v7z" fill="#C98A2E" /></g></svg>
  );
}

export function FrancisPortrait(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 166 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#0F5A43" />
    <stop offset=".45" stopColor="#3FA377" />
    <stop offset=".8" stopColor="#FBE7A4" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF6D0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF6D0" stopOpacity="0" /></radialGradient></defs>
    <rect width="166" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M83 75 L265 88 L262 108Z" fill="#FFF6D0" opacity=".13" />
    <path d="M83 75 L234 178 L222 194Z" fill="#FFF6D0" opacity=".13" />
    <path d="M83 75 L162 239 L144 247Z" fill="#FFF6D0" opacity=".13" />
    <path d="M83 75 L69 257 L49 254Z" fill="#FFF6D0" opacity=".13" />
    <path d="M83 75 L-20 226 L-36 213Z" fill="#FFF6D0" opacity=".13" />
    <path d="M83 75 L-82 154 L-89 135Z" fill="#FFF6D0" opacity=".13" />
    <path d="M83 75 L-99 61 L-96 41Z" fill="#FFF6D0" opacity=".13" />
    <path d="M83 75 L-68 -28 L-56 -44Z" fill="#FFF6D0" opacity=".13" />
    <path d="M83 75 L4 -90 L22 -97Z" fill="#FFF6D0" opacity=".13" />
    <path d="M83 75 L97 -107 L117 -105Z" fill="#FFF6D0" opacity=".13" />
    <path d="M83 75 L186 -76 L202 -64Z" fill="#FFF6D0" opacity=".13" />
    <path d="M83 75 L248 -4 L255 14Z" fill="#FFF6D0" opacity=".13" />
    <circle cx="83" cy="75" r="77" fill={"url(#" + u + "g1)"} />
    <circle cx="83" cy="75" r="27" fill="#FFDB74" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" fill="#62B488" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" fill="#2C8462" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" fill="#165A45" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" fill="#14392C" />
    <g transform="translate(83 134) scale(1.16)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#8A6242" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#6B4930" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#6B4930" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-30 30 C-10 38 10 38 31 30" stroke="#E9D9B4" strokeWidth="4" fill="none" />
    <path d="M12 35 v34 M17 35 v28" stroke="#E9D9B4" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-14 -68 C-16 -84 -10 -86 -9 -82 C-4 -86 4 -86 9 -82 C10 -86 16 -84 14 -68 C12 -76 -12 -76 -14 -68Z" fill="#4A3324" />
    <path d="M-13 -62 C-12 -46 -6 -40 0 -40 C6 -40 12 -46 13 -62 C8 -54 -8 -54 -13 -62Z" fill="#4A3324" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#8A6242" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#6B4930" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g></svg>
  );
}

export function FrancisWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#0F5A43" />
    <stop offset=".45" stopColor="#3FA377" />
    <stop offset=".8" stopColor="#FBE7A4" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF6D0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF6D0" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M310 57 L749 90 L742 138Z" fill="#FFF6D0" opacity=".13" />
    <path d="M310 57 L673 305 L644 344Z" fill="#FFF6D0" opacity=".13" />
    <path d="M310 57 L501 454 L456 472Z" fill="#FFF6D0" opacity=".13" />
    <path d="M310 57 L277 496 L229 490Z" fill="#FFF6D0" opacity=".13" />
    <path d="M310 57 L62 421 L24 391Z" fill="#FFF6D0" opacity=".13" />
    <path d="M310 57 L-86 248 L-105 203Z" fill="#FFF6D0" opacity=".13" />
    <path d="M310 57 L-129 24 L-122 -24Z" fill="#FFF6D0" opacity=".13" />
    <path d="M310 57 L-53 -191 L-24 -229Z" fill="#FFF6D0" opacity=".13" />
    <path d="M310 57 L119 -339 L164 -358Z" fill="#FFF6D0" opacity=".13" />
    <path d="M310 57 L343 -382 L391 -375Z" fill="#FFF6D0" opacity=".13" />
    <path d="M310 57 L558 -306 L596 -277Z" fill="#FFF6D0" opacity=".13" />
    <path d="M310 57 L706 -134 L725 -89Z" fill="#FFF6D0" opacity=".13" />
    <circle cx="310" cy="57" r="100" fill={"url(#" + u + "g1)"} />
    <circle cx="310" cy="57" r="34" fill="#FFDB74" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" fill="#62B488" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" fill="#2C8462" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" fill="#165A45" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" fill="#14392C" />
    <g transform="translate(310 136) scale(1.2)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#8A6242" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#6B4930" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#6B4930" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-30 30 C-10 38 10 38 31 30" stroke="#E9D9B4" strokeWidth="4" fill="none" />
    <path d="M12 35 v34 M17 35 v28" stroke="#E9D9B4" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-14 -68 C-16 -84 -10 -86 -9 -82 C-4 -86 4 -86 9 -82 C10 -86 16 -84 14 -68 C12 -76 -12 -76 -14 -68Z" fill="#4A3324" />
    <path d="M-13 -62 C-12 -46 -6 -40 0 -40 C6 -40 12 -46 13 -62 C8 -54 -8 -54 -13 -62Z" fill="#4A3324" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#8A6242" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#6B4930" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.72" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function FrancisHero(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#0F5A43" />
    <stop offset=".45" stopColor="#3FA377" />
    <stop offset=".8" stopColor="#FBE7A4" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF6D0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF6D0" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M200 89 L639 122 L632 170Z" fill="#FFF6D0" opacity=".13" />
    <path d="M200 89 L563 337 L534 375Z" fill="#FFF6D0" opacity=".13" />
    <path d="M200 89 L391 486 L346 504Z" fill="#FFF6D0" opacity=".13" />
    <path d="M200 89 L167 528 L119 522Z" fill="#FFF6D0" opacity=".13" />
    <path d="M200 89 L-48 453 L-86 423Z" fill="#FFF6D0" opacity=".13" />
    <path d="M200 89 L-196 280 L-215 235Z" fill="#FFF6D0" opacity=".13" />
    <path d="M200 89 L-239 56 L-232 8Z" fill="#FFF6D0" opacity=".13" />
    <path d="M200 89 L-163 -159 L-134 -197Z" fill="#FFF6D0" opacity=".13" />
    <path d="M200 89 L9 -307 L54 -326Z" fill="#FFF6D0" opacity=".13" />
    <path d="M200 89 L233 -350 L281 -343Z" fill="#FFF6D0" opacity=".13" />
    <path d="M200 89 L448 -274 L486 -245Z" fill="#FFF6D0" opacity=".13" />
    <path d="M200 89 L596 -102 L615 -57Z" fill="#FFF6D0" opacity=".13" />
    <circle cx="200" cy="89" r="149" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="89" r="51" fill="#FFDB74" />
    <path d="M48 79 q6 -6 10 0 q4 -6 10 0 M88 56 q5 -5 8 0 q3 -5 8 0" stroke="#FFF6D0" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" fill="#62B488" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" fill="#2C8462" />
    <g transform="translate(344.0 225.16744186046515) scale(0.7857142857142857)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#165A45" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#14392C" /></g>
    <g transform="translate(368.0 228.46744186046516) scale(1.0)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#165A45" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#14392C" /></g>
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" fill="#165A45" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" fill="#14392C" />
    <g transform="translate(200 206) scale(1.75)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#8A6242" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#6B4930" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#6B4930" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-30 30 C-10 38 10 38 31 30" stroke="#E9D9B4" strokeWidth="4" fill="none" />
    <path d="M12 35 v34 M17 35 v28" stroke="#E9D9B4" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-14 -68 C-16 -84 -10 -86 -9 -82 C-4 -86 4 -86 9 -82 C10 -86 16 -84 14 -68 C12 -76 -12 -76 -14 -68Z" fill="#4A3324" />
    <path d="M-13 -62 C-12 -46 -6 -40 0 -40 C6 -40 12 -46 13 -62 C8 -54 -8 -54 -13 -62Z" fill="#4A3324" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#8A6242" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#6B4930" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g>
    <g transform="translate(66 236) scale(0.95)">
    <path d="M-34 0 v-24 l14 -12 14 12 v24z" fill="#FBF4E2" />
    <path d="M-37 -23 L-20 -39 L22 -39 L32 -23Z" fill="#A7593F" />
    <path d="M-6 0 v-23 h38 v23z" fill="#EBDDBF" />
    <path d="M2 -23 v-32 h17 v32z" fill="#FBF4E2" />
    <path d="M12 -23 v-32 h7 v32z" fill="#DCCBA6" />
    <path d="M-1 -54 L10.5 -74 L22 -54Z" fill="#A7593F" />
    <path d="M10.5 -74 v-14 M6 -83 h9" stroke="#FFFFFF" strokeWidth="2.5" />
    <path d="M-25 0 v-11 a5 5 0 0 1 10 0 v11z M7 -40 a3.5 3.5 0 0 1 7 0 v7 h-7z M8 -5 v-7 a4 4 0 0 1 8 0 v7z M21 -5 v-7 a4 4 0 0 1 8 0 v7z" fill="#C98A2E" /></g></svg>
  );
}

export function JoanPortrait(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 166 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#0B3D36" />
    <stop offset=".45" stopColor="#23796A" />
    <stop offset=".8" stopColor="#CDE9C8" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#F4FFE8" stopOpacity=".95" />
    <stop offset="1" stopColor="#F4FFE8" stopOpacity="0" /></radialGradient></defs>
    <rect width="166" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M83 75 L265 88 L262 108Z" fill="#F4FFE8" opacity=".13" />
    <path d="M83 75 L234 178 L222 194Z" fill="#F4FFE8" opacity=".13" />
    <path d="M83 75 L162 239 L144 247Z" fill="#F4FFE8" opacity=".13" />
    <path d="M83 75 L69 257 L49 254Z" fill="#F4FFE8" opacity=".13" />
    <path d="M83 75 L-20 226 L-36 213Z" fill="#F4FFE8" opacity=".13" />
    <path d="M83 75 L-82 154 L-89 135Z" fill="#F4FFE8" opacity=".13" />
    <path d="M83 75 L-99 61 L-96 41Z" fill="#F4FFE8" opacity=".13" />
    <path d="M83 75 L-68 -28 L-56 -44Z" fill="#F4FFE8" opacity=".13" />
    <path d="M83 75 L4 -90 L22 -97Z" fill="#F4FFE8" opacity=".13" />
    <path d="M83 75 L97 -107 L117 -105Z" fill="#F4FFE8" opacity=".13" />
    <path d="M83 75 L186 -76 L202 -64Z" fill="#F4FFE8" opacity=".13" />
    <path d="M83 75 L248 -4 L255 14Z" fill="#F4FFE8" opacity=".13" />
    <circle cx="83" cy="75" r="77" fill={"url(#" + u + "g1)"} />
    <circle cx="83" cy="75" r="27" fill="#FFE59A" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" fill="#4FA08A" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" fill="#25705F" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" fill="#134C41" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" fill="#0B332C" />
    <g transform="translate(83 134) scale(1.16)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-19 -66 C-21 -92 21 -92 19 -66 L20 -46 H-20Z" fill="#6B3F22" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#9A3E33" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#74291F" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#74291F" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-24 -28 C-30 0 -26 24 -20 34 H20 C26 24 30 0 24 -28 C10 -20 -10 -20 -24 -28Z" fill="#B9C2C4" />
    <path d="M4 -23 C16 -22 26 0 20 34 H4Z" fill="#8F9A9E" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-15 -64 C-18 -88 18 -88 15 -64 C12 -78 -10 -80 -15 -64Z" fill="#7C4A2A" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#9A3E33" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#74291F" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g></svg>
  );
}

export function JoanWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#0B3D36" />
    <stop offset=".45" stopColor="#23796A" />
    <stop offset=".8" stopColor="#CDE9C8" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#F4FFE8" stopOpacity=".95" />
    <stop offset="1" stopColor="#F4FFE8" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M310 57 L749 90 L742 138Z" fill="#F4FFE8" opacity=".13" />
    <path d="M310 57 L673 305 L644 344Z" fill="#F4FFE8" opacity=".13" />
    <path d="M310 57 L501 454 L456 472Z" fill="#F4FFE8" opacity=".13" />
    <path d="M310 57 L277 496 L229 490Z" fill="#F4FFE8" opacity=".13" />
    <path d="M310 57 L62 421 L24 391Z" fill="#F4FFE8" opacity=".13" />
    <path d="M310 57 L-86 248 L-105 203Z" fill="#F4FFE8" opacity=".13" />
    <path d="M310 57 L-129 24 L-122 -24Z" fill="#F4FFE8" opacity=".13" />
    <path d="M310 57 L-53 -191 L-24 -229Z" fill="#F4FFE8" opacity=".13" />
    <path d="M310 57 L119 -339 L164 -358Z" fill="#F4FFE8" opacity=".13" />
    <path d="M310 57 L343 -382 L391 -375Z" fill="#F4FFE8" opacity=".13" />
    <path d="M310 57 L558 -306 L596 -277Z" fill="#F4FFE8" opacity=".13" />
    <path d="M310 57 L706 -134 L725 -89Z" fill="#F4FFE8" opacity=".13" />
    <circle cx="310" cy="57" r="100" fill={"url(#" + u + "g1)"} />
    <circle cx="310" cy="57" r="34" fill="#FFE59A" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" fill="#4FA08A" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" fill="#25705F" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" fill="#134C41" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" fill="#0B332C" />
    <g transform="translate(310 136) scale(1.2)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-19 -66 C-21 -92 21 -92 19 -66 L20 -46 H-20Z" fill="#6B3F22" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#9A3E33" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#74291F" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#74291F" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-24 -28 C-30 0 -26 24 -20 34 H20 C26 24 30 0 24 -28 C10 -20 -10 -20 -24 -28Z" fill="#B9C2C4" />
    <path d="M4 -23 C16 -22 26 0 20 34 H4Z" fill="#8F9A9E" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-15 -64 C-18 -88 18 -88 15 -64 C12 -78 -10 -80 -15 -64Z" fill="#7C4A2A" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#9A3E33" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#74291F" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.72" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function JoanHero(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#0B3D36" />
    <stop offset=".45" stopColor="#23796A" />
    <stop offset=".8" stopColor="#CDE9C8" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#F4FFE8" stopOpacity=".95" />
    <stop offset="1" stopColor="#F4FFE8" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M200 89 L639 122 L632 170Z" fill="#F4FFE8" opacity=".13" />
    <path d="M200 89 L563 337 L534 375Z" fill="#F4FFE8" opacity=".13" />
    <path d="M200 89 L391 486 L346 504Z" fill="#F4FFE8" opacity=".13" />
    <path d="M200 89 L167 528 L119 522Z" fill="#F4FFE8" opacity=".13" />
    <path d="M200 89 L-48 453 L-86 423Z" fill="#F4FFE8" opacity=".13" />
    <path d="M200 89 L-196 280 L-215 235Z" fill="#F4FFE8" opacity=".13" />
    <path d="M200 89 L-239 56 L-232 8Z" fill="#F4FFE8" opacity=".13" />
    <path d="M200 89 L-163 -159 L-134 -197Z" fill="#F4FFE8" opacity=".13" />
    <path d="M200 89 L9 -307 L54 -326Z" fill="#F4FFE8" opacity=".13" />
    <path d="M200 89 L233 -350 L281 -343Z" fill="#F4FFE8" opacity=".13" />
    <path d="M200 89 L448 -274 L486 -245Z" fill="#F4FFE8" opacity=".13" />
    <path d="M200 89 L596 -102 L615 -57Z" fill="#F4FFE8" opacity=".13" />
    <circle cx="200" cy="89" r="149" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="89" r="51" fill="#FFE59A" />
    <path d="M48 79 q6 -6 10 0 q4 -6 10 0 M88 56 q5 -5 8 0 q3 -5 8 0" stroke="#F4FFE8" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" fill="#4FA08A" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" fill="#25705F" />
    <g transform="translate(344.0 225.16744186046515) scale(0.7857142857142857)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#134C41" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#0B332C" /></g>
    <g transform="translate(368.0 228.46744186046516) scale(1.0)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#134C41" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#0B332C" /></g>
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" fill="#134C41" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" fill="#0B332C" />
    <g transform="translate(200 206) scale(1.75)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-19 -66 C-21 -92 21 -92 19 -66 L20 -46 H-20Z" fill="#6B3F22" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#9A3E33" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#74291F" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#74291F" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-24 -28 C-30 0 -26 24 -20 34 H20 C26 24 30 0 24 -28 C10 -20 -10 -20 -24 -28Z" fill="#B9C2C4" />
    <path d="M4 -23 C16 -22 26 0 20 34 H4Z" fill="#8F9A9E" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-15 -64 C-18 -88 18 -88 15 -64 C12 -78 -10 -80 -15 -64Z" fill="#7C4A2A" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#9A3E33" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#74291F" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g>
    <g transform="translate(66 236) scale(0.95)">
    <path d="M-34 0 v-24 l14 -12 14 12 v24z" fill="#FBF4E2" />
    <path d="M-37 -23 L-20 -39 L22 -39 L32 -23Z" fill="#A7593F" />
    <path d="M-6 0 v-23 h38 v23z" fill="#EBDDBF" />
    <path d="M2 -23 v-32 h17 v32z" fill="#FBF4E2" />
    <path d="M12 -23 v-32 h7 v32z" fill="#DCCBA6" />
    <path d="M-1 -54 L10.5 -74 L22 -54Z" fill="#A7593F" />
    <path d="M10.5 -74 v-14 M6 -83 h9" stroke="#FFFFFF" strokeWidth="2.5" />
    <path d="M-25 0 v-11 a5 5 0 0 1 10 0 v11z M7 -40 a3.5 3.5 0 0 1 7 0 v7 h-7z M8 -5 v-7 a4 4 0 0 1 8 0 v7z M21 -5 v-7 a4 4 0 0 1 8 0 v7z" fill="#C98A2E" /></g></svg>
  );
}

export function ClarePortrait(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 166 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#4C6B2C" />
    <stop offset=".45" stopColor="#8FB257" />
    <stop offset=".8" stopColor="#FBF0BE" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFCE0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFCE0" stopOpacity="0" /></radialGradient></defs>
    <rect width="166" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M83 75 L265 88 L262 108Z" fill="#FFFCE0" opacity=".13" />
    <path d="M83 75 L234 178 L222 194Z" fill="#FFFCE0" opacity=".13" />
    <path d="M83 75 L162 239 L144 247Z" fill="#FFFCE0" opacity=".13" />
    <path d="M83 75 L69 257 L49 254Z" fill="#FFFCE0" opacity=".13" />
    <path d="M83 75 L-20 226 L-36 213Z" fill="#FFFCE0" opacity=".13" />
    <path d="M83 75 L-82 154 L-89 135Z" fill="#FFFCE0" opacity=".13" />
    <path d="M83 75 L-99 61 L-96 41Z" fill="#FFFCE0" opacity=".13" />
    <path d="M83 75 L-68 -28 L-56 -44Z" fill="#FFFCE0" opacity=".13" />
    <path d="M83 75 L4 -90 L22 -97Z" fill="#FFFCE0" opacity=".13" />
    <path d="M83 75 L97 -107 L117 -105Z" fill="#FFFCE0" opacity=".13" />
    <path d="M83 75 L186 -76 L202 -64Z" fill="#FFFCE0" opacity=".13" />
    <path d="M83 75 L248 -4 L255 14Z" fill="#FFFCE0" opacity=".13" />
    <circle cx="83" cy="75" r="77" fill={"url(#" + u + "g1)"} />
    <circle cx="83" cy="75" r="27" fill="#FFEFB0" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" fill="#A9BF6A" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" fill="#6B9154" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" fill="#356A48" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" fill="#174635" />
    <g transform="translate(83 134) scale(1.16)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-22 -64 C-24 -96 24 -96 22 -64 C24 -46 30 -34 36 -18 L-36 -18 C-30 -34 -24 -46 -22 -64Z" fill="#5B4433" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#7A5E48" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#5B4433" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#5B4433" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-30 30 C-10 38 10 38 31 30" stroke="#E9D9B4" strokeWidth="4" fill="none" />
    <path d="M12 35 v34 M17 35 v28" stroke="#E9D9B4" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M-18 -70 C-18 -92 18 -92 18 -70 L21 -38 C10 -24 -10 -24 -21 -38Z" fill="#FBF6EA" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#7A5E48" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#5B4433" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g></svg>
  );
}

export function ClareWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#4C6B2C" />
    <stop offset=".45" stopColor="#8FB257" />
    <stop offset=".8" stopColor="#FBF0BE" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFCE0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFCE0" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M310 57 L749 90 L742 138Z" fill="#FFFCE0" opacity=".13" />
    <path d="M310 57 L673 305 L644 344Z" fill="#FFFCE0" opacity=".13" />
    <path d="M310 57 L501 454 L456 472Z" fill="#FFFCE0" opacity=".13" />
    <path d="M310 57 L277 496 L229 490Z" fill="#FFFCE0" opacity=".13" />
    <path d="M310 57 L62 421 L24 391Z" fill="#FFFCE0" opacity=".13" />
    <path d="M310 57 L-86 248 L-105 203Z" fill="#FFFCE0" opacity=".13" />
    <path d="M310 57 L-129 24 L-122 -24Z" fill="#FFFCE0" opacity=".13" />
    <path d="M310 57 L-53 -191 L-24 -229Z" fill="#FFFCE0" opacity=".13" />
    <path d="M310 57 L119 -339 L164 -358Z" fill="#FFFCE0" opacity=".13" />
    <path d="M310 57 L343 -382 L391 -375Z" fill="#FFFCE0" opacity=".13" />
    <path d="M310 57 L558 -306 L596 -277Z" fill="#FFFCE0" opacity=".13" />
    <path d="M310 57 L706 -134 L725 -89Z" fill="#FFFCE0" opacity=".13" />
    <circle cx="310" cy="57" r="100" fill={"url(#" + u + "g1)"} />
    <circle cx="310" cy="57" r="34" fill="#FFEFB0" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" fill="#A9BF6A" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" fill="#6B9154" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" fill="#356A48" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" fill="#174635" />
    <g transform="translate(310 136) scale(1.2)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-22 -64 C-24 -96 24 -96 22 -64 C24 -46 30 -34 36 -18 L-36 -18 C-30 -34 -24 -46 -22 -64Z" fill="#5B4433" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#7A5E48" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#5B4433" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#5B4433" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-30 30 C-10 38 10 38 31 30" stroke="#E9D9B4" strokeWidth="4" fill="none" />
    <path d="M12 35 v34 M17 35 v28" stroke="#E9D9B4" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M-18 -70 C-18 -92 18 -92 18 -70 L21 -38 C10 -24 -10 -24 -21 -38Z" fill="#FBF6EA" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#7A5E48" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#5B4433" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.72" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function ClareHero(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#4C6B2C" />
    <stop offset=".45" stopColor="#8FB257" />
    <stop offset=".8" stopColor="#FBF0BE" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFCE0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFCE0" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M200 89 L639 122 L632 170Z" fill="#FFFCE0" opacity=".13" />
    <path d="M200 89 L563 337 L534 375Z" fill="#FFFCE0" opacity=".13" />
    <path d="M200 89 L391 486 L346 504Z" fill="#FFFCE0" opacity=".13" />
    <path d="M200 89 L167 528 L119 522Z" fill="#FFFCE0" opacity=".13" />
    <path d="M200 89 L-48 453 L-86 423Z" fill="#FFFCE0" opacity=".13" />
    <path d="M200 89 L-196 280 L-215 235Z" fill="#FFFCE0" opacity=".13" />
    <path d="M200 89 L-239 56 L-232 8Z" fill="#FFFCE0" opacity=".13" />
    <path d="M200 89 L-163 -159 L-134 -197Z" fill="#FFFCE0" opacity=".13" />
    <path d="M200 89 L9 -307 L54 -326Z" fill="#FFFCE0" opacity=".13" />
    <path d="M200 89 L233 -350 L281 -343Z" fill="#FFFCE0" opacity=".13" />
    <path d="M200 89 L448 -274 L486 -245Z" fill="#FFFCE0" opacity=".13" />
    <path d="M200 89 L596 -102 L615 -57Z" fill="#FFFCE0" opacity=".13" />
    <circle cx="200" cy="89" r="149" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="89" r="51" fill="#FFEFB0" />
    <path d="M48 79 q6 -6 10 0 q4 -6 10 0 M88 56 q5 -5 8 0 q3 -5 8 0" stroke="#FFFCE0" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" fill="#A9BF6A" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" fill="#6B9154" />
    <g transform="translate(344.0 225.16744186046515) scale(0.7857142857142857)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#356A48" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#174635" /></g>
    <g transform="translate(368.0 228.46744186046516) scale(1.0)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#356A48" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#174635" /></g>
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" fill="#356A48" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" fill="#174635" />
    <g transform="translate(200 206) scale(1.75)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-22 -64 C-24 -96 24 -96 22 -64 C24 -46 30 -34 36 -18 L-36 -18 C-30 -34 -24 -46 -22 -64Z" fill="#5B4433" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#7A5E48" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#5B4433" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#5B4433" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-30 30 C-10 38 10 38 31 30" stroke="#E9D9B4" strokeWidth="4" fill="none" />
    <path d="M12 35 v34 M17 35 v28" stroke="#E9D9B4" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M-18 -70 C-18 -92 18 -92 18 -70 L21 -38 C10 -24 -10 -24 -21 -38Z" fill="#FBF6EA" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#7A5E48" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#5B4433" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g>
    <g transform="translate(66 236) scale(0.95)">
    <path d="M-34 0 v-24 l14 -12 14 12 v24z" fill="#FBF4E2" />
    <path d="M-37 -23 L-20 -39 L22 -39 L32 -23Z" fill="#A7593F" />
    <path d="M-6 0 v-23 h38 v23z" fill="#EBDDBF" />
    <path d="M2 -23 v-32 h17 v32z" fill="#FBF4E2" />
    <path d="M12 -23 v-32 h7 v32z" fill="#DCCBA6" />
    <path d="M-1 -54 L10.5 -74 L22 -54Z" fill="#A7593F" />
    <path d="M10.5 -74 v-14 M6 -83 h9" stroke="#FFFFFF" strokeWidth="2.5" />
    <path d="M-25 0 v-11 a5 5 0 0 1 10 0 v11z M7 -40 a3.5 3.5 0 0 1 7 0 v7 h-7z M8 -5 v-7 a4 4 0 0 1 8 0 v7z M21 -5 v-7 a4 4 0 0 1 8 0 v7z" fill="#C98A2E" /></g></svg>
  );
}

export function KolbePortrait(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 166 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#8C5E14" />
    <stop offset=".45" stopColor="#D99E34" />
    <stop offset=".8" stopColor="#FFE9AE" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF7DA" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF7DA" stopOpacity="0" /></radialGradient></defs>
    <rect width="166" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M83 75 L265 88 L262 108Z" fill="#FFF7DA" opacity=".13" />
    <path d="M83 75 L234 178 L222 194Z" fill="#FFF7DA" opacity=".13" />
    <path d="M83 75 L162 239 L144 247Z" fill="#FFF7DA" opacity=".13" />
    <path d="M83 75 L69 257 L49 254Z" fill="#FFF7DA" opacity=".13" />
    <path d="M83 75 L-20 226 L-36 213Z" fill="#FFF7DA" opacity=".13" />
    <path d="M83 75 L-82 154 L-89 135Z" fill="#FFF7DA" opacity=".13" />
    <path d="M83 75 L-99 61 L-96 41Z" fill="#FFF7DA" opacity=".13" />
    <path d="M83 75 L-68 -28 L-56 -44Z" fill="#FFF7DA" opacity=".13" />
    <path d="M83 75 L4 -90 L22 -97Z" fill="#FFF7DA" opacity=".13" />
    <path d="M83 75 L97 -107 L117 -105Z" fill="#FFF7DA" opacity=".13" />
    <path d="M83 75 L186 -76 L202 -64Z" fill="#FFF7DA" opacity=".13" />
    <path d="M83 75 L248 -4 L255 14Z" fill="#FFF7DA" opacity=".13" />
    <circle cx="83" cy="75" r="77" fill={"url(#" + u + "g1)"} />
    <circle cx="83" cy="75" r="27" fill="#FFF0C2" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 145 C30 165 56 162 83 145 S136 127 171 152 V225 H-5Z" fill="#C08F36" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 163 C30 143 56 146 83 163 S136 181 171 156 V225 H-5Z" fill="#7E7434" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 180 C30 200 56 196 83 180 S136 162 171 187 V225 H-5Z" fill="#375F41" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 197 C30 178 56 181 83 197 S136 216 171 191 V225 H-5Z" fill="#173F31" />
    <g transform="translate(83 134) scale(1.16)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#3A3C42" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#27282D" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#27282D" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-14 -68 C-16 -84 -10 -86 -9 -82 C-4 -86 4 -86 9 -82 C10 -86 16 -84 14 -68 C12 -76 -12 -76 -14 -68Z" fill="#4A3324" />
    <path d="M-13 -62 C-12 -46 -6 -40 0 -40 C6 -40 12 -46 13 -62 C8 -54 -8 -54 -13 -62Z" fill="#4A3324" />
    <path d="M-11 -67 h8 v6 h-8z M3 -67 h8 v6 h-8z M-3 -65 h6" stroke="#2A2A2A" strokeWidth="1.3" fill="none" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#3A3C42" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#27282D" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g></svg>
  );
}

export function KolbeWide(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#8C5E14" />
    <stop offset=".45" stopColor="#D99E34" />
    <stop offset=".8" stopColor="#FFE9AE" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF7DA" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF7DA" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g0)"} />
    <path d="M310 57 L749 90 L742 138Z" fill="#FFF7DA" opacity=".13" />
    <path d="M310 57 L673 305 L644 344Z" fill="#FFF7DA" opacity=".13" />
    <path d="M310 57 L501 454 L456 472Z" fill="#FFF7DA" opacity=".13" />
    <path d="M310 57 L277 496 L229 490Z" fill="#FFF7DA" opacity=".13" />
    <path d="M310 57 L62 421 L24 391Z" fill="#FFF7DA" opacity=".13" />
    <path d="M310 57 L-86 248 L-105 203Z" fill="#FFF7DA" opacity=".13" />
    <path d="M310 57 L-129 24 L-122 -24Z" fill="#FFF7DA" opacity=".13" />
    <path d="M310 57 L-53 -191 L-24 -229Z" fill="#FFF7DA" opacity=".13" />
    <path d="M310 57 L119 -339 L164 -358Z" fill="#FFF7DA" opacity=".13" />
    <path d="M310 57 L343 -382 L391 -375Z" fill="#FFF7DA" opacity=".13" />
    <path d="M310 57 L558 -306 L596 -277Z" fill="#FFF7DA" opacity=".13" />
    <path d="M310 57 L706 -134 L725 -89Z" fill="#FFF7DA" opacity=".13" />
    <circle cx="310" cy="57" r="100" fill={"url(#" + u + "g1)"} />
    <circle cx="310" cy="57" r="34" fill="#FFF0C2" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 110 C72 130 136 126 200 110 S328 92 405 117 V225 H-5Z" fill="#C08F36" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 136 C72 116 136 119 200 136 S328 154 405 129 V225 H-5Z" fill="#7E7434" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 161 C72 181 136 178 200 161 S328 143 405 168 V225 H-5Z" fill="#375F41" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 187 C72 167 136 170 200 187 S328 205 405 180 V225 H-5Z" fill="#173F31" />
    <g transform="translate(310 136) scale(1.2)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#3A3C42" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#27282D" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#27282D" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-14 -68 C-16 -84 -10 -86 -9 -82 C-4 -86 4 -86 9 -82 C10 -86 16 -84 14 -68 C12 -76 -12 -76 -14 -68Z" fill="#4A3324" />
    <path d="M-13 -62 C-12 -46 -6 -40 0 -40 C6 -40 12 -46 13 -62 C8 -54 -8 -54 -13 -62Z" fill="#4A3324" />
    <path d="M-11 -67 h8 v6 h-8z M3 -67 h8 v6 h-8z M-3 -65 h6" stroke="#2A2A2A" strokeWidth="1.3" fill="none" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#3A3C42" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#27282D" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.72" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="220" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function KolbeHero(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#8C5E14" />
    <stop offset=".45" stopColor="#D99E34" />
    <stop offset=".8" stopColor="#FFE9AE" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF7DA" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF7DA" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="330" fill={"url(#" + u + "g0)"} />
    <path d="M200 89 L639 122 L632 170Z" fill="#FFF7DA" opacity=".13" />
    <path d="M200 89 L563 337 L534 375Z" fill="#FFF7DA" opacity=".13" />
    <path d="M200 89 L391 486 L346 504Z" fill="#FFF7DA" opacity=".13" />
    <path d="M200 89 L167 528 L119 522Z" fill="#FFF7DA" opacity=".13" />
    <path d="M200 89 L-48 453 L-86 423Z" fill="#FFF7DA" opacity=".13" />
    <path d="M200 89 L-196 280 L-215 235Z" fill="#FFF7DA" opacity=".13" />
    <path d="M200 89 L-239 56 L-232 8Z" fill="#FFF7DA" opacity=".13" />
    <path d="M200 89 L-163 -159 L-134 -197Z" fill="#FFF7DA" opacity=".13" />
    <path d="M200 89 L9 -307 L54 -326Z" fill="#FFF7DA" opacity=".13" />
    <path d="M200 89 L233 -350 L281 -343Z" fill="#FFF7DA" opacity=".13" />
    <path d="M200 89 L448 -274 L486 -245Z" fill="#FFF7DA" opacity=".13" />
    <path d="M200 89 L596 -102 L615 -57Z" fill="#FFF7DA" opacity=".13" />
    <circle cx="200" cy="89" r="149" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="89" r="51" fill="#FFF0C2" />
    <path d="M48 79 q6 -6 10 0 q4 -6 10 0 M88 56 q5 -5 8 0 q3 -5 8 0" stroke="#FFF7DA" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 185 C72 214 136 210 200 185 S328 158 405 195 V335 H-5Z" fill="#C08F36" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 219 C72 189 136 194 200 219 S328 246 405 209 V335 H-5Z" fill="#7E7434" />
    <g transform="translate(344.0 225.16744186046515) scale(0.7857142857142857)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#375F41" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#173F31" /></g>
    <g transform="translate(368.0 228.46744186046516) scale(1.0)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#375F41" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#173F31" /></g>
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 252 C72 282 136 277 200 252 S328 225 405 262 V335 H-5Z" fill="#375F41" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 286 C72 256 136 261 200 286 S328 313 405 276 V335 H-5Z" fill="#173F31" />
    <g transform="translate(200 206) scale(1.75)">
    <circle cy="-66" r="37" fill="#F6DD9A" opacity=".55" />
    <circle cy="-66" r="31" fill="#F3CC72" />
    <circle cy="-66" r="27" fill="#FBEBBF" />
    <path d="M-7 -52 h14 v18 h-14z" fill="#DDAE84" />
    <path d="M-20 -36 C-38 -30 -44 0 -52 92 H52 C44 0 38 -30 20 -36 C10 -30 -10 -30 -20 -36Z" fill="#3A3C42" />
    <path d="M8 -33 C30 -34 44 0 52 92 H18 C24 40 22 -4 8 -33Z" fill="#27282D" />
    <path d="M-26 92 C-22 50 -20 20 -22 0 M-6 92 C-4 60 -4 40 -5 26" stroke="#27282D" strokeWidth="2.5" fill="none" opacity=".7" />
    <path d="M-13.5 -70 C-14 -86 14 -86 13.5 -70 C14 -56 7 -46 0 -46 C-7 -46 -14 -56 -13.5 -70Z" fill="#EFC9A2" />
    <path d="M3 -82 C14 -82 14 -74 13.5 -70 C14 -56 7 -46 0 -46 C8 -54 9 -70 3 -82Z" fill="#DDAE84" opacity=".55" />
    <path d="M-14 -68 C-16 -84 -10 -86 -9 -82 C-4 -86 4 -86 9 -82 C10 -86 16 -84 14 -68 C12 -76 -12 -76 -14 -68Z" fill="#4A3324" />
    <path d="M-13 -62 C-12 -46 -6 -40 0 -40 C6 -40 12 -46 13 -62 C8 -54 -8 -54 -13 -62Z" fill="#4A3324" />
    <path d="M-11 -67 h8 v6 h-8z M3 -67 h8 v6 h-8z M-3 -65 h6" stroke="#2A2A2A" strokeWidth="1.3" fill="none" />
    <path d="M-9 -66 q3 2.5 6 0 M3 -66 q3 2.5 6 0 M-9 -71 q3 -2 6 0 M3 -71 q3 -2 6 0" stroke="#4A2E1E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M0 -64 v5 h2" stroke="#B98258" strokeWidth="1.2" fill="none" />
    <path d="M-3 -54 q3 2 6 0" stroke="#9A4B3C" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M-40 14 C-30 26 -14 20 -3 8 L-6 -4 C-18 0 -26 -8 -32 -16Z" fill="#3A3C42" />
    <path d="M40 14 C30 26 14 20 3 8 L6 -4 C18 0 26 -8 32 -16Z" fill="#27282D" />
    <path d="M-6 8 C-8 -8 -3 -18 0 -21 C3 -18 8 -8 6 8 C3 11 -3 11 -6 8Z" fill="#EFC9A2" />
    <path d="M0 -21 C3 -18 8 -8 6 8 C4 10 2 10 0 10Z" fill="#DDAE84" /></g>
    <g transform="translate(66 236) scale(0.95)">
    <path d="M-34 0 v-24 l14 -12 14 12 v24z" fill="#FBF4E2" />
    <path d="M-37 -23 L-20 -39 L22 -39 L32 -23Z" fill="#A7593F" />
    <path d="M-6 0 v-23 h38 v23z" fill="#EBDDBF" />
    <path d="M2 -23 v-32 h17 v32z" fill="#FBF4E2" />
    <path d="M12 -23 v-32 h7 v32z" fill="#DCCBA6" />
    <path d="M-1 -54 L10.5 -74 L22 -54Z" fill="#A7593F" />
    <path d="M10.5 -74 v-14 M6 -83 h9" stroke="#FFFFFF" strokeWidth="2.5" />
    <path d="M-25 0 v-11 a5 5 0 0 1 10 0 v11z M7 -40 a3.5 3.5 0 0 1 7 0 v7 h-7z M8 -5 v-7 a4 4 0 0 1 8 0 v7z M21 -5 v-7 a4 4 0 0 1 8 0 v7z" fill="#C98A2E" /></g></svg>
  );
}
