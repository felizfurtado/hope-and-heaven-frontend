/*
  Pictures for the Comfort page, drawn as SVG.
  Each one fills its parent like a cover photo.
  Pass `viewBox` to show only part of a picture, e.g. "0 120 400 288".
*/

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

export function SadArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="sadArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#123f49" />
          <stop offset="0.75" stopColor="#3a7777" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#sadArt-s)" />
      <path d="M300 96L920 105L909 210ZM300 96L844 393L812 445ZM300 96L679 586L591 644ZM300 96L408 707L346 714ZM300 96L153 698L53 665ZM300 96L-110 561L-155 518ZM300 96L-263 357L-299 258ZM300 96L-319 65L-313 3ZM300 96L-255 -181L-200 -271ZM300 96L-62 -407L-10 -441ZM300 96L171 -510L276 -524ZM300 96L468 -501L527 -481ZM300 96L694 -383L769 -309ZM300 96L871 -145L893 -87Z" fill="#dff0e6" opacity="0.05" />
      <path d="M0 330C70 280 130 290 200 318S330 330 400 270V500H0Z" fill="#2d6666" />
      <path d="M0 372C90 330 160 372 230 384S350 372 400 346V500H0Z" fill="#1f5052" />
      <path d="M0 428C80 396 150 408 220 424S340 440 400 412V500H0Z" fill="#102e2f" />
      <path d="M112 154c-30 0-48-18-48-40 0-24 20-40 44-38 6-32 34-52 66-50 30 1 52 19 60 45 34-8 62 14 63 45 0 23-18 38-44 38Z" fill="#87aaa7" />
      <path d="M112 154c-30 0-48-18-48-40l1-9c18 18 50 22 92 20 54-3 96 2 138-16 7 27-14 45-42 45Z" fill="#648a89" />
      <path d="M154 198l-6 23" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.38" />
      <path d="M215 244l-4 16" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.58" />
      <path d="M71 259l-4 16" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.39" />
      <path d="M183 343l-4 17" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      <path d="M242 369l-6 23" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.53" />
      <path d="M343 176l-7 26" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.48" />
      <path d="M102 191l-5 19" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.72" />
      <path d="M112 290l-6 23" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.52" />
      <path d="M219 179l-4 16" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.44" />
      <path d="M257 258l-5 19" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.61" />
      <path d="M191 230l-6 25" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.66" />
      <path d="M131 289l-5 22" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.74" />
      <path d="M272 228l-7 28" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <path d="M181 328l-4 17" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.57" />
      <path d="M71 309l-6 25" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.61" />
      <path d="M314 233l-6 24" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.62" />
      <path d="M228 264l-6 26" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.78" />
      <path d="M197 308l-4 16" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.67" />
      <path d="M248 379l-6 26" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.48" />
      <path d="M172 309l-4 15" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.56" />
      <path d="M109 191l-4 16" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
      <path d="M98 219l-5 20" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.74" />
      <path d="M83 262l-6 22" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
      <path d="M298 351l-5 19" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.54" />
      <path d="M164 355l-7 27" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.42" />
      <path d="M111 216l-5 18" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.57" />
      <path d="M231 222l-4 15" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.54" />
      <path d="M167 287l-7 27" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.66" />
      <path d="M209 298l-6 24" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.37" />
      <path d="M321 333l-7 26" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.71" />
      <path d="M174 251l-4 16" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.64" />
      <path d="M78 180l-4 18" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.42" />
      <path d="M159 177l-4 15" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.42" />
      <path d="M89 244l-4 15" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.74" />
      <path d="M238 198l-5 18" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.51" />
      <path d="M166 192l-7 26" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
      <path d="M195 270l-4 16" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      <path d="M159 223l-6 26" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.42" />
      <path d="M67 370l-5 22" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.42" />
      <path d="M218 172l-5 22" fill="none" stroke="#cfe6e4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.79" />
      <ellipse cx="200" cy="404" rx="130" ry="13" fill="#0a2223" />
      <path d="M126 402C108 340 124 262 176 244C214 236 236 262 232 300L214 402Z" fill="#d9a441" />
      <path d="M126 402C108 340 124 262 176 244C150 280 146 340 160 402Z" fill="#b9852c" />
      <path d="M150 402C150 372 176 352 204 354L258 286C268 274 290 280 290 298L286 392H306Q318 394 318 404H262L256 340L222 396Q216 402 206 402Z" fill="#27474f" />
      <path d="M262 404V394H304Q318 394 318 404Z" fill="#0d2326" />
      <path d="M206 238C222 214 262 214 274 240C284 264 268 288 244 290C220 290 200 268 206 238Z" fill="#c98f63" />
      <path d="M198 258C190 220 220 194 252 202C276 208 286 226 280 240C262 232 246 236 238 250C232 262 224 272 210 274C204 272 200 266 198 258Z" fill="#2b1b14" />
      <path d="M172 276C186 268 200 278 204 292L214 318L268 306C282 304 288 322 274 328L208 344C198 346 190 342 186 332L168 296C164 288 166 280 172 276Z" fill="#e8b654" />
      <ellipse cx="276" cy="316" rx="13" ry="11" fill="#c98f63" />
    </Art>
  );
}

