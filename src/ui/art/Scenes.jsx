// Artwork, drawn in code. Each drawing is a normal React component: <Name className="..." />
import { useId } from "react";

const useSafeId = () => useId().replace(/\W/g, "") + "-";

export function HomeScene(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#2F6553" />
    <stop offset=".45" stopColor="#A9BC93" />
    <stop offset=".8" stopColor="#F8E2AC" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF3CF" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF3CF" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g0)"} />
    <path d="M280 101 L719 134 L712 182Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 101 L643 349 L614 387Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 101 L471 497 L426 516Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 101 L247 540 L199 533Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 101 L32 464 L-6 435Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 101 L-116 292 L-135 247Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 101 L-159 68 L-152 20Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 101 L-83 -147 L-54 -186Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 101 L89 -296 L134 -314Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 101 L313 -338 L361 -332Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 101 L528 -263 L566 -233Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 101 L676 -90 L695 -45Z" fill="#FFF3CF" opacity=".13" />
    <circle cx="280" cy="101" r="117" fill={"url(#" + u + "g1)"} />
    <circle cx="280" cy="101" r="40" fill="#F0C15A" />
    <path d="M-5 140 C72 165 136 161 200 140 S328 117 405 148 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 140 C72 165 136 161 200 140 S328 117 405 148 V285 H-5Z" fill="#A3BD9C" />
    <path d="M-5 173 C72 147 136 152 200 173 S328 196 405 164 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 173 C72 147 136 152 200 173 S328 196 405 164 V285 H-5Z" fill="#6F9A7F" />
    <g transform="translate(344.0 178.1581395348837) scale(0.6666666666666666)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#3E705B" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#14392C" /></g>
    <g transform="translate(368.0 180.9581395348837) scale(0.8484848484848485)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#3E705B" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#14392C" /></g>
    <path d="M-5 205 C72 230 136 226 200 205 S328 182 405 214 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 205 C72 230 136 226 200 205 S328 182 405 214 V285 H-5Z" fill="#3E705B" />
    <path d="M-5 238 C72 212 136 217 200 238 S328 261 405 229 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 238 C72 212 136 217 200 238 S328 261 405 229 V285 H-5Z" fill="#14392C" />
    <g transform="translate(72 168) scale(0.8)">
    <path d="M-34 0 v-24 l14 -12 14 12 v24z" fill="#FBF4E2" />
    <path d="M-37 -23 L-20 -39 L22 -39 L32 -23Z" fill="#A7593F" />
    <path d="M-6 0 v-23 h38 v23z" fill="#EBDDBF" />
    <path d="M2 -23 v-32 h17 v32z" fill="#FBF4E2" />
    <path d="M12 -23 v-32 h7 v32z" fill="#DCCBA6" />
    <path d="M-1 -54 L10.5 -74 L22 -54Z" fill="#A7593F" />
    <path d="M10.5 -74 v-14 M6 -83 h9" stroke="#F0C15A" strokeWidth="2.5" />
    <path d="M-25 0 v-11 a5 5 0 0 1 10 0 v11z M7 -40 a3.5 3.5 0 0 1 7 0 v7 h-7z M8 -5 v-7 a4 4 0 0 1 8 0 v7z M21 -5 v-7 a4 4 0 0 1 8 0 v7z" fill="#C98A2E" /></g>
    <g transform="translate(196 94) scale(0.6)">
    <path d="M-34 8 C-20 -2 -8 -2 0 6 C2 -14 14 -28 34 -32 C34 -14 28 0 18 8 C28 8 34 12 38 16 C24 24 4 28 -10 20 C-20 18 -28 14 -34 8Z" fill="#FFFFFF" />
    <path d="M0 6 C6 -8 18 -20 34 -32 C34 -14 28 0 18 8 C10 12 4 12 0 6Z" fill="#DDE8E0" />
    <path d="M-2 4 C-14 -8 -16 -22 -10 -34 C0 -26 6 -14 6 -4Z" fill="#F1F5EE" />
    <path d="M-34 8 l-7 2 6 3z" fill="#E0A03C" />
    <circle cx="-25" cy="8" r="1.6" fill="#1A2821" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.55" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function NightScene(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 390" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#0A1F22" />
    <stop offset=".45" stopColor="#173F42" />
    <stop offset=".8" stopColor="#4A7A70" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#F6E8C6" stopOpacity=".95" />
    <stop offset="1" stopColor="#F6E8C6" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="390" fill={"url(#" + u + "g0)"} />
    <circle cx="73" cy="41" r="1.5" fill="#F6E8C6" opacity="0.55" />
    <circle cx="146" cy="82" r="2.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="219" cy="123" r="1.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="292" cy="164" r="1.5" fill="#F6E8C6" opacity="0.4" />
    <circle cx="365" cy="10" r="2.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="38" cy="51" r="1.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="111" cy="92" r="1.5" fill="#F6E8C6" opacity="0.85" />
    <circle cx="184" cy="133" r="2.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="257" cy="174" r="1.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="330" cy="20" r="1.5" fill="#F6E8C6" opacity="0.7" />
    <circle cx="3" cy="61" r="2.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="76" cy="102" r="1.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="149" cy="143" r="1.5" fill="#F6E8C6" opacity="0.55" />
    <circle cx="222" cy="184" r="2.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="295" cy="30" r="1.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="368" cy="71" r="1.5" fill="#F6E8C6" opacity="0.4" />
    <circle cx="41" cy="112" r="2.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="114" cy="153" r="1.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="187" cy="194" r="1.5" fill="#F6E8C6" opacity="0.85" />
    <circle cx="260" cy="40" r="2.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="333" cy="81" r="1.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="6" cy="122" r="1.5" fill="#F6E8C6" opacity="0.7" />
    <circle cx="79" cy="163" r="2.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="152" cy="9" r="1.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="225" cy="50" r="1.5" fill="#F6E8C6" opacity="0.55" />
    <path d="M200 148 L639 181 L632 229Z" fill="#F6E8C6" opacity=".13" />
    <path d="M200 148 L563 396 L534 435Z" fill="#F6E8C6" opacity=".13" />
    <path d="M200 148 L391 545 L346 563Z" fill="#F6E8C6" opacity=".13" />
    <path d="M200 148 L167 587 L119 581Z" fill="#F6E8C6" opacity=".13" />
    <path d="M200 148 L-48 512 L-86 482Z" fill="#F6E8C6" opacity=".13" />
    <path d="M200 148 L-196 339 L-215 294Z" fill="#F6E8C6" opacity=".13" />
    <path d="M200 148 L-239 115 L-232 67Z" fill="#F6E8C6" opacity=".13" />
    <path d="M200 148 L-163 -100 L-134 -138Z" fill="#F6E8C6" opacity=".13" />
    <path d="M200 148 L9 -248 L54 -267Z" fill="#F6E8C6" opacity=".13" />
    <path d="M200 148 L233 -291 L281 -284Z" fill="#F6E8C6" opacity=".13" />
    <path d="M200 148 L448 -215 L486 -186Z" fill="#F6E8C6" opacity=".13" />
    <path d="M200 148 L596 -43 L615 2Z" fill="#F6E8C6" opacity=".13" />
    <circle cx="200" cy="148" r="232" fill={"url(#" + u + "g1)"} />
    <circle cx="200" cy="148" r="80" fill="#FBF1D6" />
    <path d="M-5 265 C72 300 136 294 200 265 S328 233 405 277 V395 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 265 C72 300 136 294 200 265 S328 233 405 277 V395 H-5Z" fill="#3E6B62" />
    <path d="M-5 294 C72 259 136 265 200 294 S328 326 405 283 V395 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 294 C72 259 136 265 200 294 S328 326 405 283 V395 H-5Z" fill="#285349" />
    <path d="M-5 323 C72 358 136 352 200 323 S328 291 405 335 V395 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 323 C72 358 136 352 200 323 S328 291 405 335 V395 H-5Z" fill="#1A3F36" />
    <path d="M-5 352 C72 317 136 323 200 352 S328 384 405 341 V395 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 352 C72 317 136 323 200 352 S328 384 405 341 V395 H-5Z" fill="#0F2C24" />
    <g transform="translate(200 150) scale(1.5)">
    <path d="M-34 8 C-20 -2 -8 -2 0 6 C2 -14 14 -28 34 -32 C34 -14 28 0 18 8 C28 8 34 12 38 16 C24 24 4 28 -10 20 C-20 18 -28 14 -34 8Z" fill="#FFFFFF" />
    <path d="M0 6 C6 -8 18 -20 34 -32 C34 -14 28 0 18 8 C10 12 4 12 0 6Z" fill="#DDE8E0" />
    <path d="M-2 4 C-14 -8 -16 -22 -10 -34 C0 -26 6 -14 6 -4Z" fill="#F1F5EE" />
    <path d="M-34 8 l-7 2 6 3z" fill="#E0A03C" />
    <circle cx="-25" cy="8" r="1.6" fill="#1A2821" /></g>
    <g transform="translate(200 322) scale(1.2)">
    <path d="M-34 0 v-24 l14 -12 14 12 v24z" fill="#FBF4E2" />
    <path d="M-37 -23 L-20 -39 L22 -39 L32 -23Z" fill="#A7593F" />
    <path d="M-6 0 v-23 h38 v23z" fill="#EBDDBF" />
    <path d="M2 -23 v-32 h17 v32z" fill="#FBF4E2" />
    <path d="M12 -23 v-32 h7 v32z" fill="#DCCBA6" />
    <path d="M-1 -54 L10.5 -74 L22 -54Z" fill="#A7593F" />
    <path d="M10.5 -74 v-14 M6 -83 h9" stroke="#F0C15A" strokeWidth="2.5" />
    <path d="M-25 0 v-11 a5 5 0 0 1 10 0 v11z M7 -40 a3.5 3.5 0 0 1 7 0 v7 h-7z M8 -5 v-7 a4 4 0 0 1 8 0 v7z M21 -5 v-7 a4 4 0 0 1 8 0 v7z" fill="#C98A2E" /></g></svg>
  );
}

