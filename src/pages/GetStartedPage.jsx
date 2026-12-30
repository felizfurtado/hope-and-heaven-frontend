import { useState } from "react";

/*
  Get started page for Hope & Heaven, shown before sign-in.
  Everything is in this one file; only the logo comes from outside. The SVG picture is at the bottom.

  <GetStarted
    logoSrc="/logo.png"
    onGetStarted={() => signInWithGoogle()}   // may return a promise; a failure shows a message
    termsUrl="/terms"
    privacyUrl="/privacy"
  />

  Google blocks sign-in inside apps like Instagram and Facebook. The page notices those
  browsers and asks people to open it in Chrome or Safari instead.
*/

const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|Messenger|TikTok|musical_ly|Snapchat|Pinterest|LinkedInApp|Line\//i;

export default function GetStarted({
  logoSrc = "/logo.png",
  onGetStarted,
  termsUrl = "/terms",
  privacyUrl = "/privacy",
}) {
  const [device] = useState(() => {
    const agent = navigator.userAgent || "";
    return { inApp: IN_APP.test(agent), android: /Android/i.test(agent) };
  });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const start = async () => {
    setBusy(true);
    setMessage("");
    try {
      await onGetStarted?.();
    } catch {
      setMessage("Sign-in didn't work. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const openInChrome = () => {
    const { host, pathname, search } = window.location;
    window.location.href = `intent://${host}${pathname}${search}#Intent;scheme=https;package=com.android.chrome;end`;
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Link copied. Paste it in Safari or Chrome.");
    } catch {
      setMessage(`Open ${window.location.host} in Safari or Chrome.`);
    }
  };

  return (
    <div className="gs">
      <style>{CSS}</style>

      <div className="gs-scene">
        <StartArt />
        <div className="gs-top" />
        <header>
          <span className="gs-logo"><img src={logoSrc} alt="" /></span>
          <span>
            <span className="gs-name">Hope &amp; Heaven</span>
            <span className="gs-by">BY ASHER</span>
          </span>
        </header>
      </div>

      <main className="gs-panel">
        <h1>You don’t have to carry it alone.</h1>
        <p className="gs-lead">Find a Bible verse, a prayer and a saint who went through it too.</p>

        {device.inApp ? (
          <>
            <p className="gs-note">
              {device.android
                ? "Google sign-in doesn’t work inside this app. Open the page in Chrome to continue."
                : "Google sign-in doesn’t work inside this app. Tap the menu at the top and choose “Open in browser”."}
            </p>
            {device.android ? (
              <button className="gs-main" onClick={openInChrome}>Open in Chrome</button>
            ) : (
              <button className="gs-main" onClick={copyLink}>Copy the link</button>
            )}
          </>
        ) : (
          <>
            <button className="gs-main" disabled={busy} onClick={start}>{busy ? "Opening Google..." : "Get started"}</button>
            <p className="gs-small">Free to join</p>
          </>
        )}

        {message && <p className="gs-message" role="status">{message}</p>}
        <p className="gs-legal">
          By continuing, you agree to our <a href={termsUrl}>Terms</a> and <a href={privacyUrl}>Privacy Policy</a>.
        </p>
      </main>
    </div>
  );
}

/* ---------- Styles ---------- */

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@800&family=Red+Hat+Text:wght@400;500;600&display=swap");

.gs { display: flex; flex-direction: column; width: 100%; max-width: 480px; min-height: 100vh; min-height: 100dvh; margin: 0 auto; box-sizing: border-box; background: #1b352c; color: #fff; font-family: "Red Hat Text", system-ui, sans-serif; }
.gs * { box-sizing: border-box; }
.gs h1, .gs p { margin: 0; }

.gs-scene { position: relative; flex: 1 1 300px; min-height: 300px; overflow: hidden; }
.gs-top { position: absolute; top: 0; right: 0; left: 0; height: 112px; background: linear-gradient(rgba(20,42,34,0.94) 30%, rgba(20,42,34,0)); }
.gs header { position: absolute; top: 16px; right: 16px; left: 16px; display: flex; align-items: center; justify-content: center; gap: 10px; }
.gs-logo { display: grid; place-items: center; flex: none; width: 44px; height: 44px; border-radius: 50%; overflow: hidden; background: #efe7d3; }
.gs-logo img { width: 72%; height: 72%; object-fit: contain; }
.gs-name { display: block; font: 800 19px/1.2 "Red Hat Display", system-ui, sans-serif; letter-spacing: -0.02em; }
.gs-by { display: block; margin-top: 2px; font-size: 10px; font-weight: 600; letter-spacing: 0.24em; }

.gs-panel { position: relative; flex: none; margin-top: -12px; background: #1b352c; padding: 14px 24px calc(24px + env(safe-area-inset-bottom)); text-align: center; }
.gs h1 { font: 800 35px/1.1 "Red Hat Display", system-ui, sans-serif; letter-spacing: -0.03em; text-wrap: balance; }
.gs .gs-lead { margin: 12px auto 0; max-width: 330px; font-size: 17px; line-height: 1.5; color: #e0eadf; text-wrap: balance; }
.gs .gs-main { display: block; width: 100%; height: 58px; margin: 24px 0 0; padding: 0 20px; border-radius: 29px; font: 600 18px "Red Hat Text", system-ui, sans-serif; cursor: pointer; -webkit-tap-highlight-color: transparent; background: #1b352c; color: #fff; border: 1px solid rgba(255, 255, 255, 0.35); }
.gs .gs-main:active { transform: scale(0.985); }
.gs .gs-main:disabled { opacity: 0.7; cursor: default; }
.gs .gs-main:focus-visible, .gs a:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.gs .gs-small { margin-top: 12px; font-size: 15px; color: #e0eadf; }
.gs .gs-note { margin-top: 18px; padding: 14px 18px; border-radius: 20px; background: #142a22; font-size: 15px; line-height: 1.5; color: #efe7d3; }
.gs .gs-message { margin-top: 12px; font-size: 14px; font-weight: 600; line-height: 1.45; color: #f0dca7; }
.gs .gs-legal { margin-top: 18px; font-size: 13px; line-height: 1.5; color: #b9c8bd; }
.gs-legal a { color: #fff; text-underline-offset: 3px; }
@media (max-height: 700px) { .gs h1 { font-size: 30px; } .gs .gs-lead { font-size: 16px; } .gs .gs-main { height: 54px; margin-top: 18px; } .gs .gs-legal { margin-top: 12px; } .gs-scene { min-height: 260px; } }
`;

/* ---------- Picture (SVG): St. Joan, Padre Pio, St. Dymphna, Mother Teresa and St. Maximilian ---------- */

function Art({ viewBox, children }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMax slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {children}
    </svg>
  );
}

function StartArt({ viewBox = "0 0 390 520" }) {
  return (
    <Art viewBox={viewBox}>
      <defs>
        <linearGradient id="startArt-s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f4a3c" />
          <stop offset="0.6" stopColor="#c9cf94" />
        </linearGradient>
        <radialGradient id="startArt-g">
          <stop offset="0" stopColor="#fff0b4" stopOpacity="0.95" />
          <stop offset=".35" stopColor="#fff0b4" stopOpacity="0.38" />
          <stop offset="1" stopColor="#fff0b4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="390" height="520" fill="url(#startArt-s)" />
      <path d="M195 150L835 160L824 268ZM195 150L799 361L775 420ZM195 150L728 504L661 589ZM195 150L589 654L537 691ZM195 150L452 736L349 771ZM195 150L254 787L190 790ZM195 150L94 782L-11 756ZM195 150L-100 718L-155 686ZM195 150L-231 627L-306 548ZM195 150L-360 469L-389 412ZM195 150L-422 321L-442 214ZM195 150L-444 118L-438 54ZM195 150L-416 -39L-375 -140ZM195 150L-325 -222L-286 -273ZM195 150L-217 -340L-128 -403ZM195 150L-41 -445L19 -465ZM195 150L113 -485L222 -489ZM195 150L318 -478L380 -463ZM195 150L470 -428L563 -373ZM195 150L638 -312L682 -266ZM195 150L739 -188L788 -91ZM195 150L817 1L829 63Z" fill="#fff3c4" opacity="0.17" />
      <circle cx="195" cy="150" r="300" fill="url(#startArt-g)" />
      <circle cx="243" cy="54" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="254" cy="41" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="253" cy="64" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="183" cy="23" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="224" cy="9" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="109" cy="65" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="297" cy="12" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="173" cy="16" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="302" cy="68" r="1" fill="#f8efd2" opacity="0.45" />
      <circle cx="113" cy="68" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="244" cy="19" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="377" cy="63" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="141" cy="18" r="1" fill="#f8efd2" opacity="0.7" />
      <circle cx="25" cy="27" r="2" fill="#f8efd2" opacity="0.95" />
      <circle cx="1" cy="50" r="1.3" fill="#f8efd2" opacity="0.45" />
      <circle cx="121" cy="59" r="1.3" fill="#f8efd2" opacity="0.95" />
      <circle cx="123" cy="38" r="2" fill="#f8efd2" opacity="0.45" />
      <circle cx="22" cy="68" r="1" fill="#f8efd2" opacity="0.95" />
      <g transform="translate(195 78) scale(.84)">
        <path d="M-7 0h14v150h-14Z" fill="#fff8df" />
        <path d="M-43 38h86v14H-43Z" fill="#fff8df" />
        <path d="M2 0h5v150h-5ZM-43 48h86v4H-43Z" fill="#e6c67c" />
      </g>
      <path d="M0 330C80 296 140 326 210 316S340 280 390 300V520H0Z" fill="#7aa583" />
      <path d="M0 372C70 344 140 362 200 370S320 340 390 354V520H0Z" fill="#3f7f60" />
      <path d="M18 296.6C31.5 330.8 28.8 354 18 356C7.199999999999999 354 4.5 330.8 18 296.6Z" fill="#1f5240" />
      <path d="M374 286.6C387.5 320.8 384.8 344 374 346C363.2 344 360.5 320.8 374 286.6Z" fill="#1f5240" />
      <g transform="translate(56 120) scale(0.95)">
        <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
        <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#dfe5dc" />
      </g>
      <g transform="translate(338 168) scale(-.7 .7)">
        <g transform="translate(0 0) scale(1)">
          <path d="M0 16C12 18 18 12 26 10C22 0 28 -12 42 -18C42 -6 40 4 36 10C46 8 52 12 56 16C48 16 46 28 30 28C18 28 10 24 0 16Z" fill="#fffaf0" />
          <path d="M24 12C14 6 10 -4 12 -14C24 -8 32 0 34 10Z" fill="#dfe5dc" />
        </g>
      </g>
      <g transform="translate(70 278) scale(0.46)">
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
      <g transform="translate(320 278) scale(0.46)">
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
      <path d="M0 384C60 366 130 392 195 392S330 366 390 376V520H0Z" fill="#2f6b52" />
      <g transform="translate(104 356) scale(0.56)">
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
      <g transform="translate(288 356) scale(0.56)">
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
      <g transform="translate(195 322) scale(0.68)">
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
      <path d="M0 486C90 470 170 484 240 480S340 470 390 476V520H0Z" fill="#1b352c" />
    </Art>
  );
}