export function AnxiousArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="anxiousArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fb18a" />
          <stop offset="0.8" stopColor="#8fcba6" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#anxiousArt-s)" />
      <path d="M0 300C80 260 140 300 210 280S340 290 400 250V500H0Z" fill="#3f8c69" />
      <path d="M0 380C90 350 160 390 230 380S350 380 400 350V500H0Z" fill="#24664a" />
      <path d="M289 139L295 148L298 157L297 165L291 171L281 174L267 174L250 171L231 165L212 157L194 147L177 136L164 125L154 115L148 106L145 98L144 93L145 88L148 85L151 83L154 82L158 80L161 79L166 79L171 79L179 81L189 84L201 89L216 96L234 104L252 115L271 126L289 138L304 149L316 158L324 165L326 169L324 170L318 169L308 164L295 158L281 151L266 143L251 134L238 127L225 120L214 113L203 107L193 101L182 95L170 89L158 83L145 76L133 70L120 65L110 62L102 61L98 62L98 66L102 73L112 82L125 93L141 105L159 117L178 128L196 137L213 145L226 150L237 152L244 153L249 151L251 149L251 146L251 142L250 138L249 134L248 130L246 125L244 119L240 112L233 104L224 95L212 85L197 75L179 66L160 58L140 52L122 49L105 49L92 52L83 58L79 67L80 77L85 87L93 98L104 108L116 116L130 124L142 129L155 134L166 137L177 140L187 142L198 144L209 146L222 147L235 147L249 146L264 143L278 138L290 131L299 122L305 111L306 99L302 88L294 77L282 67L266 61L249 57L230 56L212 57L196 62L182 67L171 75L163 82L157 90L154 97L151 104L149 110L148 116L147 122L145 128L145 135L146 142L148 149L153 155L162 161L174 165L189 166L206 165L226 160L246 153L265 144L283 133L297 121L307 109L312 99L313 89L310 82L304 77L295 75L284 74L273 75L262 77L251 79L241 82L232 85L222 89L211 93L200 97L187 103L172 110L157 119L141 128L126 139L112 149L101 158L95 166L92 172L95 175L102 175L113 172L128 165L145 157L163 148L180 137L196 127L210 117L222 109L231 102L237 97L243 92L247 88L251 85L255 82L258 79L262 77L264 75L266 74L265 75L261 78L253 83L242 91L227 100L210 111L190 123L169 135L150 146L132 155L117 161L106 165L99 166L96 164L98 160L102 155L109 148L117 141L126 134L135 128L144 121L152 115L161 109L170 103L180 96L191 89L205 81L220 74L236 67L253 61L270 57L284 56L296 57L304 62L308 69L306 78L300 89L290 101L276 113L260 123L243 132L226 139L210 144L196 146L185 147L175 147L167 146L161 144L155 142L149 139L143 137L137 133L131 128L126 123L123 115L122 106L125 96L131 86L142 75L156 66L173 57L193 52L214 49L234 49L252 53L268 59L280 67L288 77L292 87L293 96L290 105L285 113" fill="none" stroke="#0e3125" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M80 62q-22-8-34 6M322 60q20-12 36 0M66 158q-22 4-28 20M336 162q22 2 30 16" fill="none" stroke="#fbeeb4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M96 500C96 392 134 352 200 352S304 392 304 500Z" fill="#f0dca7" />
      <path d="M176 352Q200 380 224 352L218 346H182Z" fill="#d9bd78" />
      <path d="M148 280C140 202 260 202 252 280C258 326 262 360 250 380H150C138 360 142 326 148 280Z" fill="#241510" />
      <path d="M184 310H216V352Q200 366 184 352Z" fill="#8d5836" />
      <ellipse cx="158" cy="280" rx="8" ry="11" fill="#a86c45" />
      <ellipse cx="242" cy="280" rx="8" ry="11" fill="#a86c45" />
      <path d="M158 268C158 218 242 218 242 268C242 306 224 330 200 330C176 330 158 306 158 268Z" fill="#a86c45" />
      <path d="M154 282C146 208 254 208 246 282C238 258 218 248 196 242C182 250 162 260 154 282Z" fill="#241510" />
      <g transform="translate(200 0) scale(1 1)">
        <path d="M84 428L112 336L56 272" fill="none" stroke="#e2c98a" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M64 292C48 282 36 262 38 246C42 238 50 242 52 250C52 236 60 232 64 244C68 234 76 238 74 250C80 246 86 252 82 262C80 278 74 288 64 292Z" fill="#a86c45" />
      </g>
      <g transform="translate(200 0) scale(-1 1)">
        <path d="M84 428L112 336L56 272" fill="none" stroke="#e2c98a" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M64 292C48 282 36 262 38 246C42 238 50 242 52 250C52 236 60 232 64 244C68 234 76 238 74 250C80 246 86 252 82 262C80 278 74 288 64 292Z" fill="#a86c45" />
      </g>
      <path d="M172 262q10-9 20-5M228 262q-10-9-20-5" fill="none" stroke="#241510" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="181" cy="277" rx="4.5" ry="6" fill="#241510" />
      <ellipse cx="219" cy="277" rx="4.5" ry="6" fill="#241510" />
      <path d="M188 306q6-6 12 0t12 0" fill="none" stroke="#5e2f1c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </Art>
  );
}