export function SignInScene(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#2F6553" />
    <stop offset=".45" stopColor="#A9BC93" />
    <stop offset=".8" stopColor="#F8E2AC" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF3CF" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF3CF" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="500" fill={"url(#" + u + "g0)"} />
    <path d="M272 190 L711 223 L704 271Z" fill="#FFF3CF" opacity=".13" />
    <path d="M272 190 L635 438 L606 476Z" fill="#FFF3CF" opacity=".13" />
    <path d="M272 190 L463 586 L418 605Z" fill="#FFF3CF" opacity=".13" />
    <path d="M272 190 L239 629 L191 622Z" fill="#FFF3CF" opacity=".13" />
    <path d="M272 190 L24 553 L-14 524Z" fill="#FFF3CF" opacity=".13" />
    <path d="M272 190 L-124 381 L-143 336Z" fill="#FFF3CF" opacity=".13" />
    <path d="M272 190 L-167 157 L-160 109Z" fill="#FFF3CF" opacity=".13" />
    <path d="M272 190 L-91 -58 L-62 -96Z" fill="#FFF3CF" opacity=".13" />
    <path d="M272 190 L81 -206 L126 -225Z" fill="#FFF3CF" opacity=".13" />
    <path d="M272 190 L305 -249 L353 -242Z" fill="#FFF3CF" opacity=".13" />
    <path d="M272 190 L520 -173 L558 -144Z" fill="#FFF3CF" opacity=".13" />
    <path d="M272 190 L668 -1 L687 44Z" fill="#FFF3CF" opacity=".13" />
    <circle cx="272" cy="190" r="197" fill={"url(#" + u + "g1)"} />
    <circle cx="272" cy="190" r="68" fill="#F0C15A" />
    <path d="M48 120 q6 -6 10 0 q4 -6 10 0 M88 85 q5 -5 8 0 q3 -5 8 0" stroke="#FFF3CF" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M-5 280 C72 325 136 318 200 280 S328 239 405 295 V505 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 280 C72 325 136 318 200 280 S328 239 405 295 V505 H-5Z" fill="#A3BD9C" />
    <path d="M-5 331 C72 286 136 294 200 331 S328 372 405 316 V505 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 331 C72 286 136 294 200 331 S328 372 405 316 V505 H-5Z" fill="#6F9A7F" />
    <g transform="translate(344.0 341.16279069767444) scale(1.1904761904761905)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#3E705B" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#14392C" /></g>
    <g transform="translate(368.0 346.16279069767444) scale(1.5151515151515151)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#3E705B" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#14392C" /></g>
    <path d="M-5 382 C72 427 136 420 200 382 S328 341 405 397 V505 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 382 C72 427 136 420 200 382 S328 341 405 397 V505 H-5Z" fill="#3E705B" />
    <path d="M-5 433 C72 388 136 396 200 433 S328 475 405 418 V505 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 433 C72 388 136 396 200 433 S328 475 405 418 V505 H-5Z" fill="#14392C" />
    <g transform="translate(98 356) scale(1.6)">
    <path d="M-34 0 v-24 l14 -12 14 12 v24z" fill="#FBF4E2" />
    <path d="M-37 -23 L-20 -39 L22 -39 L32 -23Z" fill="#A7593F" />
    <path d="M-6 0 v-23 h38 v23z" fill="#EBDDBF" />
    <path d="M2 -23 v-32 h17 v32z" fill="#FBF4E2" />
    <path d="M12 -23 v-32 h7 v32z" fill="#DCCBA6" />
    <path d="M-1 -54 L10.5 -74 L22 -54Z" fill="#A7593F" />
    <path d="M10.5 -74 v-14 M6 -83 h9" stroke="#F0C15A" strokeWidth="2.5" />
    <path d="M-25 0 v-11 a5 5 0 0 1 10 0 v11z M7 -40 a3.5 3.5 0 0 1 7 0 v7 h-7z M8 -5 v-7 a4 4 0 0 1 8 0 v7z M21 -5 v-7 a4 4 0 0 1 8 0 v7z" fill="#C98A2E" /></g>
    <g transform="translate(174 150) scale(1.25)">
    <path d="M-34 8 C-20 -2 -8 -2 0 6 C2 -14 14 -28 34 -32 C34 -14 28 0 18 8 C28 8 34 12 38 16 C24 24 4 28 -10 20 C-20 18 -28 14 -34 8Z" fill="#FFFFFF" />
    <path d="M0 6 C6 -8 18 -20 34 -32 C34 -14 28 0 18 8 C10 12 4 12 0 6Z" fill="#DDE8E0" />
    <path d="M-2 4 C-14 -8 -16 -22 -10 -34 C0 -26 6 -14 6 -4Z" fill="#F1F5EE" />
    <path d="M-34 8 l-7 2 6 3z" fill="#E0A03C" />
    <circle cx="-25" cy="8" r="1.6" fill="#1A2821" /></g></svg>
  );
}

