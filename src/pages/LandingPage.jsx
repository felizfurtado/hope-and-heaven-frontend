import shepherdPhoto from "../assets/shepherd.jpg";
import prayerPhoto from "../assets/prayer-circle.jpg";
import sadPhoto from "../assets/home/feeling-sad.jpg";
import anxiousPhoto from "../assets/home/feeling-anxious.jpg";
import angryPhoto from "../assets/home/feeling-anger.jpg";
import gratefulPhoto from "../assets/home/feeling-grateful.jpg";
import farPhoto from "../assets/home/feeling-far.jpg";
import temptedPhoto from "../assets/home/feeling-tempted.jpg";
import heroBanner from "../assets/hero.jpg";
import { useRef, useState } from "react";

/*
  Public home page for hopeandheaven.com: what visitors see before they sign in.
  Works on phones, tablets and computers. Everything is in this one file; only the logo
  comes from outside. The SVG pictures are at the bottom.

  <LandingPage
    logoSrc="/logo.png"
    onGetStarted={(feelingId) => navigate("/app/login")}   // feelingId is set when someone picked a feeling
    onLogin={() => navigate("/app/login")}
    termsUrl="/terms"
    privacyUrl="/privacy"
    instagramUrl="https://www.instagram.com/..."   // optional
    youtubeUrl="https://www.youtube.com/..."       // optional
    contactEmail="..."                             // optional
  />
*/

const FEELINGS = [
  { id: "sad", name: "Sad", Art: () => <img className="lp-photo" src={sadPhoto} alt="" />, bg: "#102e2f", glow: "#2f7480", saint: "St. Monica wept and prayed for years. Her tears were not wasted.", line: "You are not alone in this." },
  { id: "anxious", name: "Anxious", Art: () => <img className="lp-photo" src={anxiousPhoto} alt="" />, bg: "#1a4f39", glow: "#3f9a6b", saint: "St. Dymphna is the saint many turn to when their mind will not rest.", line: "Take a breath. One thing at a time." },
  { id: "angry", name: "Angry", Art: () => <img className="lp-photo" src={angryPhoto} alt="" />, bg: "#4a1508", glow: "#b5431f", saint: "St. Jerome fought his own hot temper, and God still used him.", line: "You can bring this to God too." },
  { id: "grateful", name: "Grateful", Art: () => <img className="lp-photo" src={gratefulPhoto} alt="" />, bg: "#6b420a", glow: "#c98a28", saint: "St. Francis thanked God for the sun, the birds and the smallest things.", line: "Let us give thanks together." },
  { id: "far", name: "Far from God", Art: () => <img className="lp-photo" src={farPhoto} alt="" />, bg: "#0b2a2c", glow: "#2c7278", saint: "St. Augustine ran from God for years before he came home.", line: "He is closer than it feels." },
  { id: "tempted", name: "Tempted", Art: () => <img className="lp-photo" src={temptedPhoto} alt="" />, bg: "#2b3611", glow: "#75862f", saint: "St. Michael is the one we ask to defend us in battle.", line: "You can begin again today." },
];
const FACE = "86 76 228 228";

const SAINTS = [
  { name: "St. Dymphna", theme: "Anxious minds", Art: () => <DymphnaWindow /> },
  { name: "St. Rita", theme: "Family pain", Art: () => <RitaWindow /> },
  { name: "St. Francis", theme: "Peace", Art: () => <FrancisWindow /> },
  { name: "St. Joan", theme: "Courage", Art: () => <JoanWindow /> },
  { name: "St. Clare", theme: "Trust", Art: () => <ClareWindow /> },
  { name: "St. Maximilian", theme: "Sacrifice", Art: () => <MaximilianWindow /> },
];

// Example requests, so visitors can try lighting a candle.
const REQUESTS = [
  { id: 1, text: "For my parents, who live far away", bg: "#f0dca7", fg: "#3d2f0c" },
  { id: 2, text: "Help me find peace", bg: "#2c614f", fg: "#ffffff" },
  { id: 3, text: "I have an interview on Monday", bg: "#f8f4e9", fg: "#1b352c" },
  { id: 4, text: "I want to pray again after a long time", bg: "#7c3a2a", fg: "#ffffff" },
];

