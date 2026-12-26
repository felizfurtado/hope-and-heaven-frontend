import { useEffect, useState } from "react";

/*
  Page loader for Hope & Heaven: the logo with a gold light circling it, on deep green.
  Everything is in this one file; only the logo comes from outside.

  <PageLoader logoSrc="/logo.png" />                       full screen
  <PageLoader logoSrc="/logo.png" fullScreen={false} />    small, inside a section

  Props
    logoSrc   path to the logo
    text      line at the bottom; pass "" to hide it
    delay     milliseconds to wait before showing, so fast pages never flash a loader
*/

// Small lights that drift up: [left %, size px, seconds, delay]
const LIGHTS = [
  [12, 4, 9, 0], [24, 3, 11, 4], [35, 5, 10, 7], [46, 3, 12, 2],
  [58, 4, 9.5, 5.5], [69, 3, 11.5, 1], [80, 5, 10.5, 8], [90, 3, 9, 3],
];

export default function PageLoader({
  logoSrc = "/logo.png",
  fullScreen = true,
  text = "Preparing a quiet place for you",
  delay = 200,
}) {
  const [visible, setVisible] = useState(delay === 0);

  useEffect(() => {
    if (delay === 0) return undefined;
    const id = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(id);
  }, [delay]);

  const mark = (
    <div className="pl-mark">
      <span className="pl-track" />
      <span className="pl-light" />
      <span className="pl-logo"><img src={logoSrc} alt="" /></span>
    </div>
  );

  if (!fullScreen) {
    return (
      <div className="pl-small" role="status" aria-label="Loading">
        <style>{CSS}</style>
        {visible && mark}
      </div>
    );
  }

  return (
    <div className="pl" role="status" aria-label="Loading">
      <style>{CSS}</style>
      <span className="pl-beams" />
      <span className="pl-glow" />
      {LIGHTS.map(([left, size, seconds, wait]) => (
        <span
          key={left}
          className="pl-spark"
          style={{ left: `${left}%`, width: size, height: size, animationDuration: `${seconds}s`, animationDelay: `-${wait}s` }}
        />
      ))}
      {visible && (
        <div className="pl-center">
          {mark}
          <strong>Hope &amp; Heaven</strong>
          <span className="pl-by">BY ASHER</span>
        </div>
      )}
      {visible && text && <p>{text}</p>}
    </div>
  );
}

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Lora:ital,wght@1,400&family=Red+Hat+Display:wght@800&family=Red+Hat+Text:wght@600&display=swap");

.pl { position: fixed; z-index: 100; top: 0; right: 0; bottom: 0; left: 0; display: grid; place-items: center; overflow: hidden; background: radial-gradient(circle at 50% 42%, #37745f 0%, #214a3c 38%, #142a22 78%); color: #fff; text-align: center; }
.pl *, .pl-small * { box-sizing: border-box; }

.pl-beams { position: absolute; left: 50%; top: 42%; width: 200vmax; height: 200vmax; margin: -100vmax 0 0 -100vmax; background: repeating-conic-gradient(rgba(255,240,196,0.1) 0deg 7deg, rgba(255,240,196,0) 13deg 24deg, rgba(255,240,196,0.1) 30deg); -webkit-mask-image: radial-gradient(circle, #000 0%, transparent 34%); mask-image: radial-gradient(circle, #000 0%, transparent 34%); animation: pl-turn 70s linear infinite; }
.pl-glow { position: absolute; left: 50%; top: 42%; width: 420px; height: 420px; margin: -210px 0 0 -210px; border-radius: 50%; background: radial-gradient(circle, rgba(251,220,148,0.55) 0%, rgba(251,220,148,0.16) 42%, rgba(251,220,148,0) 70%); animation: pl-breathe 3.6s ease-in-out infinite; }
.pl-spark { position: absolute; bottom: -12px; border-radius: 50%; background: #fbe7a8; box-shadow: 0 0 10px 2px rgba(251,231,168,0.5); opacity: 0; animation: pl-rise linear infinite; }

.pl-center { position: absolute; left: 0; right: 0; top: 42%; display: flex; flex-direction: column; align-items: center; margin-top: -92px; animation: pl-show 0.7s cubic-bezier(0.2, 0.8, 0.3, 1); }
.pl-mark { position: relative; flex: none; width: 184px; height: 184px; }
.pl-track, .pl-light { position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: 50%; }
.pl-track { border: 3px solid rgba(240,220,167,0.24); }
.pl-light { background: conic-gradient(rgba(240,220,167,0) 0deg 120deg, #e2aa36 280deg, #fff3c8 360deg); -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px)); mask: radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px)); animation: pl-turn 1.8s linear infinite; }
.pl-logo { position: absolute; top: 15px; right: 15px; bottom: 15px; left: 15px; display: grid; place-items: center; border-radius: 50%; overflow: hidden; background: #efe7d3; box-shadow: 0 14px 40px rgba(8,24,20,0.38); }
.pl-logo img { width: 74%; height: 74%; object-fit: contain; }

.pl strong { margin-top: 30px; font: 800 32px/1.15 "Red Hat Display", system-ui, sans-serif; letter-spacing: -0.02em; }
.pl-by { margin-top: 8px; padding-left: 0.32em; font: 600 12px/1.3 "Red Hat Text", system-ui, sans-serif; letter-spacing: 0.32em; color: #f0dca7; }
.pl p { position: absolute; left: 24px; right: 24px; bottom: calc(56px + env(safe-area-inset-bottom)); margin: 0; font: italic 400 17px/1.5 Lora, serif; color: #e4e9dc; animation: pl-show 1.2s ease-out; }

.pl-small { display: grid; place-items: center; min-height: 160px; }
.pl-small .pl-mark { width: 92px; height: 92px; }
.pl-small .pl-track { border-color: rgba(201,143,28,0.24); }
.pl-small .pl-light { background: conic-gradient(rgba(201,143,28,0) 0deg 120deg, #c98f1c 360deg); }
.pl-small .pl-logo { top: 9px; right: 9px; bottom: 9px; left: 9px; box-shadow: 0 4px 12px rgba(27,53,44,0.16); }

@keyframes pl-turn { to { transform: rotate(360deg); } }
@keyframes pl-breathe { 0%, 100% { opacity: 0.7; transform: scale(0.94); } 50% { opacity: 1; transform: scale(1.06); } }
@keyframes pl-show { from { opacity: 0; transform: translateY(14px); } }
@keyframes pl-rise { 0% { opacity: 0; transform: translateY(0); } 15% { opacity: 0.85; } 75% { opacity: 0.5; } 100% { opacity: 0; transform: translateY(-88vh); } }
@media (prefers-reduced-motion: reduce) {
  .pl-beams, .pl-glow, .pl-spark, .pl-center, .pl p { animation: none; }
  .pl-light { animation-duration: 5s; }
}
`;