export function GoldScene(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#E9B867" />
    <stop offset=".45" stopColor="#F3D08D" />
    <stop offset=".8" stopColor="#FBEBC2" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF6DC" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF6DC" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="250" fill={"url(#" + u + "g0)"} />
    <path d="M280 80 L719 113 L712 161Z" fill="#FFF6DC" opacity=".13" />
    <path d="M280 80 L643 328 L614 366Z" fill="#FFF6DC" opacity=".13" />
    <path d="M280 80 L471 476 L426 495Z" fill="#FFF6DC" opacity=".13" />
    <path d="M280 80 L247 519 L199 512Z" fill="#FFF6DC" opacity=".13" />
    <path d="M280 80 L32 443 L-6 414Z" fill="#FFF6DC" opacity=".13" />
    <path d="M280 80 L-116 271 L-135 226Z" fill="#FFF6DC" opacity=".13" />
    <path d="M280 80 L-159 47 L-152 -1Z" fill="#FFF6DC" opacity=".13" />
    <path d="M280 80 L-83 -168 L-54 -206Z" fill="#FFF6DC" opacity=".13" />
    <path d="M280 80 L89 -316 L134 -335Z" fill="#FFF6DC" opacity=".13" />
    <path d="M280 80 L313 -359 L361 -352Z" fill="#FFF6DC" opacity=".13" />
    <path d="M280 80 L528 -283 L566 -254Z" fill="#FFF6DC" opacity=".13" />
    <path d="M280 80 L676 -111 L695 -66Z" fill="#FFF6DC" opacity=".13" />
    <circle cx="280" cy="80" r="113" fill={"url(#" + u + "g1)"} />
    <circle cx="280" cy="80" r="39" fill="#FFFBEE" />
    <path d="M-5 125 C72 148 136 144 200 125 S328 104 405 132 V255 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 125 C72 148 136 144 200 125 S328 104 405 132 V255 H-5Z" fill="#D9B173" />
    <path d="M-5 154 C72 132 136 135 200 154 S328 175 405 147 V255 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 154 C72 132 136 135 200 154 S328 175 405 147 V255 H-5Z" fill="#A98A52" />
    <path d="M-5 183 C72 206 136 202 200 183 S328 163 405 191 V255 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 183 C72 206 136 202 200 183 S328 163 405 191 V255 H-5Z" fill="#5E7350" />
    <path d="M-5 212 C72 190 136 193 200 212 S328 233 405 205 V255 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 212 C72 190 136 193 200 212 S328 233 405 205 V255 H-5Z" fill="#234A39" />
    <g transform="translate(150 84) scale(0.8)">
    <path d="M-34 8 C-20 -2 -8 -2 0 6 C2 -14 14 -28 34 -32 C34 -14 28 0 18 8 C28 8 34 12 38 16 C24 24 4 28 -10 20 C-20 18 -28 14 -34 8Z" fill="#FFFFFF" />
    <path d="M0 6 C6 -8 18 -20 34 -32 C34 -14 28 0 18 8 C10 12 4 12 0 6Z" fill="#DDE8E0" />
    <path d="M-2 4 C-14 -8 -16 -22 -10 -34 C0 -26 6 -14 6 -4Z" fill="#F1F5EE" />
    <path d="M-34 8 l-7 2 6 3z" fill="#E0A03C" />
    <circle cx="-25" cy="8" r="1.6" fill="#1A2821" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.8" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="250" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function AboutScene(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#2F6553" />
    <stop offset=".45" stopColor="#A9BC93" />
    <stop offset=".8" stopColor="#F8E2AC" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF3CF" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF3CF" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g0)"} />
    <path d="M280 95 L719 128 L712 176Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 95 L643 343 L614 382Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 95 L471 492 L426 510Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 95 L247 534 L199 528Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 95 L32 459 L-6 429Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 95 L-116 286 L-135 241Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 95 L-159 62 L-152 14Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 95 L-83 -153 L-54 -191Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 95 L89 -301 L134 -320Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 95 L313 -344 L361 -337Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 95 L528 -268 L566 -239Z" fill="#FFF3CF" opacity=".13" />
    <path d="M280 95 L676 -96 L695 -51Z" fill="#FFF3CF" opacity=".13" />
    <circle cx="280" cy="95" r="127" fill={"url(#" + u + "g1)"} />
    <circle cx="280" cy="95" r="44" fill="#F0C15A" />
    <path d="M-5 140 C72 165 136 161 200 140 S328 117 405 148 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 140 C72 165 136 161 200 140 S328 117 405 148 V285 H-5Z" fill="#A3BD9C" />
    <path d="M-5 173 C72 147 136 152 200 173 S328 196 405 164 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 173 C72 147 136 152 200 173 S328 196 405 164 V285 H-5Z" fill="#6F9A7F" />
    <g transform="translate(344.0 178.1581395348837) scale(0.6666666666666666)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#3E705B" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#14392C" /></g>
    <g transform="translate(368.0 180.9581395348837) scale(0.8484848484848485)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#3E705B" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#14392C" /></g>
    <path d="M-5 205 C72 230 136 226 200 205 S328 182 405 214 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 205 C72 230 136 226 200 205 S328 182 405 214 V285 H-5Z" fill="#3E705B" />
    <path d="M-5 238 C72 212 136 217 200 238 S328 261 405 229 V285 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 238 C72 212 136 217 200 238 S328 261 405 229 V285 H-5Z" fill="#14392C" />
    <g transform="translate(76 166) scale(0.85)">
    <path d="M-34 0 v-24 l14 -12 14 12 v24z" fill="#FBF4E2" />
    <path d="M-37 -23 L-20 -39 L22 -39 L32 -23Z" fill="#A7593F" />
    <path d="M-6 0 v-23 h38 v23z" fill="#EBDDBF" />
    <path d="M2 -23 v-32 h17 v32z" fill="#FBF4E2" />
    <path d="M12 -23 v-32 h7 v32z" fill="#DCCBA6" />
    <path d="M-1 -54 L10.5 -74 L22 -54Z" fill="#A7593F" />
    <path d="M10.5 -74 v-14 M6 -83 h9" stroke="#F0C15A" strokeWidth="2.5" />
    <path d="M-25 0 v-11 a5 5 0 0 1 10 0 v11z M7 -40 a3.5 3.5 0 0 1 7 0 v7 h-7z M8 -5 v-7 a4 4 0 0 1 8 0 v7z M21 -5 v-7 a4 4 0 0 1 8 0 v7z" fill="#C98A2E" /></g>
    <g transform="translate(206 96) scale(0.75)">
    <path d="M-34 8 C-20 -2 -8 -2 0 6 C2 -14 14 -28 34 -32 C34 -14 28 0 18 8 C28 8 34 12 38 16 C24 24 4 28 -10 20 C-20 18 -28 14 -34 8Z" fill="#FFFFFF" />
    <path d="M0 6 C6 -8 18 -20 34 -32 C34 -14 28 0 18 8 C10 12 4 12 0 6Z" fill="#DDE8E0" />
    <path d="M-2 4 C-14 -8 -16 -22 -10 -34 C0 -26 6 -14 6 -4Z" fill="#F1F5EE" />
    <path d="M-34 8 l-7 2 6 3z" fill="#E0A03C" />
    <circle cx="-25" cy="8" r="1.6" fill="#1A2821" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.6" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="280" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function JourneyScene(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#0A1F22" />
    <stop offset=".45" stopColor="#173F42" />
    <stop offset=".8" stopColor="#4A7A70" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#F6E8C6" stopOpacity=".95" />
    <stop offset="1" stopColor="#F6E8C6" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="210" fill={"url(#" + u + "g0)"} />
    <circle cx="73" cy="41" r="1.5" fill="#F6E8C6" opacity="0.55" />
    <circle cx="146" cy="82" r="2.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="219" cy="18" r="1.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="292" cy="59" r="1.5" fill="#F6E8C6" opacity="0.4" />
    <circle cx="365" cy="100" r="2.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="38" cy="36" r="1.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="111" cy="77" r="1.5" fill="#F6E8C6" opacity="0.85" />
    <circle cx="184" cy="13" r="2.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="257" cy="54" r="1.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="330" cy="95" r="1.5" fill="#F6E8C6" opacity="0.7" />
    <circle cx="3" cy="31" r="2.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="76" cy="72" r="1.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="149" cy="8" r="1.5" fill="#F6E8C6" opacity="0.55" />
    <circle cx="222" cy="49" r="2.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="295" cy="90" r="1.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="368" cy="26" r="1.5" fill="#F6E8C6" opacity="0.4" />
    <circle cx="41" cy="67" r="2.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="114" cy="3" r="1.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="187" cy="44" r="1.5" fill="#F6E8C6" opacity="0.85" />
    <circle cx="260" cy="85" r="2.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="333" cy="21" r="1.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="6" cy="62" r="1.5" fill="#F6E8C6" opacity="0.7" />
    <circle cx="79" cy="103" r="2.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="152" cy="39" r="1.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="225" cy="80" r="1.5" fill="#F6E8C6" opacity="0.55" />
    <path d="M96 59 L535 92 L528 140Z" fill="#F6E8C6" opacity=".13" />
    <path d="M96 59 L459 307 L430 345Z" fill="#F6E8C6" opacity=".13" />
    <path d="M96 59 L287 455 L242 474Z" fill="#F6E8C6" opacity=".13" />
    <path d="M96 59 L63 498 L15 491Z" fill="#F6E8C6" opacity=".13" />
    <path d="M96 59 L-152 422 L-190 393Z" fill="#F6E8C6" opacity=".13" />
    <path d="M96 59 L-300 250 L-319 205Z" fill="#F6E8C6" opacity=".13" />
    <path d="M96 59 L-343 26 L-336 -22Z" fill="#F6E8C6" opacity=".13" />
    <path d="M96 59 L-267 -189 L-238 -228Z" fill="#F6E8C6" opacity=".13" />
    <path d="M96 59 L-95 -338 L-50 -356Z" fill="#F6E8C6" opacity=".13" />
    <path d="M96 59 L129 -380 L177 -374Z" fill="#F6E8C6" opacity=".13" />
    <path d="M96 59 L344 -305 L382 -275Z" fill="#F6E8C6" opacity=".13" />
    <path d="M96 59 L492 -132 L511 -87Z" fill="#F6E8C6" opacity=".13" />
    <circle cx="96" cy="59" r="88" fill={"url(#" + u + "g1)"} />
    <circle cx="96" cy="59" r="30" fill="#FBF1D6" />
    <path d="M-5 105 C72 124 136 121 200 105 S328 88 405 111 V215 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 105 C72 124 136 121 200 105 S328 88 405 111 V215 H-5Z" fill="#3E6B62" />
    <path d="M-5 129 C72 111 136 114 200 129 S328 147 405 123 V215 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 129 C72 111 136 114 200 129 S328 147 405 123 V215 H-5Z" fill="#285349" />
    <g transform="translate(344.0 133.61860465116277) scale(0.5)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#1A3F36" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#0F2C24" /></g>
    <g transform="translate(368.0 135.7186046511628) scale(0.6363636363636364)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#1A3F36" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#0F2C24" /></g>
    <path d="M-5 154 C72 173 136 170 200 154 S328 137 405 160 V215 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 154 C72 173 136 170 200 154 S328 137 405 160 V215 H-5Z" fill="#1A3F36" />
    <path d="M-5 178 C72 159 136 163 200 178 S328 196 405 172 V215 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 178 C72 159 136 163 200 178 S328 196 405 172 V215 H-5Z" fill="#0F2C24" />
    <g transform="translate(320 126) scale(0.75)">
    <path d="M-34 0 v-24 l14 -12 14 12 v24z" fill="#FBF4E2" />
    <path d="M-37 -23 L-20 -39 L22 -39 L32 -23Z" fill="#A7593F" />
    <path d="M-6 0 v-23 h38 v23z" fill="#EBDDBF" />
    <path d="M2 -23 v-32 h17 v32z" fill="#FBF4E2" />
    <path d="M12 -23 v-32 h7 v32z" fill="#DCCBA6" />
    <path d="M-1 -54 L10.5 -74 L22 -54Z" fill="#A7593F" />
    <path d="M10.5 -74 v-14 M6 -83 h9" stroke="#F0C15A" strokeWidth="2.5" />
    <path d="M-25 0 v-11 a5 5 0 0 1 10 0 v11z M7 -40 a3.5 3.5 0 0 1 7 0 v7 h-7z M8 -5 v-7 a4 4 0 0 1 8 0 v7z M21 -5 v-7 a4 4 0 0 1 8 0 v7z" fill="#C98A2E" /></g>
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.5" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="400" height="210" fill={"url(#" + u + "g2)"} /></svg>
  );
}