export default function LandingPage({
  logoSrc = "/logo.png",
  onGetStarted,
  onLogin,
  termsUrl = "/terms",
  privacyUrl = "/privacy",
  instagramUrl = "",
  youtubeUrl = "",
  contactEmail = "",
}) {
  const start = () => onGetStarted?.();
  const jump = (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    e.preventDefault();
    document.querySelector(link.getAttribute("href"))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="lp">
      <style>{CSS}</style>

      <div className="lp-hero">
        <span className="lp-beams" />
        <header className="lp-nav lp-wrap">
          <Brand logoSrc={logoSrc} />
          <nav aria-label="Page" onClick={jump}>
            <a href="#how">How it works</a>
            <a href="#prayer">Prayer Circle</a>
            <a href="#saints">Saints</a>
          </nav>
          <button className="lp-login" onClick={onLogin}>Log in</button>
        </header>
        <div className="lp-hero-text lp-wrap">
          <h1>Find hope, healing and peace in Jesus.</h1>
          <p>Tell us how your heart is today. We’ll give you a Bible verse, a prayer and a saint who went through it too.</p>
          <button className="lp-gold" onClick={start}>Get started free</button>
        </div>
        <div className="lp-scene"><img src={heroBanner} alt="" /></div>
      </div>

      <Feelings onGetStarted={onGetStarted} />

      <ThreeTaps />

      <section className="lp-prayer" id="prayer">
        <div className="lp-wrap lp-prayer-in">
          <div className="lp-pio"><img className="lp-photo" src={prayerPhoto} alt="" /></div>
          <div>
            <h2>No one here prays alone.</h2>
            <p>Share what you need, or light a candle for someone else. Try it on these examples.</p>
            <div className="lp-requests">
              {REQUESTS.map((r) => <Request key={r.id} request={r} />)}
            </div>
            <button className="lp-gold" onClick={start}>Join the Prayer Circle</button>
          </div>
        </div>
      </section>

      <section className="lp-saints" id="saints">
        <div className="lp-wrap">
          <h2>They went through it too.</h2>
          <p className="lp-sub">Short stories of saints who knew fear, grief and doubt, and kept trusting God.</p>
        </div>
        <div className="lp-windows">
          {SAINTS.map(({ name, theme, Art }) => (
            <button key={name} onClick={start}>
              <span className="lp-window"><Art /></span>
              <strong>{name}</strong>
              <span>{theme}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="lp-last">
        <span className="lp-beams" />
        <div className="lp-wrap">
          <blockquote>
            “Come to me, all you who labor and are heavily burdened, and I will give you rest.”
            <cite>Matthew 11:28</cite>
          </blockquote>
          <button className="lp-gold" onClick={start}>Get started free</button>
        </div>
        <div className="lp-shepherd"><img className="lp-photo" src={shepherdPhoto} alt="" /></div>
      </section>

      <footer className="lp-foot">
        <div className="lp-wrap">
          <Brand logoSrc={logoSrc} />
          <div className="lp-links">
            {instagramUrl && <a href={instagramUrl}>Instagram</a>}
            {youtubeUrl && <a href={youtubeUrl}>YouTube</a>}
            {contactEmail && <a href={`mailto:${contactEmail}`}>Contact</a>}
            <a href={termsUrl}>Terms</a>
            <a href={privacyUrl}>Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------- How is your heart today? ---------- */

function Feelings({ onGetStarted }) {
  const [id, setId] = useState("sad");
  const spot = FEELINGS.findIndex((f) => f.id === id);
  const current = FEELINGS[spot];
  const { Art, bg, glow } = current;

  return (
    <section className="lp-feel lp-wrap">
      <h2>How is your heart today?</h2>
      <div className="lp-faces">
        {FEELINGS.map((f) => (
          <button key={f.id} type="button" className={f.id === id ? "lp-pick lp-pick-on" : "lp-pick"} aria-pressed={f.id === id} onClick={() => setId(f.id)}>
            <span className="lp-face"><span><f.Art viewBox={FACE} /></span></span>
            <span className="lp-pick-name">{f.name}</span>
          </button>
        ))}
      </div>

      <div className="lp-stage" style={{ "--bg": bg, "--glow": glow, "--spot": spot }} aria-live="polite">
        <div className="lp-stage-in">
          <span className="lp-beams" />
          <div className="lp-stage-art" key={id}>
            <Art viewBox="0 30 400 420" />
          </div>
          <span className="lp-stage-shade" />
        </div>
        <div className="lp-stage-text">
          <h3>{current.line}</h3>
          <p>{current.saint}</p>
          <button className="lp-gold" onClick={() => onGetStarted?.(id)}>Find comfort for this</button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Comfort is three taps away ---------- */

function ThreeTaps() {
  const sky = useRef(null);
  // On phones the sky moves with the swipe: rain first, sunrise last.
  const onScroll = (e) => {
    const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
    const room = scrollWidth - clientWidth;
    if (sky.current && room > 0) sky.current.style.setProperty("--swipe", Math.min(1, Math.max(0, scrollLeft / room)));
  };

  return (
    <section className="lp-how" id="how">
      <div className="lp-sky" ref={sky}><div><DawnSky /></div></div>
      <div className="lp-wrap">
        <h2>Comfort is three taps away</h2>
        <div className="lp-screens" onScroll={onScroll}>
          <Screen caption="Tap how you feel"><MiniFeelings /></Screen>
          <Screen caption="Pick the words that fit"><MiniQuestions /></Screen>
          <Screen caption="Receive a verse and a prayer"><MiniAnswer /></Screen>
        </div>
      </div>
    </section>
  );
}

function Screen({ caption, children }) {
  return (
    <figure className="lp-screen">
      <div className="lp-phone">{children}</div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function MiniFeelings() {
  return (
    <div className="lp-mini lp-mini-one">
      <strong>How is your heart today?</strong>
      <div className="lp-mini-faces">
        {FEELINGS.map((f) => (
          <span key={f.id} className={f.id === "sad" ? "lp-mini-on" : undefined} style={{ background: f.bg }}>
            <i><f.Art viewBox="82 74 236 236" /></i>
            <em style={{ background: `linear-gradient(${f.bg}00, ${f.bg} 62%)` }}>{f.name}</em>
            {f.id === "sad" && <u className="lp-tap" />}
          </span>
        ))}
      </div>
    </div>
  );
}

function MiniQuestions() {
  return (
    <div className="lp-mini">
      <div className="lp-mini-top" style={{ background: "#102e2f" }}>
        <div className="lp-mini-art"><img className="lp-photo" src={sadPhoto} alt="" /></div>
        <span style={{ background: "linear-gradient(90deg, #102e2f 22%, #102e2f00 62%)" }} />
        <b>Feeling lonely</b>
      </div>
      <div className="lp-mini-pad">
        <strong>Which one sounds most like you?</strong>
        <p className="lp-mini-q lp-mini-q-on">
          Do you feel like nobody understands you?
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#f3c766" /><path d="M7 12.4l3.4 3.4L17 9" fill="none" stroke="#1b352c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <u className="lp-tap" />
        </p>
        <p className="lp-mini-q">Do you feel forgotten by the people you love?</p>
        <p className="lp-mini-q lp-mini-q-more">Do you miss someone who used to be there?</p>
      </div>
    </div>
  );
}

function MiniAnswer() {
  return (
    <div className="lp-mini lp-mini-dawn">
      <div className="lp-mini-art lp-mini-tall"><img className="lp-photo" src={sadPhoto} alt="" /></div>
      <span className="lp-mini-fade" />
      <div className="lp-mini-pad lp-mini-verse">
        <p>Therefore, let us go forth with confidence toward the throne of grace, so that we may obtain mercy, and find grace, in a helpful time.</p>
        <b>Hebrews 4:16, CPDV</b>
      </div>
      <div className="lp-mini-gold">
        <strong>Pray with me</strong>
        <p>Calm my thoughts and remind me that I am never alone.</p>
      </div>
    </div>
  );
}

// Rain on the left, sunrise on the right.
const RAIN = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 137) % 640, y: (i * 89) % 430, long: 18 + (i % 4) * 7, fade: 0.5 * (1 - ((i * 137) % 640) / 720) + 0.08,
}));
const SUN_RAYS = Array.from({ length: 18 }, (_, i) => i * 20);

function DawnSky() {
  return (
    <svg viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="dawn-sky"><stop offset="0" stopColor="#35577a" /><stop offset=".4" stopColor="#3b7f7c" /><stop offset=".68" stopColor="#d99a4e" /><stop offset="1" stopColor="#f0b44f" /></linearGradient>
        <linearGradient id="dawn-top" x2="0" y2="1"><stop offset="0" stopColor="#143040" /><stop offset=".28" stopColor="#143040" stopOpacity=".82" /><stop offset=".72" stopColor="#143040" stopOpacity="0" /></linearGradient>
        <radialGradient id="dawn-ray" gradientUnits="userSpaceOnUse" cx="1150" cy="330" r="640"><stop offset=".3" stopColor="#fff0b8" stopOpacity=".42" /><stop offset="1" stopColor="#fff0b8" stopOpacity="0" /></radialGradient>
        <radialGradient id="dawn-glow"><stop offset="0" stopColor="#fff3c0" /><stop offset=".4" stopColor="#ffdf8a" stopOpacity=".7" /><stop offset="1" stopColor="#ffcf6a" stopOpacity="0" /></radialGradient>
      </defs>
      <path fill="url(#dawn-sky)" d="M-1000-900h3440v1540h-3440z" />
      <path fill="#143040" d="M-1000-900h3440V1h-3440z" />
      <path fill="url(#dawn-top)" d="M-1000 0h3440v640h-3440z" />

      <circle cx="1150" cy="330" r="430" fill="url(#dawn-glow)" />
      <g className="lp-sunrays" fill="url(#dawn-ray)">
        {SUN_RAYS.map((a) => <path key={a} d="M1150 330L1056-1370h188z" transform={`rotate(${a} 1150 330)`} />)}
      </g>
      <path fill="url(#dawn-top)" opacity=".6" d="M-1000 0h3440v640h-3440z" />
      <circle cx="1150" cy="330" r="196" fill="#ffe9a6" />

      <g className="lp-rain" stroke="#cfe4ee" strokeWidth="3" strokeLinecap="round">
        {RAIN.map((r, i) => <path key={i} opacity={r.fade} d={`M${r.x} ${r.y + 60}l-7 ${r.long}`} />)}
      </g>
      <g fill="#7d9db3">
        <path opacity=".5" d="M-60 150a52 52 0 0 1 70-66 74 74 0 0 1 136 8 48 48 0 0 1 62 58z" />
        <path opacity=".34" d="M330 238a34 34 0 0 1 46-42 50 50 0 0 1 92 6 32 32 0 0 1 40 36z" />
      </g>
      <g fill="#fff4d6" opacity=".85">
        <path d="M860 176a24 24 0 0 1 33-30 36 36 0 0 1 66 4 23 23 0 0 1 29 26z" opacity=".5" />
        <path d="M1318 150a28 28 0 0 1 38-35 42 42 0 0 1 77 5 27 27 0 0 1 34 30z" opacity=".6" />
      </g>
      <g fill="#fffaf0">
        <path d="M912 268c-14-22-32-28-48-26 12 8 16 20 28 32-10 6-20 6-28 4 14 14 38 16 54 2 8-2 14-8 22-8-6-6-12-8-18-6 2-18 12-30 22-38-18 2-30 18-32 40z" />
        <path transform="translate(520 40) scale(.9)" d="M912 268c-14-22-32-28-48-26 12 8 16 20 28 32-10 6-20 6-28 4 14 14 38 16 54 2 8-2 14-8 22-8-6-6-12-8-18-6 2-18 12-30 22-38-18 2-30 18-32 40z" />
      </g>

      <path fill="#4b8069" d="M-1000 470H0c180-66 330-70 520-18s380 34 540-14 270-30 380 8h1000v200h-3440z" />
      <path fill="#2f6a53" d="M-1000 534H0c200 20 330-58 560-40s300 62 500 44 260-60 380-46h1000v160h-3440z" />
      <path fill="#efe7d3" d="M-1000 600H0c240-34 420 4 700-6s460-42 740 0h1000v60h-3440z" />
    </svg>
  );
}

/* ---------- Prayer request ---------- */

function Request({ request }) {
  const [lit, setLit] = useState(false);
  return (
    <button className="lp-request" style={{ background: request.bg, color: request.fg }} aria-pressed={lit} onClick={() => setLit(!lit)}>
      <span className="lp-request-text">{request.text}</span>
      <span className="lp-request-foot">
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" fill="none">
          <path className={lit ? "lp-flame" : undefined} d="M12 2c3 4 4 5.5 4 7.5a4 4 0 0 1-8 0C8 7.5 9 6 12 2z" fill={lit ? "#f7a531" : "none"} />
          <path d="M8 17h8v5H8z" fill={lit ? "currentColor" : "none"} />
        </svg>
        {lit ? "You prayed" : "I prayed"}
      </span>
    </button>
  );
}

function Brand({ logoSrc }) {
  return (
    <div className="lp-brand">
      <span className="lp-logo"><img src={logoSrc} alt="" /></span>
      <span>
        <span className="lp-name">Hope &amp; Heaven</span>
        <span className="lp-by">BY ASHER</span>
      </span>
    </div>
  );
}

/* ---------- Styles ---------- */

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Lora:wght@400&family=Red+Hat+Display:wght@800&family=Red+Hat+Text:wght@400;500;600&display=swap");

.lp { overflow-x: clip; background: #efe7d3; color: #1b2a24; font-family: "Red Hat Text", system-ui, sans-serif; font-size: 17px; line-height: 1.55; }
.lp * { box-sizing: border-box; }
.lp h1, .lp h2, .lp h3, .lp p, .lp blockquote, .lp figure { margin: 0; padding: 0; }
.lp button { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.lp a { color: inherit; }
.lp button:focus-visible, .lp a:focus-visible { outline: 3px solid #c9982e; outline-offset: 3px; }
.lp-wrap { width: 100%; max-width: 1200px; margin: 0 auto; padding-right: 20px; padding-left: 20px; }
.lp h1, .lp h2, .lp h3 { font-family: "Red Hat Display", system-ui, sans-serif; font-weight: 800; letter-spacing: -0.03em; text-wrap: balance; }
.lp h2 { font-size: clamp(34px, 5vw, 60px); line-height: 1.04; color: #1b352c; }
.lp .lp-sub { max-width: 560px; margin-top: 14px; font-size: clamp(17px, 1.6vw, 20px); text-wrap: balance; }
.lp .lp-gold { display: inline-flex; align-items: center; justify-content: center; min-height: 60px; padding: 0 34px; border-radius: 30px; font-size: 18px; font-weight: 600; box-shadow: 0 10px 26px rgba(8,24,20,0.22); transition: background 0.15s, transform 0.15s; background: #1b352c; color: #fff; border: 1px solid rgba(255, 255, 255, 0.35); }
.lp .lp-gold:hover { background: #fae9bd; transform: translateY(-2px); }

.lp-hero { position: relative; overflow: hidden; background: linear-gradient(#16332a 0%, #2c614f 46%, #8db088 100%); color: #fff; text-align: center; }
.lp-beams { position: absolute; left: 50%; top: 62%; width: 2600px; height: 2600px; margin: -1300px 0 0 -1300px; background: repeating-conic-gradient(rgba(255,240,196,0.15) 0deg 5deg, rgba(255,240,196,0) 10deg 18deg, rgba(255,240,196,0.15) 22.5deg); -webkit-mask-image: radial-gradient(circle, #000 0%, transparent 66%); mask-image: radial-gradient(circle, #000 0%, transparent 66%); pointer-events: none; animation: lp-turn 140s linear infinite; }
.lp-nav { position: relative; z-index: 2; display: flex; align-items: center; gap: 28px; padding-top: 16px; }
.lp-nav nav { display: none; }
.lp-nav a { font-size: 16px; font-weight: 500; text-decoration: none; }
.lp-nav a:hover { text-decoration: underline; text-underline-offset: 5px; }
.lp-brand { display: flex; align-items: center; gap: 11px; margin-right: auto; text-align: left; line-height: 1.2; }
.lp-logo { display: grid; place-items: center; flex: none; width: 46px; height: 46px; border-radius: 50%; overflow: hidden; background: #efe7d3; }
.lp-logo img { width: 72%; height: 72%; object-fit: contain; }
.lp-name { display: block; font: 800 19px/1.2 "Red Hat Display", system-ui, sans-serif; letter-spacing: -0.02em; white-space: nowrap; }
.lp-by { display: block; margin-top: 2px; font-size: 10px; font-weight: 600; letter-spacing: 0.24em; }
.lp .lp-login { flex: none; height: 44px; padding: 0 20px; border: 1.5px solid rgba(255,255,255,0.7); border-radius: 22px; font-size: 16px; font-weight: 600; }
.lp-hero-text { position: relative; z-index: 2; padding-top: 36px; }
.lp h1 { max-width: 15ch; margin: 0 auto; font-size: clamp(43px, 6.6vw, 88px); line-height: 0.99; }
.lp-hero-text p { max-width: 560px; margin: 18px auto 26px; font-size: clamp(17px, 1.6vw, 21px); text-wrap: balance; }
.lp-scene { position: relative; z-index: 1; width: 100%; height: clamp(400px, 51.3vw, 820px); margin-top: 6px; }
.lp-scene-in { position: relative; width: 100%; height: 100%; }
.lp-scene svg { overflow: visible; }
.lp .lp-hero { background: #022426; }
.lp .lp-beams { display: none; }
.lp .lp-scene { height: auto; margin-top: 0; }
.lp-photo { display: block; width: 100%; height: 100%; object-fit: cover; }
.lp-mini-top .lp-photo { margin-left: 32%; width: 68%; background-position: 50% 20%; object-position: 50% 20%; }
.lp-mini-tall .lp-photo { background-position: 50% 18%; object-position: 50% 18%; }
.lp-pio .lp-photo { background-position: 50% 20%; object-position: 50% 20%; }
.lp .lp-shepherd { height: clamp(340px, 33.34vw, 900px); }
.lp-shepherd .lp-photo { width: 100%; height: 100%; background-position: 50% 0; object-fit: cover; object-position: 50% 0; -webkit-mask-image: linear-gradient(transparent, #000 22%); mask-image: linear-gradient(transparent, #000 22%); }
.lp-scene > img { display: block; width: 100%; height: auto; -webkit-mask-image: linear-gradient(transparent, #000 32%); mask-image: linear-gradient(transparent, #000 32%); }

.lp-feel { padding-top: 40px; padding-bottom: 72px; text-align: center; }
.lp-faces { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px 6px; margin-top: 28px; }
.lp .lp-pick { display: flex; flex-direction: column; align-items: center; gap: 10px; font-size: 16px; font-weight: 600; line-height: 1.25; white-space: nowrap; }
.lp-face { width: min(88%, 132px); aspect-ratio: 1; padding: 4px; border: 4px solid transparent; border-radius: 50%; transition: border-color 0.2s, transform 0.25s; }
.lp-face > span { position: relative; display: block; width: 100%; height: 100%; border-radius: 50%; overflow: hidden; box-shadow: 0 10px 22px rgba(27,53,44,0.2); }
.lp-pick:hover .lp-face { transform: translateY(-4px); }
.lp-pick-on .lp-face, .lp-pick-on:hover .lp-face { border-color: #dba531; transform: scale(1.07); }
.lp-pick-name { padding: 4px 12px; border-radius: 16px; }
.lp-pick-on .lp-pick-name { background: #1b352c; color: #fff; }
.lp-stage { position: relative; margin-top: 24px; border-radius: 34px; background: var(--bg); color: #fff; box-shadow: 0 28px 60px rgba(27,53,44,0.26); text-align: center; transition: background 0.4s; }
.lp-stage-in { position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: inherit; overflow: hidden; background: radial-gradient(circle at 50% 160px, var(--glow), var(--bg) 340px); }
.lp-stage .lp-beams { top: 160px; }
.lp-stage-art { position: absolute; top: 0; left: 50%; width: 340px; height: 357px; margin-left: -170px; -webkit-mask-image: radial-gradient(closest-side, #000 74%, transparent); mask-image: radial-gradient(closest-side, #000 74%, transparent); animation: lp-in 0.5s ease-out; }
.lp-stage-shade { position: absolute; top: 190px; right: 0; bottom: 0; left: 0; background: linear-gradient(transparent, var(--bg) 150px); }
.lp-stage-text { position: relative; padding: 306px 22px 32px; }
.lp-stage .lp-gold { white-space: nowrap; }
.lp-stage h3 { font-size: clamp(32px, 4.4vw, 58px); line-height: 1.04; }
.lp-stage p { max-width: 440px; margin: 12px auto 22px; font-size: clamp(17px, 1.6vw, 21px); text-wrap: pretty; }

.lp-how { position: relative; padding: 64px 0 40px; text-align: center; overflow: hidden; }
.lp-how .lp-wrap { position: relative; }
.lp-how h2 { color: #fff; }
.lp-sky { --swipe: 0; position: absolute; top: 0; right: 0; bottom: 168px; left: 0; overflow: hidden; }
.lp-sky > div { width: 300%; height: 100%; transform: translateX(calc(var(--swipe) * -66.667%)); }
.lp-sky svg { display: block; width: 100%; height: 100%; }
.lp-sunrays { transform-origin: 1150px 330px; animation: lp-turn 120s linear infinite; }
.lp-rain { animation: lp-rain 1.5s ease-in-out infinite alternate; }
.lp-screens { position: relative; display: flex; gap: 18px; margin: 8px -20px 0; padding: 24px 20px 44px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.lp-screens::-webkit-scrollbar { display: none; }
.lp-screen { flex: none; width: 292px; scroll-snap-align: center; }
.lp-phone { position: relative; width: 100%; max-width: 350px; height: 500px; margin: 0 auto; border: 8px solid #12251f; border-radius: 46px; overflow: hidden; background: #fbf7ec; box-shadow: 0 0 0 2px rgba(255,255,255,0.34), 0 30px 50px rgba(12,28,24,0.42); text-align: left; }
.lp-screen figcaption { max-width: 300px; margin: 24px auto 0; font: 800 22px/1.25 "Red Hat Display", system-ui, sans-serif; letter-spacing: -0.02em; color: #1b352c; text-wrap: balance; }
.lp-mini { position: relative; height: 100%; font-size: 14px; }
.lp-mini-pad { padding: 22px 16px; }
.lp-mini strong { display: block; font: 800 19px/1.2 "Red Hat Display", system-ui, sans-serif; letter-spacing: -0.02em; }
.lp-mini-one { display: flex; flex-direction: column; padding: 24px 12px 12px; }
.lp-mini-one > strong { padding: 0 6px; }
.lp-mini-faces { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, 1fr); grid-template-rows: repeat(3, minmax(0, 1fr)); gap: 9px; margin-top: 16px; }
.lp-mini-faces > span { position: relative; border-radius: 22px; overflow: hidden; }
.lp-mini-faces i { position: absolute; top: 0; right: 0; bottom: 0; left: 0; }
.lp-mini-faces em { position: absolute; right: 0; bottom: 0; left: 0; padding: 30px 12px 10px; font: 800 15px/1.1 "Red Hat Display", system-ui, sans-serif; letter-spacing: -0.01em; color: #fff; }
.lp-mini-faces .lp-mini-on { overflow: visible; box-shadow: 0 0 0 3px #fbf7ec, 0 0 0 7px #e8ae36; z-index: 1; }
.lp-mini-on i, .lp-mini-on em { border-radius: 22px; overflow: hidden; }
.lp-tap { position: absolute; top: 50%; left: 50%; width: 54px; height: 54px; margin: -27px 0 0 -27px; border-radius: 50%; background: rgba(255,246,214,0.5); box-shadow: 0 0 0 3px #fff6d6; opacity: 0; animation: lp-tap 5s ease-out infinite; pointer-events: none; }
.lp-mini-q .lp-tap { animation-delay: 1.6s; }
.lp-mini-top { position: relative; height: 176px; overflow: hidden; color: #fff; }
.lp-mini-top > span { position: absolute; top: 0; right: 0; bottom: 0; left: 0; }
.lp-mini-top b { position: absolute; bottom: 18px; left: 18px; width: 110px; font: 800 23px/1.08 "Red Hat Display", system-ui, sans-serif; letter-spacing: -0.02em; }
.lp-mini-art { position: absolute; top: 0; right: 0; bottom: 0; left: 0; }
.lp .lp-mini-q { margin-top: 10px; padding: 15px 16px; border-radius: 20px; background: #dbe9e4; font: 400 16px/1.4 Lora, serif; }
.lp .lp-mini-q-on { position: relative; padding-right: 52px; background: #1f5a47; color: #fff; }
.lp-mini-q-more { display: none; }
.lp-mini-q-on svg { position: absolute; top: 50%; right: 14px; width: 26px; height: 26px; margin-top: -13px; }
.lp-mini-dawn { background: #7a3f1c; color: #fff; }
.lp-mini-tall { bottom: auto; height: 226px; background: linear-gradient(#e79f3e, #f7cf74); }
.lp-mini-fade { position: absolute; top: 0; right: 0; left: 0; height: 227px; background: linear-gradient(rgba(122,63,28,0) 62%, #7a3f1c); }
.lp-mini-verse { position: relative; padding-top: 226px; padding-bottom: 0; }
.lp-mini-verse p { font: 400 17px/1.4 Lora, serif; }
.lp-mini-verse b { display: block; margin-top: 8px; font-weight: 600; color: #ffdc8c; }
.lp-mini-gold { position: absolute; right: 0; bottom: 0; left: 0; padding: 14px 18px 18px; border-radius: 22px 22px 0 0; background: #f0dca7; color: #3d2f0c; }
.lp .lp-mini-gold strong { font-size: 16px; }
.lp-mini-gold p { margin-top: 3px; font: 400 14px/1.4 Lora, serif; }

.lp-prayer { background: #17130f; color: #fff; }
.lp-prayer-in { display: grid; gap: 20px; padding-bottom: 76px; }
.lp-pio { position: relative; height: 400px; margin: 0 -20px; overflow: hidden; -webkit-mask-image: linear-gradient(#000 72%, transparent); mask-image: linear-gradient(#000 72%, transparent); }
.lp-prayer h2 { color: #f8f4e9; }
.lp-prayer p { max-width: 480px; margin-top: 16px; font-size: clamp(17px, 1.6vw, 20px); color: #e6dccb; }
.lp-requests { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin: 26px 0 30px; }
.lp .lp-request { display: flex; flex-direction: column; justify-content: space-between; min-height: 158px; padding: 18px 16px 14px; border-radius: 24px; text-align: left; transition: transform 0.15s; }
.lp .lp-request:hover { transform: translateY(-3px); }
.lp-request-text { font: 400 19px/1.3 Lora, serif; }
.lp-request-foot { display: flex; align-items: center; gap: 7px; font-size: 15px; font-weight: 600; }
.lp-flame { transform-origin: 12px 13px; animation: lp-flame 1.2s ease-in-out infinite; }

.lp-saints { overflow: hidden; padding: 84px 0 44px; background: radial-gradient(circle at 50% 60%, #2c614f 0%, #142a22 72%); color: #fff; text-align: center; }
.lp-saints h2 { color: #fff; }
.lp-saints .lp-sub { margin-right: auto; margin-left: auto; color: #e0eadf; }
.lp-windows { display: flex; gap: 16px; margin-top: 0; padding: 48px 20px 48px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 20px; scrollbar-width: none; }
.lp-windows::-webkit-scrollbar { display: none; }
.lp .lp-windows button { display: flex; flex-direction: column; align-items: center; flex: none; width: 190px; scroll-snap-align: start; font-size: 16px; color: #e0eadf; }
.lp-window { position: relative; display: block; width: 100%; aspect-ratio: 3 / 4; border: 4px solid #d9a93a; border-radius: 50% 50% 14px 14px / 37.5% 37.5% 14px 14px; overflow: hidden; box-shadow: 0 0 44px rgba(251,220,148,0.26); transition: transform 0.2s, box-shadow 0.2s; }
.lp-windows button:hover .lp-window { transform: translateY(-6px); box-shadow: 0 0 64px rgba(251,220,148,0.5); }
.lp-windows strong { margin-top: 16px; font: 800 20px/1.25 "Red Hat Display", system-ui, sans-serif; letter-spacing: -0.02em; color: #fff; }

.lp-last { position: relative; overflow: hidden; padding: 84px 0 0; background: #efe7d3; text-align: center; }
.lp-last .lp-beams { top: 50%; background: repeating-conic-gradient(rgba(226,170,54,0.16) 0deg 5deg, rgba(226,170,54,0) 10deg 18deg, rgba(226,170,54,0.16) 22.5deg); }
.lp-last .lp-wrap { position: relative; }
.lp-last blockquote { max-width: 900px; margin: 0 auto 34px; font: 400 clamp(29px, 4.2vw, 52px)/1.26 Lora, serif; color: #1b352c; text-wrap: balance; }
.lp-last cite { display: block; margin-top: 18px; font: 600 17px "Red Hat Text", system-ui, sans-serif; color: #745812; }
.lp-shepherd { position: relative; height: clamp(360px, 36vw, 900px); margin: 20px 0 -1px; }
.lp .lp-last .lp-gold { background: #1b352c; color: #fff; }
.lp .lp-last .lp-gold:hover { background: #2c614f; }

.lp-foot { padding: 28px 0 32px; background: #142a22; color: #fff; }
.lp-foot .lp-wrap { display: flex; flex-wrap: wrap; align-items: center; gap: 20px 28px; }
.lp-links { display: flex; flex-wrap: wrap; gap: 4px 24px; font-size: 16px; }
.lp-links a { padding: 8px 0; text-decoration: none; }
.lp-links a:hover { text-decoration: underline; text-underline-offset: 5px; }

@media (min-width: 700px) {
  .lp-faces { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
  .lp .lp-pick { font-size: 17px; }
  .lp-stage { --h: clamp(400px, min(53vh, 50vw), 580px); display: flex; align-items: center; height: var(--h); margin-top: 32px; border-radius: 44px; text-align: left; }
  .lp-stage::before { content: ""; position: absolute; top: -13px; left: calc((var(--spot) + 0.5) * 100% / 6 - 17px); width: 34px; height: 34px; border-radius: 8px; background: var(--bg); transform: rotate(45deg); transition: left 0.4s cubic-bezier(0.3, 0.8, 0.3, 1), background 0.4s; }
  .lp-stage-in { background: linear-gradient(var(--bg), transparent 26%), radial-gradient(circle at 73% 46%, var(--glow), var(--bg) 62%); }
  .lp-stage .lp-beams { top: 42%; left: 73%; }
  .lp-stage-art { left: 73%; width: calc(var(--h) * 1.02); height: calc(var(--h) * 1.07); margin-left: calc(var(--h) * -0.51); -webkit-mask-image: radial-gradient(closest-side, #000 80%, transparent); mask-image: radial-gradient(closest-side, #000 80%, transparent); }
  .lp-stage-shade { display: none; }
  .lp-stage-text { width: 50%; padding: 0 0 0 clamp(32px, 5.4vw, 76px); }
  .lp-stage p { margin: 16px 0 28px; }
  .lp-pio { width: 100%; max-width: 480px; height: 480px; margin: 0 auto; -webkit-mask-image: radial-gradient(farthest-side, #000 66%, transparent); mask-image: radial-gradient(farthest-side, #000 66%, transparent); }
}
@media (min-width: 900px) {
  .lp-nav { padding-top: 22px; }
  .lp-nav nav { display: flex; gap: 30px; }
  .lp-hero { display: flex; flex-direction: column; height: 100vh; height: 100svh; min-height: 560px; }
  .lp-nav, .lp-hero-text { flex: none; }
  .lp-hero-text { max-width: none; padding-top: clamp(14px, 3.4vh, 44px); }
  .lp h1 { max-width: none; font-size: min(5.2vw, 10vh, 92px); white-space: nowrap; }
  .lp-hero-text p { max-width: 700px; margin: clamp(10px, 1.8vh, 20px) auto clamp(14px, 2.4vh, 26px); font-size: clamp(16px, 2.2vh, 21px); }
  .lp .lp-hero-text .lp-gold { min-height: clamp(50px, 6.6vh, 60px); }
  .lp-scene { flex: 1; height: auto; min-height: 0; margin-top: -26px; }
  .lp-scene-in { position: absolute; bottom: 0; left: 50%; width: auto; height: 100%; aspect-ratio: 1440 / 740; transform: translateX(-50%); }
  .lp-hero .lp-beams { top: 58%; }
  .lp-feel { padding-top: 56px; }
  .lp-how { padding: 88px 0 112px; }
  .lp-sky { bottom: 236px; }
  .lp-sky > div { width: 100%; transform: none; }
  .lp-screens { gap: 40px; margin: 52px 0 0; padding: 0; overflow: visible; }
  .lp-screen { flex: 1 1 0; width: auto; min-width: 0; }
  .lp-phone { height: 580px; }
  .lp-screen figcaption { max-width: 350px; font-size: 23px; margin-top: 30px; }
  .lp .lp-mini-q-more { display: block; }
  .lp-mini-top { height: 214px; }
  .lp-mini-tall { height: 270px; }
  .lp-mini-fade { height: 271px; }
  .lp-mini-verse { padding-top: 268px; }
  .lp-mini-verse p { font-size: clamp(17px, 1.5vw, 20px); }
  .lp-prayer-in { grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); align-items: center; gap: 56px; padding-top: 40px; padding-bottom: 40px; }
  .lp-pio { max-width: none; height: 680px; margin: 0; -webkit-mask-image: radial-gradient(farthest-side, #000 68%, transparent); mask-image: radial-gradient(farthest-side, #000 68%, transparent); }
  .lp-saints { padding: 124px 0 80px; }
  .lp-windows { max-width: 1280px; margin: 12px auto 0; justify-content: center; gap: 22px; padding: 56px 40px 48px; }
  .lp .lp-windows button { flex: 1 1 0; width: auto; min-width: 0; }
  .lp-last { padding: 112px 0 0; }
}

@keyframes lp-turn { to { transform: rotate(360deg); } }
@keyframes lp-rain { from { transform: translate(3px, -12px); } to { transform: translate(-3px, 14px); } }
@keyframes lp-tap { 0% { opacity: 0; transform: scale(1.5); } 8% { opacity: 1; transform: scale(0.85); } 14% { opacity: 1; transform: scale(1); } 30%, 100% { opacity: 0; transform: scale(1.9); } }
@keyframes lp-in { from { opacity: 0; transform: translateX(18px); } }
@keyframes lp-flame { 0%, 100% { transform: scale(1) rotate(-3deg); } 50% { transform: scale(0.94, 1.1) rotate(3deg); } }
.lp .lp-scene::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: clamp(22px, 3.4vw, 52px); background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 60' preserveAspectRatio='none'%3E%3Cpath fill='%23efe7d3' d='M0 38Q200 8 480 30T960 30T1440 22V60H0Z'/%3E%3C/svg%3E") center/100% 100%; }
/* Phones and tablets: a little bigger; only the empty sides are trimmed. */
@media (max-width: 899px) {
  .lp .lp-scene > img { width: 155%; max-width: none; margin-left: -27.5%; }
}
@media (min-width: 900px) {
  .lp .lp-hero { height: auto; min-height: 0; }
  .lp .lp-scene { flex: none; height: auto; margin-top: -3vw; pointer-events: none; }
}
/* Closing verse and button sit in the sky of the picture. */
.lp .lp-last { background: linear-gradient(#162a22 0, #01303c 130px); padding-top: clamp(64px, 7vw, 104px); }
.lp .lp-last .lp-beams, .lp .lp-stage .lp-beams { display: none; }
.lp .lp-last .lp-wrap { position: relative; z-index: 1; }
.lp .lp-last blockquote { margin-bottom: 26px; color: #fff; text-shadow: 0 2px 18px rgba(0,0,0,0.35); }
.lp .lp-last cite { color: #f0dca7; }
.lp section.lp-last .lp-gold { background: #1b352c; color: #fff; border: 1px solid rgba(255, 255, 255, 0.35); }
.lp section.lp-last .lp-gold:hover { background: #f6e8be; }
.lp .lp-last .lp-shepherd { margin-top: 0; }
.lp .lp-shepherd .lp-photo { -webkit-mask-image: linear-gradient(transparent, #000 34%); mask-image: linear-gradient(transparent, #000 34%); }
@media (max-width: 700px) { .lp .lp-foot .lp-wrap { flex-direction: column; justify-content: center; } .lp .lp-foot .lp-brand { margin-right: 0; } .lp .lp-foot .lp-links { justify-content: center; } }
@media (prefers-reduced-motion: reduce) { .lp * { animation: none !important; transition: none !important; } }
`;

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

// Jesus with St. Maximilian, St. Francis, St. Dymphna, Padre Pio, Mother Teresa and St. Joan
function HeroArt({ viewBox = "0 0 1440 740" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <radialGradient id="heroArt-g">
          <stop offset="0" stopColor="#fff0b4" stopOpacity="0.9" />
          <stop offset=".35" stopColor="#fff0b4" stopOpacity="0.36" />
          <stop offset="1" stopColor="#fff0b4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="720" cy="215" r="214" fill="url(#heroArt-g)" />
      <path d="M-1700 484C-1100 436 -500 490 2 470V780H-1700ZM1438 430C1940 448 2540 396 3140 444V780H1438Z" fill="#6f9f7e" />
      <path d="M-1700 554C-1100 506 -500 560 2 540V780H-1700ZM1438 508C1940 526 2540 474 3140 522V780H1438Z" fill="#4a8767" />
      <path d="M0 470C160 400 330 450 520 420S900 400 1060 424S1320 392 1440 430V760H0Z" fill="#6f9f7e" />
      <path d="M0 540C200 480 420 520 640 500S1100 500 1240 514S1390 496 1440 508V760H0Z" fill="#4a8767" />
      <path d="M536 405.8C546.5 432.4 544.4 450 536 452C527.6 450 525.5 432.4 536 405.8Z" fill="#2a644c" />
      <path d="M514 419C521.5 438 520 450 514 452C508 450 506.5 438 514 419Z" fill="#2a644c" />
      <path d="M890 399.8C900.5 426.4 898.4 444 890 446C881.6 444 879.5 426.4 890 399.8Z" fill="#2a644c" />
      <path d="M914 415C921.5 434 920 446 914 448C908 446 906.5 434 914 415Z" fill="#2a644c" />
      <path d="M28 397.4C44.5 439.2 41.2 468 28 470C14.799999999999999 468 11.5 439.2 28 397.4Z" fill="#2a644c" />
      <path d="M1412 389.4C1428.5 431.2 1425.2 460 1412 462C1398.8 460 1395.5 431.2 1412 389.4Z" fill="#2a644c" />
      <g transform="translate(66 430) scale(0.62 0.62)">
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
      <g transform="translate(1374 430) scale(-0.62 0.62)">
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
      <path d="M-1700 610C-1100 562 -500 616 2 596V780H-1700ZM1438 590C1940 608 2540 556 3140 604V780H1438Z" fill="#3f7a5c" />
      <path d="M0 596C120 566 230 590 330 588V760H0ZM1440 590C1330 566 1210 590 1110 588V760H1440Z" fill="#3f7a5c" />
      <g transform="translate(720 212) scale(1)">
        <path d="M125 0L132 0M123 24L139 28M115 48L122 51M104 69L118 79M88 88L93 93M69 104L79 118M48 115L51 122M24 123L28 139M0 125L0 132M-24 123L-28 139M-48 115L-51 122M-69 104L-79 118M-88 88L-93 93M-104 69L-118 79M-115 48L-122 51M-123 24L-139 28M-125 0L-132 0M-123 -24L-139 -28M-115 -48L-122 -51M-104 -69L-118 -79M-88 -88L-93 -93M-69 -104L-79 -118M-48 -115L-51 -122M-24 -123L-28 -139M-0 -125L-0 -132M24 -123L28 -139M48 -115L51 -122M69 -104L79 -118M88 -88L93 -93M104 -69L118 -79M115 -48L122 -51M123 -24L139 -28" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="118" fill="#e2aa36" />
        <circle r="110" fill="#fbe7a8" />
        <circle r="98" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-9 -110H9V-40H-9ZM-110 -9H-40V9H-110ZM40 -9H110V9H40Z" fill="#e2aa36" opacity=".75" />
        <g transform="scale(-1 1)">
          <path d="M206 196C216 188 232 190 240 198L262 206C268 209 266 216 260 215L246 213 270 224C276 228 272 235 266 232L246 224 264 240C268 245 262 250 257 246L238 232 248 248C250 254 243 257 239 252L224 236C212 232 202 222 200 212Z" fill="#d9a27c" />
          <ellipse cx="229" cy="212" rx="4" ry="3.2" fill="#8f3b2a" />
          <path d="M44 92C104 98 158 140 212 186L196 262C176 268 150 262 128 246L92 380H20Z" fill="#fffaf0" />
          <path d="M212 186L196 262C186 265 174 265 164 262C176 238 186 212 190 168Z" fill="#e4ddcb" />
          <path d="M100 150C126 170 140 200 134 240M76 176C92 206 96 240 88 290" fill="none" stroke="#e4ddcb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="scale(1 1)">
          <path d="M206 196C216 188 232 190 240 198L262 206C268 209 266 216 260 215L246 213 270 224C276 228 272 235 266 232L246 224 264 240C268 245 262 250 257 246L238 232 248 248C250 254 243 257 239 252L224 236C212 232 202 222 200 212Z" fill="#b57b57" />
          <ellipse cx="229" cy="212" rx="4" ry="3.2" fill="#8f3b2a" />
          <path d="M44 92C104 98 158 140 212 186L196 262C176 268 150 262 128 246L92 380H20Z" fill="#f3ecdc" />
          <path d="M212 186L196 262C186 265 174 265 164 262C176 238 186 212 190 168Z" fill="#cfc7b3" />
          <path d="M100 150C126 170 140 200 134 240M76 176C92 206 96 240 88 290" fill="none" stroke="#cfc7b3" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <path d="M-120 560C-116 380 -108 160 -34 78H34C108 160 116 380 120 560Z" fill="#fffaf0" />
        <path d="M34 78C108 160 116 380 120 560H52C62 360 58 180 14 94Z" fill="#e8e1cf" />
        <path d="M-56 560C-60 420 -58 300 -40 210M-10 560V320M24 560C28 460 26 380 18 300" fill="none" stroke="#ddd5c0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 78C-96 120 -118 190 -122 300C-60 330 40 420 84 560H-124C-126 440 -128 380 -122 300C-118 190 -96 120 -34 78Z" fill="#b5342a" />
        <path d="M-34 78C-70 130 -62 200 -20 270C40 350 96 440 116 560H84C40 420 -60 330 -122 300C-118 190 -96 120 -34 78Z" fill="#cf4a3a" />
        <path d="M-86 180C-84 240 -40 310 10 380M-104 330C-60 380 -20 460 -8 560M-60 150C-58 210 -20 270 26 330" fill="none" stroke="#9c2a21" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 -80C-60 -80 -70 -32 -66 16C-64 60 -80 94 -70 128C-52 146 -34 132 -28 108H28C34 132 52 146 70 128C80 94 64 60 66 16C70 -32 60 -80 0 -80Z" fill="#5a3420" />
        <path d="M28 108C34 132 52 146 70 128C80 94 64 60 66 16C70 -32 60 -80 20 -79C54 -60 56 -10 50 30C46 62 40 88 28 108Z" fill="#432414" />
        <path d="M-32 84Q0 122 32 84L26 74H-26Z" fill="#d9a27c" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#b57b57" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#d9a27c" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#b57b57" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#d9a27c" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#b57b57" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#4a2917" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#b57b57" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 50.7 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-46 8C-45 46 -30 82 -8 90L0 84 8 90C30 82 45 46 46 8C41 27 32 34 20 34Q0 28 -20 34C-32 34 -41 27 -46 8Z" fill="#5a3420" />
        <path d="M12 32Q17 32 20 34C32 34 41 27 46 8C45 46 30 82 8 90L0 84C20 72 24 52 12 32Z" fill="#432414" />
        <path d="M-11 47Q0 54 11 47" fill="none" stroke="#b5604a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-50 34C-60 -40 -36 -74 0 -74S60 -40 50 34C46 6 42 -18 4 -56C-34 -26 -46 4 -50 34Z" fill="#6b3f27" />
        <path d="M4 -56C42 -18 46 6 50 34C60 -40 36 -74 0 -74Z" fill="#54301c" />
      </g>
      <g transform="translate(206 470) scale(0.76 0.76)">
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
      <g transform="translate(1234 466) scale(0.76 0.76)">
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
      <g transform="translate(376 470) scale(0.86 0.86)">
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
      <g transform="translate(1064 470) scale(0.86 0.86)">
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
      <g transform="translate(486 120) scale(1.2)">
        <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
        <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#dfe5dc" />
      </g>
      <g transform="translate(960 150) scale(-1.05 1.05)">
        <g transform="translate(0 0) scale(1)">
          <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
          <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#dfe5dc" />
        </g>
      </g>
      <g transform="translate(230 196) scale(0.8)">
        <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
        <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#dfe5dc" />
      </g>
      <g transform="translate(1250 180) scale(-.75 .75)">
        <g transform="translate(0 0) scale(1)">
          <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
          <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#dfe5dc" />
        </g>
      </g>
      <path d="M-1700 690C-1100 642 -500 696 2 676V780H-1700ZM1438 672C1940 690 2540 638 3140 686V780H1438Z" fill="#efe7d3" />
      <path d="M0 676C240 640 480 690 720 672S1200 640 1440 672V760H0Z" fill="#efe7d3" />
    </Art>
  );
}

// Jesus the Good Shepherd with his sheep
function ShepherdArt({ viewBox = "0 0 1440 520" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <radialGradient id="shepherdArt-g">
          <stop offset="0" stopColor="#ffe08a" stopOpacity="0.95" />
          <stop offset=".35" stopColor="#ffe08a" stopOpacity="0.38" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="720" cy="150" r="250" fill="url(#shepherdArt-g)" />
      <path d="M-1700 286H2V620H-1700ZM1438 270H3140V620H1438Z" fill="#b9cfa4" />
      <path d="M0 286C150 220 300 262 470 250S760 214 960 244S1290 212 1440 270V620H0Z" fill="#b9cfa4" />
      <g transform="translate(1130 244)">
        <path d="M-46 0V-46L-14 -66 18 -46V0Z" fill="#fffaf0" />
        <path d="M-54 -42L-14 -72 26 -42Z" fill="#b5432f" />
        <path d="M14 0V-84H48V0Z" fill="#dccba6" />
        <path d="M8 -82L31 -122 54 -82Z" fill="#9c3a28" />
        <path d="M31 -122V-146M22 -137H40" fill="none" stroke="#e2aa36" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 0V-24a7 7 0 0 1 14 0V0Z" fill="#7a4c22" />
        <path d="M-28 -14V-28a6 6 0 0 1 12 0V-14ZM-6 -14V-28a6 6 0 0 1 12 0V-14Z" fill="#e2aa36" />
      </g>
      <path d="M-1700 344H2V620H-1700ZM1438 326H3140V620H1438Z" fill="#7fae86" />
      <path d="M0 344C190 290 360 330 560 312S900 296 1080 318S1330 280 1440 326V620H0Z" fill="#7fae86" />
      <path d="M70 204.60000000000002C98.5 276.8 92.8 328 70 330C47.2 328 41.5 276.8 70 204.60000000000002Z" fill="#3f7a5c" />
      <path d="M196 232.2C215.5 281.6 211.6 316 196 318C180.4 316 176.5 281.6 196 232.2Z" fill="#3f7a5c" />
      <path d="M300 262.6C313.5 296.8 310.8 320 300 322C289.2 320 286.5 296.8 300 262.6Z" fill="#3f7a5c" />
      <path d="M1386 184C1416 260 1410 314 1386 316C1362 314 1356 260 1386 184Z" fill="#3f7a5c" />
      <path d="M1262 218.89999999999998C1282.25 270.2 1278.2 306 1262 308C1245.8 306 1241.75 270.2 1262 218.89999999999998Z" fill="#3f7a5c" />
      <path d="M1010 259.2C1022 289.6 1019.6 310 1010 312C1000.4 310 998 289.6 1010 259.2Z" fill="#3f7a5c" />
      <path d="M-1700 408H2V620H-1700ZM1438 404H3140V620H1438Z" fill="#4a8767" />
      <path d="M0 408C200 372 420 392 640 384S1080 366 1440 404V620H0Z" fill="#4a8767" />
      <g transform="translate(424 392) scale(-0.8 0.8)">
        <ellipse cx="0" cy="34" rx="74" ry="10" fill="#1b4a3a" opacity=".35" />
        <circle cx="-30" cy="10" r="24" fill="#e3dac5" />
        <circle cx="-8" cy="16" r="26" fill="#e3dac5" />
        <circle cx="18" cy="16" r="26" fill="#e3dac5" />
        <circle cx="42" cy="8" r="24" fill="#e3dac5" />
        <circle cx="52" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="34" cy="-24" r="24" fill="#e3dac5" />
        <circle cx="8" cy="-30" r="26" fill="#e3dac5" />
        <circle cx="-18" cy="-22" r="24" fill="#e3dac5" />
        <circle cx="-36" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="6" cy="-4" r="34" fill="#e3dac5" />
        <circle cx="-32" cy="2" r="21" fill="#fffaf0" />
        <circle cx="-10" cy="6" r="24" fill="#fffaf0" />
        <circle cx="16" cy="6" r="24" fill="#fffaf0" />
        <circle cx="38" cy="-2" r="22" fill="#fffaf0" />
        <circle cx="30" cy="-26" r="21" fill="#fffaf0" />
        <circle cx="6" cy="-32" r="23" fill="#fffaf0" />
        <circle cx="-18" cy="-24" r="21" fill="#fffaf0" />
        <circle cx="2" cy="-8" r="32" fill="#fffaf0" />
        <path d="M-14 -18q8 8 16 0M12 -6q8 8 16 0M-6 8q7 7 14 0" fill="none" stroke="#e3dac5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 30q16-12 34 0q-16 10-34 0ZM16 32q14-10 30 0q-14 8-30 0Z" fill="#d3b295" />
        <g transform="translate(-50 -14) scale(1.05 1.05)">
          <path d="M16 -14C32 -18 42 -8 40 2C30 6 20 2 14 -4Z" fill="#c9a58a" />
          <path d="M-20 4C-24 -14 -8 -26 6 -24C20 -22 24 -6 18 8C12 22 -4 28 -14 22C-22 18 -22 12 -20 4Z" fill="#e6cbb0" />
          <path d="M6 -24C20 -22 24 -6 18 8C12 22 2 27 -6 25C10 14 14 -4 6 -24Z" fill="#d3b295" />
          <path d="M-9 -2q5 5 10 0" fill="none" stroke="#3b2a20" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-18 12q4 4 8 2" fill="none" stroke="#a4745c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-4" cy="-24" r="9" fill="#fffaf0" />
          <circle cx="8" cy="-26" r="11" fill="#fffaf0" />
          <circle cx="18" cy="-18" r="9" fill="#fffaf0" />
        </g>
      </g>
      <g transform="translate(1040 386) scale(0.84 0.84)">
        <ellipse cx="0" cy="34" rx="74" ry="10" fill="#1b4a3a" opacity=".35" />
        <circle cx="-30" cy="10" r="24" fill="#e3dac5" />
        <circle cx="-8" cy="16" r="26" fill="#e3dac5" />
        <circle cx="18" cy="16" r="26" fill="#e3dac5" />
        <circle cx="42" cy="8" r="24" fill="#e3dac5" />
        <circle cx="52" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="34" cy="-24" r="24" fill="#e3dac5" />
        <circle cx="8" cy="-30" r="26" fill="#e3dac5" />
        <circle cx="-18" cy="-22" r="24" fill="#e3dac5" />
        <circle cx="-36" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="6" cy="-4" r="34" fill="#e3dac5" />
        <circle cx="-32" cy="2" r="21" fill="#fffaf0" />
        <circle cx="-10" cy="6" r="24" fill="#fffaf0" />
        <circle cx="16" cy="6" r="24" fill="#fffaf0" />
        <circle cx="38" cy="-2" r="22" fill="#fffaf0" />
        <circle cx="30" cy="-26" r="21" fill="#fffaf0" />
        <circle cx="6" cy="-32" r="23" fill="#fffaf0" />
        <circle cx="-18" cy="-24" r="21" fill="#fffaf0" />
        <circle cx="2" cy="-8" r="32" fill="#fffaf0" />
        <path d="M-14 -18q8 8 16 0M12 -6q8 8 16 0M-6 8q7 7 14 0" fill="none" stroke="#e3dac5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 30q16-12 34 0q-16 10-34 0ZM16 32q14-10 30 0q-14 8-30 0Z" fill="#d3b295" />
        <g transform="translate(-50 -14) scale(1.05 1.05)">
          <path d="M16 -14C32 -18 42 -8 40 2C30 6 20 2 14 -4Z" fill="#c9a58a" />
          <path d="M-20 4C-24 -14 -8 -26 6 -24C20 -22 24 -6 18 8C12 22 -4 28 -14 22C-22 18 -22 12 -20 4Z" fill="#e6cbb0" />
          <path d="M6 -24C20 -22 24 -6 18 8C12 22 2 27 -6 25C10 14 14 -4 6 -24Z" fill="#d3b295" />
          <path d="M-9 -2q5 5 10 0" fill="none" stroke="#3b2a20" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-18 12q4 4 8 2" fill="none" stroke="#a4745c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-4" cy="-24" r="9" fill="#fffaf0" />
          <circle cx="8" cy="-26" r="11" fill="#fffaf0" />
          <circle cx="18" cy="-18" r="9" fill="#fffaf0" />
        </g>
      </g>
      <g transform="translate(238 402) scale(0.62 0.62)">
        <ellipse cx="0" cy="34" rx="74" ry="10" fill="#1b4a3a" opacity=".35" />
        <circle cx="-30" cy="10" r="24" fill="#e3dac5" />
        <circle cx="-8" cy="16" r="26" fill="#e3dac5" />
        <circle cx="18" cy="16" r="26" fill="#e3dac5" />
        <circle cx="42" cy="8" r="24" fill="#e3dac5" />
        <circle cx="52" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="34" cy="-24" r="24" fill="#e3dac5" />
        <circle cx="8" cy="-30" r="26" fill="#e3dac5" />
        <circle cx="-18" cy="-22" r="24" fill="#e3dac5" />
        <circle cx="-36" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="6" cy="-4" r="34" fill="#e3dac5" />
        <circle cx="-32" cy="2" r="21" fill="#fffaf0" />
        <circle cx="-10" cy="6" r="24" fill="#fffaf0" />
        <circle cx="16" cy="6" r="24" fill="#fffaf0" />
        <circle cx="38" cy="-2" r="22" fill="#fffaf0" />
        <circle cx="30" cy="-26" r="21" fill="#fffaf0" />
        <circle cx="6" cy="-32" r="23" fill="#fffaf0" />
        <circle cx="-18" cy="-24" r="21" fill="#fffaf0" />
        <circle cx="2" cy="-8" r="32" fill="#fffaf0" />
        <path d="M-14 -18q8 8 16 0M12 -6q8 8 16 0M-6 8q7 7 14 0" fill="none" stroke="#e3dac5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 30q16-12 34 0q-16 10-34 0ZM16 32q14-10 30 0q-14 8-30 0Z" fill="#d3b295" />
        <g transform="translate(-50 -14) scale(1.05 1.05)">
          <path d="M16 -14C32 -18 42 -8 40 2C30 6 20 2 14 -4Z" fill="#c9a58a" />
          <path d="M-20 4C-24 -14 -8 -26 6 -24C20 -22 24 -6 18 8C12 22 -4 28 -14 22C-22 18 -22 12 -20 4Z" fill="#e6cbb0" />
          <path d="M6 -24C20 -22 24 -6 18 8C12 22 2 27 -6 25C10 14 14 -4 6 -24Z" fill="#d3b295" />
          <path d="M-9 -2q5 5 10 0" fill="none" stroke="#3b2a20" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-18 12q4 4 8 2" fill="none" stroke="#a4745c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-4" cy="-24" r="9" fill="#fffaf0" />
          <circle cx="8" cy="-26" r="11" fill="#fffaf0" />
          <circle cx="18" cy="-18" r="9" fill="#fffaf0" />
        </g>
      </g>
      <g transform="translate(1236 398) scale(-0.62 0.62)">
        <ellipse cx="0" cy="34" rx="74" ry="10" fill="#1b4a3a" opacity=".35" />
        <circle cx="-30" cy="10" r="24" fill="#e3dac5" />
        <circle cx="-8" cy="16" r="26" fill="#e3dac5" />
        <circle cx="18" cy="16" r="26" fill="#e3dac5" />
        <circle cx="42" cy="8" r="24" fill="#e3dac5" />
        <circle cx="52" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="34" cy="-24" r="24" fill="#e3dac5" />
        <circle cx="8" cy="-30" r="26" fill="#e3dac5" />
        <circle cx="-18" cy="-22" r="24" fill="#e3dac5" />
        <circle cx="-36" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="6" cy="-4" r="34" fill="#e3dac5" />
        <circle cx="-32" cy="2" r="21" fill="#fffaf0" />
        <circle cx="-10" cy="6" r="24" fill="#fffaf0" />
        <circle cx="16" cy="6" r="24" fill="#fffaf0" />
        <circle cx="38" cy="-2" r="22" fill="#fffaf0" />
        <circle cx="30" cy="-26" r="21" fill="#fffaf0" />
        <circle cx="6" cy="-32" r="23" fill="#fffaf0" />
        <circle cx="-18" cy="-24" r="21" fill="#fffaf0" />
        <circle cx="2" cy="-8" r="32" fill="#fffaf0" />
        <path d="M-14 -18q8 8 16 0M12 -6q8 8 16 0M-6 8q7 7 14 0" fill="none" stroke="#e3dac5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 30q16-12 34 0q-16 10-34 0ZM16 32q14-10 30 0q-14 8-30 0Z" fill="#d3b295" />
        <g transform="translate(-50 -14) scale(1.05 1.05)">
          <path d="M16 -14C32 -18 42 -8 40 2C30 6 20 2 14 -4Z" fill="#c9a58a" />
          <path d="M-20 4C-24 -14 -8 -26 6 -24C20 -22 24 -6 18 8C12 22 -4 28 -14 22C-22 18 -22 12 -20 4Z" fill="#e6cbb0" />
          <path d="M6 -24C20 -22 24 -6 18 8C12 22 2 27 -6 25C10 14 14 -4 6 -24Z" fill="#d3b295" />
          <path d="M-9 -2q5 5 10 0" fill="none" stroke="#3b2a20" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-18 12q4 4 8 2" fill="none" stroke="#a4745c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-4" cy="-24" r="9" fill="#fffaf0" />
          <circle cx="8" cy="-26" r="11" fill="#fffaf0" />
          <circle cx="18" cy="-18" r="9" fill="#fffaf0" />
        </g>
      </g>
      <ellipse cx="720" cy="418" rx="96" ry="12" fill="#1b4a3a" opacity=".35" />
      <g transform="translate(720 108) scale(.475)">
        <path d="M125 0L132 0M123 24L139 28M115 48L122 51M104 69L118 79M88 88L93 93M69 104L79 118M48 115L51 122M24 123L28 139M0 125L0 132M-24 123L-28 139M-48 115L-51 122M-69 104L-79 118M-88 88L-93 93M-104 69L-118 79M-115 48L-122 51M-123 24L-139 28M-125 0L-132 0M-123 -24L-139 -28M-115 -48L-122 -51M-104 -69L-118 -79M-88 -88L-93 -93M-69 -104L-79 -118M-48 -115L-51 -122M-24 -123L-28 -139M-0 -125L-0 -132M24 -123L28 -139M48 -115L51 -122M69 -104L79 -118M88 -88L93 -93M104 -69L118 -79M115 -48L122 -51M123 -24L139 -28" fill="none" stroke="#f3c64f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="118" fill="#e2aa36" />
        <circle r="110" fill="#fbe7a8" />
        <circle r="98" fill="none" stroke="#efcf78" strokeWidth="3" />
        <path d="M-9 -110H9V-40H-9ZM-110 -9H-40V9H-110ZM40 -9H110V9H40Z" fill="#e2aa36" opacity=".75" />
        <path d="M156 650V30C156 -34 222 -40 224 8" fill="none" stroke="#7a4c22" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M152 650V34" fill="none" stroke="#a06a34" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-96 110C-118 260 -132 460 -140 640Q0 668 140 640C132 460 118 260 96 110Q0 60 -96 110Z" fill="#fffaf0" />
        <path d="M40 90C96 260 100 460 88 655L140 640C132 460 118 260 96 110Z" fill="#e4ddcb" />
        <path d="M-84 640C-84 520 -70 420 -50 330M-20 650V420M44 648C46 540 40 460 28 380" fill="none" stroke="#ddd5c0" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-96 110C-118 260 -132 460 -140 640Q-90 652 -44 655C-40 560 20 420 116 300L104 170C60 240 0 280 -60 250C-84 200 -88 150 -96 110Z" fill="#cf4a3a" />
        <path d="M-44 655C-40 560 20 420 116 300L118 340C60 430 12 560 8 657Q-20 657 -44 655Z" fill="#a8301f" />
        <path d="M-108 620C-100 500 -50 400 40 320M-104 420C-90 350 -50 310 0 292" fill="none" stroke="#9c2a21" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-118" cy="108" r="40" fill="#e3dac5" />
        <circle cx="-78" cy="92" r="44" fill="#e3dac5" />
        <circle cx="118" cy="108" r="42" fill="#e3dac5" />
        <circle cx="80" cy="92" r="44" fill="#e3dac5" />
        <circle cx="150" cy="122" r="30" fill="#e3dac5" />
        <circle cx="-112" cy="98" r="36" fill="#fffaf0" />
        <circle cx="-74" cy="84" r="40" fill="#fffaf0" />
        <circle cx="114" cy="98" r="38" fill="#fffaf0" />
        <circle cx="78" cy="84" r="40" fill="#fffaf0" />
        <circle cx="146" cy="112" r="26" fill="#fffaf0" />
        <circle cx="-40" cy="96" r="34" fill="#fffaf0" />
        <circle cx="0" cy="104" r="34" fill="#fffaf0" />
        <circle cx="40" cy="96" r="34" fill="#fffaf0" />
        <path d="M96 122q12 10 22 0M-92 116q10 9 20 0" fill="none" stroke="#e3dac5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <g transform="scale(-1 1)">
          <path d="M74 116L46 208M96 122L62 214" fill="none" stroke="#e6cbb0" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M46 200L45 212M62 206L61 218" fill="none" stroke="#5b4133" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M92 130C140 150 160 210 150 270C120 292 86 270 62 232L46 206C54 190 70 184 82 190L104 214Z" fill="#fffaf0" />
          <path d="M150 270C120 292 86 270 62 232L54 218C90 250 124 256 152 240Z" fill="#e4ddcb" />
          <path d="M40 176C52 164 74 168 80 182C84 198 74 212 60 212C44 210 34 192 40 176Z" fill="#d9a27c" />
          <path d="M46 184l20-6M46 194l22-6" fill="none" stroke="#b57b57" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="scale(1 1)">
          <path d="M74 116L46 208M96 122L62 214" fill="none" stroke="#e6cbb0" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M46 200L45 212M62 206L61 218" fill="none" stroke="#5b4133" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M92 130C140 150 160 210 150 270C120 292 86 270 62 232L46 206C54 190 70 184 82 190L104 214Z" fill="#f3ecdc" />
          <path d="M150 270C120 292 86 270 62 232L54 218C90 250 124 256 152 240Z" fill="#cfc7b3" />
          <path d="M40 176C52 164 74 168 80 182C84 198 74 212 60 212C44 210 34 192 40 176Z" fill="#b57b57" />
          <path d="M46 184l20-6M46 194l22-6" fill="none" stroke="#9c6645" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(-146 70) scale(1.7 1.7)">
          <path d="M16 -14C32 -18 42 -8 40 2C30 6 20 2 14 -4Z" fill="#c9a58a" />
          <path d="M-20 4C-24 -14 -8 -26 6 -24C20 -22 24 -6 18 8C12 22 -4 28 -14 22C-22 18 -22 12 -20 4Z" fill="#e6cbb0" />
          <path d="M6 -24C20 -22 24 -6 18 8C12 22 2 27 -6 25C10 14 14 -4 6 -24Z" fill="#d3b295" />
          <path d="M-9 -2q5 5 10 0" fill="none" stroke="#3b2a20" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-18 12q4 4 8 2" fill="none" stroke="#a4745c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-4" cy="-24" r="9" fill="#fffaf0" />
          <circle cx="8" cy="-26" r="11" fill="#fffaf0" />
          <circle cx="18" cy="-18" r="9" fill="#fffaf0" />
        </g>
        <path d="M0 -80C-60 -80 -70 -32 -66 16C-64 60 -80 94 -70 128C-52 146 -34 132 -28 108H28C34 132 52 146 70 128C80 94 64 60 66 16C70 -32 60 -80 0 -80Z" fill="#5a3420" />
        <path d="M28 108C34 132 52 146 70 128C80 94 64 60 66 16C70 -32 60 -80 20 -79C54 -60 56 -10 50 30C46 62 40 88 28 108Z" fill="#432414" />
        <path d="M-32 84Q0 122 32 84L26 74H-26Z" fill="#d9a27c" />
        <path d="M-17 44H17V92Q0 108 -17 92Z" fill="#b57b57" />
        <ellipse cx="-46" cy="6" rx="8" ry="12" fill="#d9a27c" />
        <ellipse cx="46" cy="6" rx="8" ry="12" fill="#b57b57" />
        <path d="M-46 -8C-46 -62 46 -62 46 -8C46 38 24 68 0 68S-46 38 -46 -8Z" fill="#d9a27c" />
        <path d="M14 -50C36 -44 46 -28 46 -8C46 38 24 68 0 68C22 50 32 28 30 -2C30 -22 24 -38 14 -50Z" fill="#b57b57" opacity=".55" />
        <path d="M-32 6Q-21 15 -10 6M10 6Q21 15 32 6" fill="none" stroke="#3a2015" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-29 11l-4 4M29 11l4 4" fill="none" stroke="#3a2015" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 -12Q-22 -20 -9 -13M9 -13Q22 -20 34 -12" fill="none" stroke="#4a2917" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1 8C4 18 7 24 5 28Q1 32 -4 29" fill="none" stroke="#b57b57" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 43Q0 50.7 12 43" fill="none" stroke="#a8503c" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-27" cy="27" rx="9" ry="6" fill="#d4785c" opacity=".4" />
        <ellipse cx="27" cy="27" rx="9" ry="6" fill="#c86a50" opacity=".4" />
        <path d="M-46 8C-45 46 -30 82 -8 90L0 84 8 90C30 82 45 46 46 8C41 27 32 34 20 34Q0 28 -20 34C-32 34 -41 27 -46 8Z" fill="#5a3420" />
        <path d="M12 32Q17 32 20 34C32 34 41 27 46 8C45 46 30 82 8 90L0 84C20 72 24 52 12 32Z" fill="#432414" />
        <path d="M-11 47Q0 54 11 47" fill="none" stroke="#b5604a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-50 34C-60 -40 -36 -74 0 -74S60 -40 50 34C46 6 42 -18 4 -56C-34 -26 -46 4 -50 34Z" fill="#6b3f27" />
        <path d="M4 -56C42 -18 46 6 50 34C60 -40 36 -74 0 -74Z" fill="#54301c" />
      </g>
      <g transform="translate(566 432) scale(1.02 1.02)">
        <ellipse cx="0" cy="34" rx="74" ry="10" fill="#1b4a3a" opacity=".35" />
        <circle cx="-30" cy="10" r="24" fill="#e3dac5" />
        <circle cx="-8" cy="16" r="26" fill="#e3dac5" />
        <circle cx="18" cy="16" r="26" fill="#e3dac5" />
        <circle cx="42" cy="8" r="24" fill="#e3dac5" />
        <circle cx="52" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="34" cy="-24" r="24" fill="#e3dac5" />
        <circle cx="8" cy="-30" r="26" fill="#e3dac5" />
        <circle cx="-18" cy="-22" r="24" fill="#e3dac5" />
        <circle cx="-36" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="6" cy="-4" r="34" fill="#e3dac5" />
        <circle cx="-32" cy="2" r="21" fill="#fffaf0" />
        <circle cx="-10" cy="6" r="24" fill="#fffaf0" />
        <circle cx="16" cy="6" r="24" fill="#fffaf0" />
        <circle cx="38" cy="-2" r="22" fill="#fffaf0" />
        <circle cx="30" cy="-26" r="21" fill="#fffaf0" />
        <circle cx="6" cy="-32" r="23" fill="#fffaf0" />
        <circle cx="-18" cy="-24" r="21" fill="#fffaf0" />
        <circle cx="2" cy="-8" r="32" fill="#fffaf0" />
        <path d="M-14 -18q8 8 16 0M12 -6q8 8 16 0M-6 8q7 7 14 0" fill="none" stroke="#e3dac5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 30q16-12 34 0q-16 10-34 0ZM16 32q14-10 30 0q-14 8-30 0Z" fill="#d3b295" />
        <g transform="translate(-50 -14) scale(1.05 1.05)">
          <path d="M16 -14C32 -18 42 -8 40 2C30 6 20 2 14 -4Z" fill="#c9a58a" />
          <path d="M-20 4C-24 -14 -8 -26 6 -24C20 -22 24 -6 18 8C12 22 -4 28 -14 22C-22 18 -22 12 -20 4Z" fill="#e6cbb0" />
          <path d="M6 -24C20 -22 24 -6 18 8C12 22 2 27 -6 25C10 14 14 -4 6 -24Z" fill="#d3b295" />
          <path d="M-9 -2q5 5 10 0" fill="none" stroke="#3b2a20" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-18 12q4 4 8 2" fill="none" stroke="#a4745c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-4" cy="-24" r="9" fill="#fffaf0" />
          <circle cx="8" cy="-26" r="11" fill="#fffaf0" />
          <circle cx="18" cy="-18" r="9" fill="#fffaf0" />
        </g>
      </g>
      <g transform="translate(878 436) scale(-1.06 1.06)">
        <ellipse cx="0" cy="34" rx="74" ry="10" fill="#1b4a3a" opacity=".35" />
        <circle cx="-30" cy="10" r="24" fill="#e3dac5" />
        <circle cx="-8" cy="16" r="26" fill="#e3dac5" />
        <circle cx="18" cy="16" r="26" fill="#e3dac5" />
        <circle cx="42" cy="8" r="24" fill="#e3dac5" />
        <circle cx="52" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="34" cy="-24" r="24" fill="#e3dac5" />
        <circle cx="8" cy="-30" r="26" fill="#e3dac5" />
        <circle cx="-18" cy="-22" r="24" fill="#e3dac5" />
        <circle cx="-36" cy="-8" r="20" fill="#e3dac5" />
        <circle cx="6" cy="-4" r="34" fill="#e3dac5" />
        <circle cx="-32" cy="2" r="21" fill="#fffaf0" />
        <circle cx="-10" cy="6" r="24" fill="#fffaf0" />
        <circle cx="16" cy="6" r="24" fill="#fffaf0" />
        <circle cx="38" cy="-2" r="22" fill="#fffaf0" />
        <circle cx="30" cy="-26" r="21" fill="#fffaf0" />
        <circle cx="6" cy="-32" r="23" fill="#fffaf0" />
        <circle cx="-18" cy="-24" r="21" fill="#fffaf0" />
        <circle cx="2" cy="-8" r="32" fill="#fffaf0" />
        <path d="M-14 -18q8 8 16 0M12 -6q8 8 16 0M-6 8q7 7 14 0" fill="none" stroke="#e3dac5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-34 30q16-12 34 0q-16 10-34 0ZM16 32q14-10 30 0q-14 8-30 0Z" fill="#d3b295" />
        <g transform="translate(-50 -14) scale(1.05 1.05)">
          <path d="M16 -14C32 -18 42 -8 40 2C30 6 20 2 14 -4Z" fill="#c9a58a" />
          <path d="M-20 4C-24 -14 -8 -26 6 -24C20 -22 24 -6 18 8C12 22 -4 28 -14 22C-22 18 -22 12 -20 4Z" fill="#e6cbb0" />
          <path d="M6 -24C20 -22 24 -6 18 8C12 22 2 27 -6 25C10 14 14 -4 6 -24Z" fill="#d3b295" />
          <path d="M-9 -2q5 5 10 0" fill="none" stroke="#3b2a20" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-18 12q4 4 8 2" fill="none" stroke="#a4745c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-4" cy="-24" r="9" fill="#fffaf0" />
          <circle cx="8" cy="-26" r="11" fill="#fffaf0" />
          <circle cx="18" cy="-18" r="9" fill="#fffaf0" />
        </g>
      </g>
      <path d="M-1700 474H2V620H-1700ZM1438 470H3140V620H1438Z" fill="#142a22" />
      <path d="M0 474C240 436 480 480 720 462S1200 440 1440 470V620H0Z" fill="#142a22" />
      <path d="M120 462q-3-12-9-17M120 462v-20M120 462q3-12 9-17" fill="none" stroke="#4a8767" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M332 462q-3-12-9-17M332 462v-20M332 462q3-12 9-17" fill="none" stroke="#4a8767" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M470 470q-3-12-9-17M470 470v-20M470 470q3-12 9-17" fill="none" stroke="#4a8767" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M690 466q-3-12-9-17M690 466v-20M690 466q3-12 9-17" fill="none" stroke="#4a8767" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1010 460q-3-12-9-17M1010 460v-20M1010 460q3-12 9-17" fill="none" stroke="#4a8767" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1180 456q-3-12-9-17M1180 456v-20M1180 456q3-12 9-17" fill="none" stroke="#4a8767" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1350 464q-3-12-9-17M1350 464v-20M1350 464q3-12 9-17" fill="none" stroke="#4a8767" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(150 440)">
        <path d="M0 0v14" fill="none" stroke="#5c9a78" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="0" r="4" fill="#fffaf0" />
        <circle cx="1.5" cy="4.8" r="4" fill="#fffaf0" />
        <circle cx="-4" cy="2.9" r="4" fill="#fffaf0" />
        <circle cx="-4" cy="-2.9" r="4" fill="#fffaf0" />
        <circle cx="1.6" cy="-4.8" r="4" fill="#fffaf0" />
        <circle r="3" fill="#e2aa36" />
      </g>
      <g transform="translate(352 436)">
        <path d="M0 0v14" fill="none" stroke="#5c9a78" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="0" r="4" fill="#f3c766" />
        <circle cx="1.5" cy="4.8" r="4" fill="#f3c766" />
        <circle cx="-4" cy="2.9" r="4" fill="#f3c766" />
        <circle cx="-4" cy="-2.9" r="4" fill="#f3c766" />
        <circle cx="1.6" cy="-4.8" r="4" fill="#f3c766" />
        <circle r="3" fill="#e2aa36" />
      </g>
      <g transform="translate(486 452)">
        <path d="M0 0v14" fill="none" stroke="#5c9a78" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="0" r="4" fill="#fffaf0" />
        <circle cx="1.5" cy="4.8" r="4" fill="#fffaf0" />
        <circle cx="-4" cy="2.9" r="4" fill="#fffaf0" />
        <circle cx="-4" cy="-2.9" r="4" fill="#fffaf0" />
        <circle cx="1.6" cy="-4.8" r="4" fill="#fffaf0" />
        <circle r="3" fill="#e2aa36" />
      </g>
      <g transform="translate(660 452)">
        <path d="M0 0v14" fill="none" stroke="#5c9a78" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="0" r="4" fill="#f3c766" />
        <circle cx="1.5" cy="4.8" r="4" fill="#f3c766" />
        <circle cx="-4" cy="2.9" r="4" fill="#f3c766" />
        <circle cx="-4" cy="-2.9" r="4" fill="#f3c766" />
        <circle cx="1.6" cy="-4.8" r="4" fill="#f3c766" />
        <circle r="3" fill="#e2aa36" />
      </g>
      <g transform="translate(778 450)">
        <path d="M0 0v14" fill="none" stroke="#5c9a78" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="0" r="4" fill="#fffaf0" />
        <circle cx="1.5" cy="4.8" r="4" fill="#fffaf0" />
        <circle cx="-4" cy="2.9" r="4" fill="#fffaf0" />
        <circle cx="-4" cy="-2.9" r="4" fill="#fffaf0" />
        <circle cx="1.6" cy="-4.8" r="4" fill="#fffaf0" />
        <circle r="3" fill="#e2aa36" />
      </g>
      <g transform="translate(985 446)">
        <path d="M0 0v14" fill="none" stroke="#5c9a78" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="0" r="4" fill="#f3c766" />
        <circle cx="1.5" cy="4.8" r="4" fill="#f3c766" />
        <circle cx="-4" cy="2.9" r="4" fill="#f3c766" />
        <circle cx="-4" cy="-2.9" r="4" fill="#f3c766" />
        <circle cx="1.6" cy="-4.8" r="4" fill="#f3c766" />
        <circle r="3" fill="#e2aa36" />
      </g>
      <g transform="translate(1120 436)">
        <path d="M0 0v14" fill="none" stroke="#5c9a78" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="0" r="4" fill="#fffaf0" />
        <circle cx="1.5" cy="4.8" r="4" fill="#fffaf0" />
        <circle cx="-4" cy="2.9" r="4" fill="#fffaf0" />
        <circle cx="-4" cy="-2.9" r="4" fill="#fffaf0" />
        <circle cx="1.6" cy="-4.8" r="4" fill="#fffaf0" />
        <circle r="3" fill="#e2aa36" />
      </g>
      <g transform="translate(1320 438)">
        <path d="M0 0v14" fill="none" stroke="#5c9a78" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="0" r="4" fill="#f3c766" />
        <circle cx="1.5" cy="4.8" r="4" fill="#f3c766" />
        <circle cx="-4" cy="2.9" r="4" fill="#f3c766" />
        <circle cx="-4" cy="-2.9" r="4" fill="#f3c766" />
        <circle cx="1.6" cy="-4.8" r="4" fill="#f3c766" />
        <circle r="3" fill="#e2aa36" />
      </g>
      <g transform="translate(470 120) scale(1.1)">
        <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
        <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#dfe5dc" />
      </g>
      <g transform="translate(980 96) scale(-1 1)">
        <g transform="translate(0 0) scale(1)">
          <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
          <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#dfe5dc" />
        </g>
      </g>
      <g transform="translate(190 90) scale(0.75)">
        <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
        <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#dfe5dc" />
      </g>
      <g transform="translate(1270 110) scale(-.7 .7)">
        <g transform="translate(0 0) scale(1)">
          <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
          <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#dfe5dc" />
        </g>
      </g>
    </Art>
  );
}

// Padre Pio
function PadrePioArt({ viewBox = "0 0 400 500" }) {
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

// St. Monica
function SadArt({ viewBox = "0 0 400 500" }) {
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
function AnxiousArt({ viewBox = "0 0 400 500" }) {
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
function AngryArt({ viewBox = "0 0 400 500" }) {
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
function GratefulArt({ viewBox = "0 0 400 500" }) {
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
function FarFromGodArt({ viewBox = "0 0 400 500" }) {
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
function TemptedArt({ viewBox = "0 0 400 500" }) {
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

// St. Dymphna
function DymphnaWindow({ viewBox = "0 0 300 400" }) {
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
function RitaWindow({ viewBox = "0 0 300 400" }) {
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
function FrancisWindow({ viewBox = "0 0 300 400" }) {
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
function JoanWindow({ viewBox = "0 0 300 400" }) {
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
function ClareWindow({ viewBox = "0 0 300 400" }) {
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
function MaximilianWindow({ viewBox = "0 0 300 400" }) {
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
