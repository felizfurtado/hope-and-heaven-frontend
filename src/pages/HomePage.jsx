import { useEffect, useState } from "react";
import logo from "../assets/logo3.png";
import Link from "../ui/Link";
import { Icon } from "../ui/Icon";
import FeelingGrid from "../ui/FeelingGrid";
import { CatherineArt, HomeSceneArt, PadrePioArt, TeresaArt, XavierArt } from "../ui/art/HomeArt";
import { share, toast } from "../ui/lib";
import { apiFetch, apiUrl } from "../services/api";
import { getNotificationSummary } from "../services/notifications";
import "../ui/home.css";

function greeting(date) {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function HomePage({ user, onNavigate }) {
  const [verse, setVerse] = useState(null);
  const [failed, setFailed] = useState(false);
  const [saved, setSaved] = useState([]);
  const [busy, setBusy] = useState(false);
  const [unread, setUnread] = useState(0);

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
    getNotificationSummary()
      .then(set((r) => setUnread(r.unread)))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const on = saved.some((v) => v.verse_id === verse?.id);
  const firstName = (user?.first_name || user?.full_name || user?.name || "friend").split(" ")[0];
  const now = new Date();
  const today = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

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

  return (
    <div className="hm">
      <section className="hm-scene">
        <HomeSceneArt />
        <div className="hm-scene-fade" />
        <header className="hm-header">
          <span className="hm-logo"><img src={logo} alt="" /></span>
          <div className="hm-brand">
            <div className="hm-brand-name">Hope &amp; Heaven</div>
            <div className="hm-brand-by">BY ASHER</div>
          </div>
          <Link to="/notifications" className="hm-round" aria-label={unread ? `Notifications, ${unread} new` : "Notifications"}>
            <Icon name="bell" size={20} />
            {unread > 0 && <span className="dot" />}
          </Link>
          <Link to="/profile" className="hm-round" aria-label="Profile"><Icon name="user" size={20} /></Link>
        </header>
        <div className="hm-hello">
          <p>{today}</p>
          <h1>{greeting(now)}, {firstName}</h1>
        </div>
      </section>

      <section className="hm-verse">
        <div className="hm-verse-top">
          <h2>Verse of the day</h2>
          <span>{verse?.reference}</span>
        </div>
        <p>{verse ? verse.text : failed ? "Unable to load the verse. Please try again later." : "Finding a verse for you…"}</p>
        <div className="hm-verse-actions">
          <button type="button" className="hm-save" aria-pressed={on} disabled={!verse || busy} onClick={toggle}>
            <Icon name="save" size={17} fill={on ? "currentColor" : "none"} /> {on ? "Saved" : "Save"}
          </button>
          <button type="button" className="hm-round hm-share" aria-label="Share verse" disabled={!verse} onClick={() => share("Today’s verse", `“${verse.text}” ${verse.reference}`)}>
            <Icon name="share" size={20} />
          </button>
          <Link to="/saved" className="hm-saved">{saved.length} saved {saved.length === 1 ? "verse" : "verses"}</Link>
        </div>
      </section>

      <div className="hm-title">
        <div>
          <h2>How is your heart today?</h2>
          <p>Tap how you feel</p>
        </div>
        <Link to="/explore" className="hm-all">See all</Link>
      </div>
      <FeelingGrid onNavigate={onNavigate} />

      <div className="hm-title">
        <div>
          <h2>Explore</h2>
          <p>Journeys, stories and prayer</p>
        </div>
      </div>
      <div className="hm-explore">
        <Link to="/journeys" className="hm-banner">
          <XavierArt />
          <span className="hm-banner-text">
            <strong>Journeys</strong>
            <span>A few quiet minutes, one day at a time</span>
            <span className="hm-pill">Coming soon</span>
          </span>
        </Link>
        <div className="hm-pair">
          <Link to="/comfort" className="hm-card">
            <span className="hm-card-art"><TeresaArt viewBox="0 41 400 345" /></span>
            <span className="hm-card-text"><strong>Comfort</strong><span>A verse, a prayer, a quiet journey</span></span>
          </Link>
          <Link to="/prayers" className="hm-card">
            <span className="hm-card-art"><PadrePioArt viewBox="0 41 400 345" /></span>
            <span className="hm-card-text"><strong>Prayer Circle</strong><span>No one here prays alone</span></span>
          </Link>
        </div>
        <Link to="/saint-stories" className="hm-banner">
          <CatherineArt />
          <span className="hm-banner-text">
            <strong>Saint Stories</strong>
            <span>Lives of people who kept trusting God</span>
            <span className="hm-pill">Read</span>
          </span>
        </Link>
      </div>
    </div>
  );
}