export function DayScene(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#0A1F22" />
    <stop offset=".45" stopColor="#173F42" />
    <stop offset=".8" stopColor="#4A7A70" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#F6E8C6" stopOpacity=".95" />
    <stop offset="1" stopColor="#F6E8C6" stopOpacity="0" /></radialGradient></defs>
    <rect width="400" height="170" fill={"url(#" + u + "g0)"} />
    <circle cx="73" cy="41" r="1.5" fill="#F6E8C6" opacity="0.55" />
    <circle cx="146" cy="82" r="2.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="219" cy="38" r="1.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="292" cy="79" r="1.5" fill="#F6E8C6" opacity="0.4" />
    <circle cx="365" cy="35" r="2.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="38" cy="76" r="1.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="111" cy="32" r="1.5" fill="#F6E8C6" opacity="0.85" />
    <circle cx="184" cy="73" r="2.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="257" cy="29" r="1.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="330" cy="70" r="1.5" fill="#F6E8C6" opacity="0.7" />
    <circle cx="3" cy="26" r="2.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="76" cy="67" r="1.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="149" cy="23" r="1.5" fill="#F6E8C6" opacity="0.55" />
    <circle cx="222" cy="64" r="2.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="295" cy="20" r="1.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="368" cy="61" r="1.5" fill="#F6E8C6" opacity="0.4" />
    <circle cx="41" cy="17" r="2.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="114" cy="58" r="1.0" fill="#F6E8C6" opacity="0.7" />
    <circle cx="187" cy="14" r="1.5" fill="#F6E8C6" opacity="0.85" />
    <circle cx="260" cy="55" r="2.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="333" cy="11" r="1.0" fill="#F6E8C6" opacity="0.55" />
    <circle cx="6" cy="52" r="1.5" fill="#F6E8C6" opacity="0.7" />
    <circle cx="79" cy="8" r="2.0" fill="#F6E8C6" opacity="0.85" />
    <circle cx="152" cy="49" r="1.0" fill="#F6E8C6" opacity="0.4" />
    <circle cx="225" cy="5" r="1.5" fill="#F6E8C6" opacity="0.55" />
    <path d="M312 54 L751 87 L744 135Z" fill="#F6E8C6" opacity=".13" />
    <path d="M312 54 L675 302 L646 341Z" fill="#F6E8C6" opacity=".13" />
    <path d="M312 54 L503 451 L458 469Z" fill="#F6E8C6" opacity=".13" />
    <path d="M312 54 L279 493 L231 487Z" fill="#F6E8C6" opacity=".13" />
    <path d="M312 54 L64 418 L26 388Z" fill="#F6E8C6" opacity=".13" />
    <path d="M312 54 L-84 245 L-103 201Z" fill="#F6E8C6" opacity=".13" />
    <path d="M312 54 L-127 21 L-120 -27Z" fill="#F6E8C6" opacity=".13" />
    <path d="M312 54 L-51 -194 L-22 -232Z" fill="#F6E8C6" opacity=".13" />
    <path d="M312 54 L121 -342 L166 -361Z" fill="#F6E8C6" opacity=".13" />
    <path d="M312 54 L345 -384 L393 -378Z" fill="#F6E8C6" opacity=".13" />
    <path d="M312 54 L560 -309 L598 -280Z" fill="#F6E8C6" opacity=".13" />
    <path d="M312 54 L708 -136 L727 -92Z" fill="#F6E8C6" opacity=".13" />
    <circle cx="312" cy="54" r="89" fill={"url(#" + u + "g1)"} />
    <circle cx="312" cy="54" r="31" fill="#FBF1D6" />
    <path d="M-5 95 C72 110 136 108 200 95 S328 81 405 100 V175 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 95 C72 110 136 108 200 95 S328 81 405 100 V175 H-5Z" fill="#3E6B62" />
    <path d="M-5 113 C72 97 136 100 200 113 S328 127 405 107 V175 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 113 C72 97 136 100 200 113 S328 127 405 107 V175 H-5Z" fill="#285349" />
    <g transform="translate(344.0 115.99534883720932) scale(0.40476190476190477)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#1A3F36" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#0F2C24" /></g>
    <g transform="translate(368.0 117.69534883720931) scale(0.5151515151515151)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#1A3F36" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#0F2C24" /></g>
    <path d="M-5 130 C72 145 136 143 200 130 S328 116 405 135 V175 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 130 C72 145 136 143 200 130 S328 116 405 135 V175 H-5Z" fill="#1A3F36" />
    <path d="M-5 147 C72 132 136 135 200 147 S328 161 405 142 V175 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 147 C72 132 136 135 200 147 S328 161 405 142 V175 H-5Z" fill="#0F2C24" /></svg>
  );
}