export function AngryArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="angryArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a1508" />
          <stop offset="0.8" stopColor="#a8481a" />
        </linearGradient>
        <radialGradient id="angryArt-g">
          <stop offset="0" stopColor="#ff9d3a" stopOpacity="0.8" />
          <stop offset=".35" stopColor="#ff9d3a" stopOpacity="0.32" />
          <stop offset="1" stopColor="#ff9d3a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#angryArt-s)" />
      <circle cx="200" cy="260" r="240" fill="url(#angryArt-g)" />
      <path d="M58 420C28 330 84 290 78 210C108 230 118 252 120 272C140 210 128 150 176 84C178 130 212 150 224 186C238 160 238 140 234 116C280 160 276 214 288 262C300 246 304 228 304 210C346 276 372 340 342 420Z" fill="#d8431f" />
      <path d="M96 430C76 350 116 320 118 274C138 290 144 304 146 318C158 262 158 208 192 160C198 204 236 222 244 280C254 268 256 256 256 242C296 292 322 350 304 430Z" fill="#f58a2a" />
      <path d="M88 500C88 392 130 352 200 352S312 392 312 500Z" fill="#5a1a12" />
      <path d="M174 352Q200 384 226 352L218 344H182Z" fill="#8a2c1c" />
      <path d="M184 310H216V352Q200 366 184 352Z" fill="#b9623f" />
      <ellipse cx="158" cy="280" rx="8" ry="11" fill="#d9825c" />
      <ellipse cx="242" cy="280" rx="8" ry="11" fill="#d9825c" />
      <path d="M158 268C158 218 242 218 242 268C242 306 224 330 200 330C176 330 158 306 158 268Z" fill="#d9825c" />
      <path d="M154 276C144 210 182 204 204 210C240 206 254 242 246 276C242 264 240 256 234 250C210 258 182 256 166 248C160 258 156 266 154 276Z" fill="#2a130d" />
      <path d="M160 254L190 268M240 254L210 268" fill="none" stroke="#2a130d" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="178" cy="278" rx="5.5" ry="5.5" fill="#2a130d" />
      <ellipse cx="222" cy="278" rx="5.5" ry="5.5" fill="#2a130d" />
      <path d="M182 312Q200 298 218 312" fill="none" stroke="#5c1d12" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M196 250v8M204 250v8" fill="none" stroke="#a34a2f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="164" cy="294" rx="11" ry="7" fill="#c9502f" opacity=".6" />
      <ellipse cx="236" cy="294" rx="11" ry="7" fill="#c9502f" opacity=".6" />
      <g transform="translate(200 0) scale(1 1)">
        <path d="M74 276c10-16 26-10 28 0c14-6 26 6 18 18c10 8 2 22-12 18c-10 10-24 4-24-6c-14 0-20-18-10-30Z" fill="#ffe9c4" opacity=".92" />
      </g>
      <g transform="translate(200 0) scale(-1 1)">
        <path d="M74 276c10-16 26-10 28 0c14-6 26 6 18 18c10 8 2 22-12 18c-10 10-24 4-24-6c-14 0-20-18-10-30Z" fill="#ffe9c4" opacity=".92" />
      </g>
      <path d="M70 56L36 128H64L46 186L104 108H74L96 56Z" fill="#ffd45e" />
      <path d="M330 48L304 112H328L314 162L364 94H338L356 48Z" fill="#ffd45e" />
    </Art>
  );
}

