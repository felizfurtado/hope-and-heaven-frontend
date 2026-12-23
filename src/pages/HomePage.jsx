import { useEffect, useState } from "react";
import Link from "../ui/Link";
import { Icon } from "../ui/Icon";
import BrandBar from "../ui/BrandBar";
import FeelingGrid from "../ui/FeelingGrid";
import HelpButton from "../ui/HelpButton";
import { HomeScene } from "../ui/art/Scenes";
import { Card, Round, SaintArt } from "../ui/ui";
import { JOURNEYS, SAINTS } from "../ui/data";
import { useStored } from "../ui/account";
import { CircleScene, ComfortScene } from "../ui/art/Banners";
import { JourneyScene } from "../ui/art/Scenes";
import { share, toast } from "../ui/lib";
import { apiFetch, apiUrl } from "../services/api";

const NONE = [];

const greeting = () => {
  const h = new Date().getHours();
  return h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};

export default function HomePage({ user, onNavigate }) {
  const [verse, setVerse] = useState(null);
  const [failed, setFailed] = useState(false);
  const [saved, setSaved] = useState([]);
  const [busy, setBusy] = useState(false);
  const done = useStored("hh-days-done", NONE);

  useEffect(() => {
    let cancelled = false;
    const set = (fn) => (value) => !cancelled && fn(value);
    fetch(apiUrl("bible/random-verse/"))
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(set(setVerse))
      .catch(set(() => setFailed(true)));
    const list = (path) => apiFetch(path).then((r) => (r.ok ? r.json() : []));
    Promise.all([list("saved-verses/"), list("saved-passages/")])
      .then(set(([verses, passages]) => setSaved([...verses, ...passages])))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const on = saved.some((v) => v.verse_id === verse?.id);
  const firstName = (user?.first_name || user?.full_name || user?.name || "friend").split(" ")[0];

  const toggle = async () => {
    if (!verse || busy) return;
    setBusy(true);
    try {
      const response = on
        ? await apiFetch(`saved-verses/${verse.id}/`, { method: "DELETE" })
        : await apiFetch("saved-verses/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ verse_id: verse.id }),
          });
      if (!response.ok) throw new Error();
      setSaved((list) => (on ? list.filter((v) => v.verse_id !== verse.id) : [...list, { verse_id: verse.id }]));
      toast(on ? "Removed from saved verses" : "Verse saved");
    } catch {
      toast("Couldn’t save just now. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const dateLine = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const francis = SAINTS.find((x) => x.id === "francis");
  const journey = JOURNEYS[0];
  const day = journey.days.findIndex((_, i) => !done.includes(i + 1)) + 1; // 0 = finished

  return (
    <>
      <header className="hero home-hero">
        <HomeScene />
        <svg className="home-cross" viewBox="0 0 80 120" aria-hidden="true">
          <defs>
            <linearGradient id="wood" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#a8713f" />
              <stop offset="0.55" stopColor="#845028" />
              <stop offset="1" stopColor="#5f371b" />
            </linearGradient>
            <radialGradient id="glow">
              <stop offset="0" stopColor="#fcf4cf" stopOpacity="0.75" />
              <stop offset="1" stopColor="#fcf4cf" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="40" cy="38" r="38" fill="url(#glow)" />
          <path d="M36 8 h8 q1.5 0 1.5 1.5 V30 H61 q1.5 0 1.5 1.5 v7 q0 1.5 -1.5 1.5 H45.500 V106 h-11 V40 H19 q-1.500 0 -1.500 -1.500 v-7 q0 -1.500 1.500 -1.500 h15.500 V9.500 q0 -1.500 1.500 -1.500z" fill="url(#wood)" />
          <path d="M37 10 V104 M21 33 H59" stroke="#d29a5f" strokeOpacity="0.45" strokeWidth="1.4" fill="none" />
          <path d="M8 112 q14 -13 32 -11 t32 11 q-32 8 -64 0z" fill="#3f6f55" />
        </svg>
        <BrandBar />
        <div className="home-hello">
          <div className="line">
            <p className="grow small strong">{dateLine}</p>
            <Link to="/saved" className="pill light">
              <Icon name="save" size={16} />{saved.length} saved {saved.length === 1 ? "verse" : "verses"}
            </Link>
          </div>
          <h1 className="title">{greeting()}, {firstName}</h1>
        </div>
      </header>

      <div className="body" style={{ gap: 24, paddingTop: 0 }}>
        <Card className="home-today">
          <div className="line">
            <h2 className="grow small strong gold-text">Verse of the day</h2>
            <div className="verse-tools">
              <button type="button" className={"save-verse" + (on ? " on" : "")} aria-pressed={on} disabled={!verse || busy} onClick={toggle}>
                <Icon name="save" size={17} fill={on ? "currentColor" : "none"} />{on ? "Saved" : "Save"}
              </button>
              <Round icon="share" label="Share verse" kind="clear" disabled={!verse} onClick={() => share("Today’s verse", `“${verse.text}” ${verse.reference}`)} />
            </div>
          </div>
          <p className="verse" style={{ margin: "6px 0 14px" }}>
            {verse ? verse.text : failed ? "Unable to load the verse. Please try again later." : "Finding a verse for you…"}
          </p>
          <p className="small muted">{verse?.reference}</p>
        </Card>

        <section className="group" style={{ gap: 12 }}>
          <div className="ask-head">
            <span className="mark"><Icon name="heart" size={22} /></span>
            <span className="grow">
              <h2>How is your heart today?</h2>
              <p>Tap how you feel</p>
            </span>
            <Link to="/explore" className="free">See all</Link>
          </div>
          <FeelingGrid onNavigate={onNavigate} />
        </section>

        <section className="stack">
          <div className="ask-head">
            <span className="mark"><Icon name="compass" size={22} /></span>
            <span className="grow">
              <h2>Explore</h2>
              <p>Journeys, stories and prayer</p>
            </span>
          </div>
          {day > 0 && (
            <Link to={`/journey-day?id=${journey.id}&day=${day}`} className="home-banner">
              <JourneyScene />
              <div>
                <p className="heading">{done.length ? "Continue your journey" : "Start a journey"}</p>
                <p className="small">{journey.title} · Day {day} of {journey.days.length}</p>
                <span className="pill light"><Icon name="path" size={15} />{done.length ? "Continue" : "Start"}</span>
              </div>
            </Link>
          )}
          <Link to="/comfort" className="home-banner">
            <ComfortScene />
            <div>
              <p className="heading">Comfort</p>
              <p className="small">A verse, a prayer, a quiet journey</p>
              <span className="pill light"><Icon name="heart" size={15} />Open</span>
            </div>
          </Link>
          <Link to="/saint-stories" className="home-banner">
            <SaintArt saint={francis} size="Wide" />
            <div>
              <p className="heading">Saint Stories</p>
              <p className="small">Lives of people who kept trusting God</p>
              <span className="pill light"><Icon name="book" size={15} />Read</span>
            </div>
          </Link>
          <Link to="/prayers" className="home-banner">
            <CircleScene />
            <div>
              <p className="heading">Prayer Circle</p>
              <p className="small">Pray with others</p>
              <span className="pill light"><Icon name="people" size={15} />Open</span>
            </div>
          </Link>
          <HelpButton />
        </section>
      </div>
    </>
  );
}