export function GriefThumb(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 54 66" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#4C6B2C" />
    <stop offset=".45" stopColor="#8FB257" />
    <stop offset=".8" stopColor="#FBF0BE" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFFCE0" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFFCE0" stopOpacity="0" /></radialGradient></defs>
    <rect width="54" height="66" fill={"url(#" + u + "g0)"} />
    <circle cx="27" cy="24" r="28" fill={"url(#" + u + "g1)"} />
    <circle cx="27" cy="24" r="10" fill="#FFEFB0" />
    <path d="M-5 40 C10 46 18 45 27 40 S44 34 59 42 V71 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 40 C10 46 18 45 27 40 S44 34 59 42 V71 H-5Z" fill="#A9BF6A" />
    <path d="M-5 46 C10 40 18 41 27 46 S44 51 59 44 V71 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 46 C10 40 18 41 27 46 S44 51 59 44 V71 H-5Z" fill="#6B9154" />
    <path d="M-5 52 C10 58 18 57 27 52 S44 46 59 54 V71 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 52 C10 58 18 57 27 52 S44 46 59 54 V71 H-5Z" fill="#356A48" />
    <path d="M-5 58 C10 52 18 53 27 58 S44 63 59 56 V71 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 58 C10 52 18 53 27 58 S44 63 59 56 V71 H-5Z" fill="#174635" />
    <g transform="translate(27 62) scale(0.6)">
    <path d="M0 0 C-11 -8 -9 -34 0 -52 C9 -34 11 -8 0 0Z" fill="#2B5640" />
    <path d="M0 0 C11 -8 9 -34 0 -52 C4 -34 4 -12 0 0Z" fill="#14392C" /></g></svg>
  );
}