export function GratefulArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="gratefulArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0a92c" />
          <stop offset="0.7" stopColor="#fbd985" />
        </linearGradient>
        <radialGradient id="gratefulArt-g">
          <stop offset="0" stopColor="#fffbe0" stopOpacity="0.9" />
          <stop offset=".35" stopColor="#fffbe0" stopOpacity="0.36" />
          <stop offset="1" stopColor="#fffbe0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#gratefulArt-s)" />
      <path d="M200 196L820 205L809 310ZM200 196L760 462L731 516ZM200 196L632 641L550 708ZM200 196L408 780L349 798ZM200 196L191 816L86 805ZM200 196L-66 756L-120 727ZM200 196L-245 628L-312 546ZM200 196L-384 404L-402 345ZM200 196L-420 187L-409 82ZM200 196L-360 -70L-331 -124ZM200 196L-232 -249L-150 -316ZM200 196L-8 -388L51 -406ZM200 196L209 -424L314 -413ZM200 196L466 -364L520 -335ZM200 196L645 -236L712 -154ZM200 196L784 -12L802 47Z" fill="#fff8d8" opacity="0.28" />
      <circle cx="200" cy="196" r="386" fill="url(#gratefulArt-g)" />
      <circle cx="200" cy="196" r="84" fill="#fff6cf" />
      <path d="M0 330C70 280 130 290 200 318S330 330 400 270V500H0Z" fill="#e0a53c" />
      <path d="M0 372C90 330 160 372 230 384S350 372 400 346V500H0Z" fill="#8f9139" />
      <path d="M0 428C80 396 150 408 220 424S340 440 400 412V500H0Z" fill="#3d5a2a" />
      <g transform="translate(200 0) scale(1 1)">
        <path d="M44 330C74 290 92 250 104 182" fill="none" stroke="#e9ede0" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M103 184L106 164" fill="none" stroke="#8a5636" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M96 170C88 150 92 128 98 120C102 116 106 122 105 130C108 116 116 116 115 130C120 122 126 126 122 138C128 136 130 142 126 150C122 164 116 172 108 174Z" fill="#8a5636" />
      </g>
      <g transform="translate(200 0) scale(-1 1)">
        <path d="M44 330C74 290 92 250 104 182" fill="none" stroke="#e9ede0" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M103 184L106 164" fill="none" stroke="#8a5636" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M96 170C88 150 92 128 98 120C102 116 106 122 105 130C108 116 116 116 115 130C120 122 126 126 122 138C128 136 130 142 126 150C122 164 116 172 108 174Z" fill="#8a5636" />
      </g>
      <path d="M134 500C132 420 134 344 156 322Q200 302 244 322C266 344 268 420 266 500Z" fill="#fbfaf0" />
      <path d="M178 314Q200 342 222 314L216 304H184Z" fill="#d5dccb" />
      <path d="M184 274H216V316Q200 330 184 316Z" fill="#6f4229" />
      <ellipse cx="158" cy="244" rx="8" ry="11" fill="#8a5636" />
      <ellipse cx="242" cy="244" rx="8" ry="11" fill="#8a5636" />
      <path d="M158 232C158 182 242 182 242 232C242 270 224 294 200 294C176 294 158 270 158 232Z" fill="#8a5636" />
      <path d="M154 240C144 174 182 168 204 174C240 170 254 206 246 240C242 228 240 220 234 214C210 222 182 220 166 212C160 222 156 230 154 240Z" fill="#1f120d" />
      <path d="M170 240q9 9 18 0M212 240q9 9 18 0" fill="none" stroke="#1f120d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M182 262Q200 270 218 262Q214 284 200 284T182 262Z" fill="#fff" />
      <ellipse cx="166" cy="256" rx="9" ry="6" fill="#b0603f" opacity=".6" />
      <ellipse cx="234" cy="256" rx="9" ry="6" fill="#b0603f" opacity=".6" />
      <path d="M200 398C176 380 176 356 190 356Q198 356 200 364Q202 356 210 356C224 356 224 380 200 398Z" fill="#d8572f" />
      <path d="M52 392V500" fill="none" stroke="#2f5a2c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(52 392) scale(1.25)">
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
      <path d="M104 424V500" fill="none" stroke="#2f5a2c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(104 424) scale(1)">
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
      <path d="M350 388V500" fill="none" stroke="#2f5a2c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(350 388) scale(1.25)">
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
      <path d="M300 424V500" fill="none" stroke="#2f5a2c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(300 424) scale(1)">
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
      <path d="M24 440V500" fill="none" stroke="#2f5a2c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(24 440) scale(0.9)">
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
      <path d="M378 440V500" fill="none" stroke="#2f5a2c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(378 440) scale(0.9)">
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
      <path d="M0 462C100 446 280 446 400 462V500H0Z" fill="#24401f" />
    </Art>
  );
}