export function LentThumb(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 54 66" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#E9B867" />
    <stop offset=".45" stopColor="#F3D08D" />
    <stop offset=".8" stopColor="#FBEBC2" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF6DC" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF6DC" stopOpacity="0" /></radialGradient></defs>
    <rect width="54" height="66" fill={"url(#" + u + "g0)"} />
    <circle cx="27" cy="24" r="28" fill={"url(#" + u + "g1)"} />
    <circle cx="27" cy="24" r="10" fill="#FFFBEE" />
    <path d="M-5 40 C10 46 18 45 27 40 S44 34 59 42 V71 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 40 C10 46 18 45 27 40 S44 34 59 42 V71 H-5Z" fill="#D9B173" />
    <path d="M-5 46 C10 40 18 41 27 46 S44 51 59 44 V71 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 46 C10 40 18 41 27 46 S44 51 59 44 V71 H-5Z" fill="#A98A52" />
    <path d="M-5 52 C10 58 18 57 27 52 S44 46 59 54 V71 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 52 C10 58 18 57 27 52 S44 46 59 54 V71 H-5Z" fill="#5E7350" />
    <path d="M-5 58 C10 52 18 53 27 58 S44 63 59 56 V71 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 58 C10 52 18 53 27 58 S44 63 59 56 V71 H-5Z" fill="#234A39" />
    <path d="M27 58 V26 M18 36 H36" stroke="#234A39" strokeWidth="4" /></svg>
  );
}

export function SideScene(props) {
  const u = useSafeId();
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...props}>
    <defs>
    <linearGradient id={u + "g0"} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#14553F" />
    <stop offset=".45" stopColor="#6FAE7A" />
    <stop offset=".8" stopColor="#FFE9A6" /></linearGradient>
    <radialGradient id={u + "g1"}>
    <stop offset="0" stopColor="#FFF8DC" stopOpacity=".95" />
    <stop offset="1" stopColor="#FFF8DC" stopOpacity="0" /></radialGradient></defs>
    <rect width="1440" height="900" fill={"url(#" + u + "g0)"} />
    <path d="M720 468 L2300 587 L2277 759Z" fill="#FFF8DC" opacity=".13" />
    <path d="M720 468 L2029 1361 L1923 1499Z" fill="#FFF8DC" opacity=".13" />
    <path d="M720 468 L1407 1895 L1246 1962Z" fill="#FFF8DC" opacity=".13" />
    <path d="M720 468 L601 2048 L429 2025Z" fill="#FFF8DC" opacity=".13" />
    <path d="M720 468 L-173 1777 L-311 1671Z" fill="#FFF8DC" opacity=".13" />
    <path d="M720 468 L-707 1155 L-774 994Z" fill="#FFF8DC" opacity=".13" />
    <path d="M720 468 L-860 349 L-837 177Z" fill="#FFF8DC" opacity=".13" />
    <path d="M720 468 L-589 -425 L-483 -563Z" fill="#FFF8DC" opacity=".13" />
    <path d="M720 468 L33 -959 L194 -1026Z" fill="#FFF8DC" opacity=".13" />
    <path d="M720 468 L839 -1112 L1011 -1089Z" fill="#FFF8DC" opacity=".13" />
    <path d="M720 468 L1613 -841 L1751 -735Z" fill="#FFF8DC" opacity=".13" />
    <path d="M720 468 L2147 -219 L2214 -58Z" fill="#FFF8DC" opacity=".13" />
    <circle cx="720" cy="468" r="282" fill={"url(#" + u + "g1)"} />
    <circle cx="720" cy="468" r="97" fill="#FFDD7E" />
    <path d="M-5 540 C259 621 490 608 720 540 S1181 466 1445 567 V905 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 540 C259 621 490 608 720 540 S1181 466 1445 567 V905 H-5Z" fill="#3F7F5E" />
    <path d="M-5 624 C259 543 490 556 720 624 S1181 698 1445 597 V905 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 624 C259 543 490 556 720 624 S1181 698 1445 597 V905 H-5Z" fill="#2C6A50" />
    <path d="M-5 707 C259 788 490 775 720 707 S1181 633 1445 734 V905 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 707 C259 788 490 775 720 707 S1181 633 1445 734 V905 H-5Z" fill="#1D5443" />
    <path d="M-5 791 C259 710 490 724 720 791 S1181 865 1445 764 V905 H-5Z" transform="translate(0 -3)" fill="#0A1F18" opacity=".13" />
    <path d="M-5 791 C259 710 490 724 720 791 S1181 865 1445 764 V905 H-5Z" fill="#14392C" />
    <defs>
    <linearGradient id={u + "g2"} x1="0" y1="0" x2="0" y2="1">
    <stop offset=".25" stopColor="#0D2A20" stopOpacity="0" />
    <stop offset=".72" stopColor="#0D2A20" stopOpacity="0.55" />
    <stop offset="1" stopColor="#0D2A20" stopOpacity=".95" /></linearGradient></defs>
    <rect width="1440" height="900" fill={"url(#" + u + "g2)"} /></svg>
  );
}