export function FarFromGodArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="farFromGodArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#071f24" />
          <stop offset="0.75" stopColor="#2a6a62" />
        </linearGradient>
        <radialGradient id="farFromGodArt-g">
          <stop offset="0" stopColor="#fae7ae" stopOpacity="0.75" />
          <stop offset=".35" stopColor="#fae7ae" stopOpacity="0.3" />
          <stop offset="1" stopColor="#fae7ae" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#farFromGodArt-s)" />
      <circle cx="345" cy="142" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="147" cy="40" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="217" cy="105" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="245" cy="159" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="327" cy="150" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="207" cy="76" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="316" cy="99" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="242" cy="74" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="382" cy="78" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="91" cy="46" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="250" cy="181" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="364" cy="74" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="334" cy="31" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="300" cy="100" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="316" cy="72" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="185" cy="151" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="64" cy="199" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="236" cy="97" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="245" cy="122" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="375" cy="38" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="9" cy="161" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="41" cy="152" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="395" cy="45" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="101" cy="64" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="130" cy="113" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="364" cy="76" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="233" cy="182" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="52" cy="37" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="349" cy="157" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="310" cy="37" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="248" cy="31" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="273" cy="110" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="353" cy="19" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="17" cy="27" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="11" cy="180" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="130" cy="195" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="80" cy="61" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="323" cy="105" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="209" cy="176" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="357" cy="47" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="306" cy="170" r="200" fill="url(#farFromGodArt-g)" />
      <path d="M306 170L926 179L915 284ZM306 170L850 467L818 519ZM306 170L685 660L597 718ZM306 170L414 781L352 788ZM306 170L159 772L59 739ZM306 170L-104 635L-149 592ZM306 170L-257 431L-293 332ZM306 170L-313 139L-307 77ZM306 170L-249 -107L-194 -197ZM306 170L-56 -333L-4 -367ZM306 170L177 -436L282 -450ZM306 170L474 -427L533 -407ZM306 170L700 -309L775 -235ZM306 170L877 -71L899 -13Z" fill="#f8e9b8" opacity="0.09" />
      <path d="M0 330C60 300 120 320 200 310S340 320 400 300V500H0Z" fill="#215a50" />
      <path d="M299 88h16v182h-16Z" fill="#fff3cf" />
      <path d="M262 134h90v16h-90Z" fill="#fff3cf" />
      <path d="M309 88h6v182h-6ZM262 145h90v5h-90Z" fill="#e0bd6c" />
      <path d="M246 268C280 258 350 256 400 264V500H282C286 440 262 400 266 350C268 320 252 300 246 268Z" fill="#14463c" />
      <path d="M246 268C280 258 350 256 400 264V282C340 274 290 276 252 286Z" fill="#3a8a70" />
      <path d="M0 306C40 298 120 298 162 308C156 340 142 350 146 390C150 430 130 460 134 500H0Z" fill="#0f3a32" />
      <path d="M0 306C40 298 120 298 162 308L156 326C110 316 50 316 0 324Z" fill="#2f7a64" />
      <path d="M86 302L92 256H122L128 302H112L107 272L102 302Z" fill="#22383c" />
      <path d="M82 262C78 220 88 198 107 198S136 220 132 262Q107 272 82 262Z" fill="#d9a441" />
      <path d="M86 216C76 232 76 246 80 262M128 216C138 232 138 246 134 262" fill="none" stroke="#c08d33" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="107" cy="176" r="20" fill="#2b1b14" />
      <path d="M100 192h14v10h-14Z" fill="#a86c45" />
    </Art>
  );
}

export function TemptedArt({ viewBox = "0 0 400 500" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="temptedArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3c4a18" />
          <stop offset="0.8" stopColor="#a9a04c" />
        </linearGradient>
        <radialGradient id="temptedArt-g">
          <stop offset="0" stopColor="#fff0b0" stopOpacity="0.7" />
          <stop offset=".35" stopColor="#fff0b0" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff0b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#temptedArt-s)" />
      <path d="M230 200L850 209L839 314ZM230 200L774 497L742 549ZM230 200L609 690L521 748ZM230 200L338 811L276 818ZM230 200L83 802L-17 769ZM230 200L-180 665L-225 622ZM230 200L-333 461L-369 362ZM230 200L-389 169L-383 107ZM230 200L-325 -77L-270 -167ZM230 200L-132 -303L-80 -337ZM230 200L101 -406L206 -420ZM230 200L398 -397L457 -377ZM230 200L624 -279L699 -205ZM230 200L801 -41L823 17Z" fill="#fff0b8" opacity="0.1" />
      <circle cx="236" cy="220" r="210" fill="url(#temptedArt-g)" />
      <path d="M0 400C90 370 160 400 230 396S350 380 400 370V500H0Z" fill="#2f3a14" />
      <path d="M30 500C62 400 60 240 34 0H112C108 90 116 130 150 128C230 124 300 96 400 92V122C310 128 250 156 160 164C122 168 118 250 124 330C128 410 140 460 158 500Z" fill="#4a2d17" />
      <path d="M34 0H62C82 200 82 380 60 500H30C62 400 60 240 34 0Z" fill="#362010" />
      <g transform="translate(170 88) rotate(-20) scale(1)">
        <path d="M0 26C-26 8 -20 -22 0 -40C20 -22 26 8 0 26Z" fill="#5b7a2c" />
        <path d="M0 22V-28" fill="none" stroke="#7f9c42" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(222 70) rotate(20) scale(1.1)">
        <path d="M0 26C-26 8 -20 -22 0 -40C20 -22 26 8 0 26Z" fill="#5b7a2c" />
        <path d="M0 22V-28" fill="none" stroke="#7f9c42" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(286 58) rotate(-15) scale(1.1)">
        <path d="M0 26C-26 8 -20 -22 0 -40C20 -22 26 8 0 26Z" fill="#5b7a2c" />
        <path d="M0 22V-28" fill="none" stroke="#7f9c42" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(350 60) rotate(25) scale(1)">
        <path d="M0 26C-26 8 -20 -22 0 -40C20 -22 26 8 0 26Z" fill="#5b7a2c" />
        <path d="M0 22V-28" fill="none" stroke="#7f9c42" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(328 146) rotate(160) scale(0.9)">
        <path d="M0 26C-26 8 -20 -22 0 -40C20 -22 26 8 0 26Z" fill="#5b7a2c" />
        <path d="M0 22V-28" fill="none" stroke="#7f9c42" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(200 182) rotate(200) scale(0.8)">
        <path d="M0 26C-26 8 -20 -22 0 -40C20 -22 26 8 0 26Z" fill="#5b7a2c" />
        <path d="M0 22V-28" fill="none" stroke="#7f9c42" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(136 66) rotate(10) scale(0.9)">
        <path d="M0 26C-26 8 -20 -22 0 -40C20 -22 26 8 0 26Z" fill="#5b7a2c" />
        <path d="M0 22V-28" fill="none" stroke="#7f9c42" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(382 140) rotate(150) scale(0.9)">
        <path d="M0 26C-26 8 -20 -22 0 -40C20 -22 26 8 0 26Z" fill="#5b7a2c" />
        <path d="M0 22V-28" fill="none" stroke="#7f9c42" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(258 46) rotate(60) scale(0.9)">
        <path d="M0 26C-26 8 -20 -22 0 -40C20 -22 26 8 0 26Z" fill="#5b7a2c" />
        <path d="M0 22V-28" fill="none" stroke="#7f9c42" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M262 138V206" fill="none" stroke="#362010" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M262 212C246 194 208 200 206 240C204 280 236 306 252 300Q262 296 272 300C290 306 320 280 318 240C316 200 278 194 262 212Z" fill="#d8362a" />
      <path d="M262 212C278 194 316 200 318 240C320 280 290 306 272 300C300 280 304 236 262 212Z" fill="#a92119" />
      <ellipse cx="230" cy="232" rx="8" ry="14" fill="#f28a72" transform="rotate(20 230 232)" />
      <path d="M264 204C272 182 292 178 306 184C300 202 282 210 264 204Z" fill="#6f9434" />
      <path d="M60 470C150 470 160 400 90 386C20 372 40 316 100 316C170 316 160 250 100 244C60 240 62 196 104 196C130 196 140 214 158 222" fill="none" stroke="#16350f" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 470C150 470 160 400 90 386C20 372 40 316 100 316C170 316 160 250 100 244C60 240 62 196 104 196C130 196 140 214 158 222" fill="none" stroke="#7fae3a" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 470C150 470 160 400 90 386C20 372 40 316 100 316C170 316 160 250 100 244C60 240 62 196 104 196C130 196 140 214 158 222" fill="none" stroke="#c9d86a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3 20" />
      <path d="M144 208C160 194 190 204 196 226C196 240 172 248 152 240C138 234 134 218 144 208Z" fill="#7fae3a" stroke="#16350f" strokeWidth="4" />
      <circle cx="170" cy="216" r="5" fill="#ffe28a" />
      <circle cx="171" cy="216" r="2.5" fill="#1c1e0a" />
      <path d="M196 230L212 238L222 234M212 238L218 246" fill="none" stroke="#d8362a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M0 446C90 430 190 452 260 446S360 434 400 440V500H0Z" fill="#1c1e0a" />
    </Art>
  );
}

export function JourneysArt({ viewBox = "0 0 390 220" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="journeysArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081f2a" />
          <stop offset="0.75" stopColor="#2a6660" />
        </linearGradient>
        <radialGradient id="journeysArt-g">
          <stop offset="0" stopColor="#fbdc94" stopOpacity="0.6" />
          <stop offset=".35" stopColor="#fbdc94" stopOpacity="0.24" />
          <stop offset="1" stopColor="#fbdc94" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="390" height="220" fill="url(#journeysArt-s)" />
      <circle cx="370" cy="16" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="343" cy="67" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="274" cy="75" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="372" cy="89" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="218" cy="72" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="61" cy="46" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="189" cy="14" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="341" cy="32" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="266" cy="87" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="151" cy="47" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="342" cy="10" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="61" cy="86" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="90" cy="9" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="72" cy="84" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="339" cy="71" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="131" cy="24" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="73" cy="52" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="363" cy="85" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="288" cy="84" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="226" cy="82" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="306" cy="52" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="348" cy="90" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="380" cy="12" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="186" cy="96" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="278" cy="54" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="277" cy="12" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="131" cy="63" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="120" cy="55" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="28" cy="29" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="372" cy="90" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="186" cy="21" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="347" cy="77" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="247" cy="45" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="193" cy="14" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="117" cy="72" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="274" cy="38" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="187" cy="48" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="295" cy="45" r="2" fill="#f8efd2" opacity="0.7" />
      <circle cx="125" cy="65" r="1.3" fill="#f8efd2" opacity="0.7" />
      <circle cx="199" cy="11" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="112" cy="92" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="296" cy="16" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="36" cy="27" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="84" cy="67" r="1" fill="#f8efd2" opacity="0.95" />
      <circle cx="133" cy="50" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="36" cy="56" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="286" cy="118" r="130" fill="url(#journeysArt-g)" />
      <circle cx="338" cy="38" r="15" fill="#fbeecb" />
      <path d="M0 150C80 128 170 150 240 134S350 122 390 130V220H0Z" fill="#24584d" />
      <path d="M286 172C250 182 330 194 262 222" fill="none" stroke="#e6cf98" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M246 128h62v44h-62Z" fill="#eadfc4" />
      <path d="M238 130L252 106H304L314 130Z" fill="#a5522e" />
      <path d="M286 88h32v84h-32Z" fill="#fbf3da" />
      <path d="M280 90L302 52 324 90Z" fill="#c0643a" />
      <path d="M302 52V32M295 39H309" fill="none" stroke="#f0dca7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M294 172v-20a8 8 0 0 1 16 0v20Z" fill="#6b3a16" />
      <path d="M297 118v-10a5 5 0 0 1 10 0v10Z" fill="#ffcf5c" />
      <path d="M254 156v-12a5 5 0 0 1 10 0v12ZM271 156v-12a5 5 0 0 1 10 0v12Z" fill="#ffcf5c" />
      <path d="M344 110C359 148 356 174 344 176C332 174 329 148 344 110Z" fill="#0f3a30" />
      <path d="M364 126.5C375.25 155 373 174 364 176C355 174 352.75 155 364 126.5Z" fill="#0f3a30" />
      <path d="M226 129.8C236.5 156.4 234.4 174 226 176C217.6 174 215.5 156.4 226 129.8Z" fill="#0f3a30" />
      <path d="M0 178C70 160 150 182 232 176C240 190 250 200 226 220H0Z" fill="#143d33" />
      <path d="M390 168C350 168 320 178 306 190C296 200 300 210 290 220H390Z" fill="#143d33" />
    </Art>
  );
}

export function TalkArt({ viewBox = "0 0 390 200" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="talkArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f4c58" />
          <stop offset="0.65" stopColor="#d99a6c" />
        </linearGradient>
        <radialGradient id="talkArt-g">
          <stop offset="0" stopColor="#ffdf9c" stopOpacity="0.85" />
          <stop offset=".35" stopColor="#ffdf9c" stopOpacity="0.34" />
          <stop offset="1" stopColor="#ffdf9c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="390" height="200" fill="url(#talkArt-s)" />
      <circle cx="222" cy="122" r="120" fill="url(#talkArt-g)" />
      <circle cx="222" cy="122" r="25" fill="#fdeab0" />
      <path d="M0 104C70 92 140 122 196 126H0ZM250 126C300 122 340 88 390 82V126Z" fill="#4a6a62" />
      <rect y="125" width="390" height="75" fill="#24595a" />
      <rect x="196" y="134" width="52" height="4" rx="2" fill="#fbdc94" opacity="0.9" />
      <rect x="206" y="146" width="34" height="4" rx="2" fill="#fbdc94" opacity="0.75" />
      <rect x="186" y="158" width="70" height="4" rx="2" fill="#fbdc94" opacity="0.55" />
      <rect x="208" y="170" width="28" height="4" rx="2" fill="#fbdc94" opacity="0.45" />
      <path d="M270 200C300 164 350 160 390 164V200Z" fill="#143d2c" />
      <path d="M330 172C334 146 328 130 330 104M331 134C340 124 348 120 356 112" fill="none" stroke="#4b2d18" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="296" cy="92" r="30" fill="#1f5b3c" />
      <circle cx="364" cy="92" r="32" fill="#1f5b3c" />
      <circle cx="330" cy="64" r="42" fill="#2c7a4f" />
      <circle cx="312" cy="82" r="24" fill="#348a5a" />
      <circle cx="350" cy="54" r="22" fill="#348a5a" />
      <circle cx="300" cy="98" r="4.5" fill="#f0dca7" />
      <circle cx="322" cy="52" r="4.5" fill="#f0dca7" />
      <circle cx="338" cy="84" r="4.5" fill="#f0dca7" />
      <circle cx="360" cy="72" r="4.5" fill="#f0dca7" />
      <circle cx="372" cy="102" r="4.5" fill="#f0dca7" />
      <circle cx="346" cy="38" r="4.5" fill="#f0dca7" />
      <g transform="translate(196 40) scale(.9)">
        <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
        <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#e4e6da" />
      </g>
    </Art>
  );
}
