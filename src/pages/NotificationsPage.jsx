import { useEffect, useState } from "react";
import logo from "../assets/logo3.png";
import SendNotificationForm from "../components/notifications/SendNotificationForm";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import saintPicture from "../components/community/saintPicture";
import { TeresaArt } from "../ui/art/HomeArt";
import Link from "../ui/Link";
import {
  deleteNotification,
  getNotificationSummary,
  listNotifications,
  markAllRead,
  markRead,
} from "../services/notifications";
import { svgSrc } from "../services/svg";
import { drawnSaint } from "../ui/lib";
import "../ui/notifications.css";

/* ---------- Dates ---------- */

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

function daysAgo(createdAt) {
  return Math.max(0, Math.round((startOfDay(new Date()) - startOfDay(new Date(createdAt))) / 86400000));
}

function groupName(createdAt) {
  const days = daysAgo(createdAt);
  return days === 0 ? "Today" : days === 1 ? "Yesterday" : "Earlier";
}

function when(createdAt) {
  const date = new Date(createdAt);
  const minutes = Math.floor((Date.now() - date) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  const days = daysAgo(createdAt);
  if (days < 2) return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString([], { day: "numeric", month: "short" });
}

/* ---------- Page ---------- */

export default function NotificationsPage() {
  const list = usePagedPrayers(listNotifications); // loads 20 at a time
  const [summary, setSummary] = useState(null);
  const [actionError, setActionError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [openId, setOpenId] = useState(null);

  // Reload the counts after every change.
  useEffect(() => {
    let cancelled = false;

    getNotificationSummary()
      .then((data) => {
        if (!cancelled) setSummary(data);
      })
      .catch((err) => {
        if (!cancelled) setActionError(err.message);
      });

    return () => {
      cancelled = true;
    };
  }, [refresh]);

  // Runs a change on the server, then updates the counts.
  const run = async (action) => {
    setActionError("");

    try {
      await action();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setRefresh((n) => n + 1);
    }
  };

  // Tapping shows the whole message and its buttons. The dot clears at once
  // and comes back if saving fails.
  const open = (item) => {
    setOpenId((id) => (id === item.id ? null : item.id));
    if (item.is_read) return;

    list.updateItem(item.id, { is_read: true });
    run(async () => {
      try {
        await markRead(item.id);
      } catch (err) {
        list.updateItem(item.id, { is_read: false });
        throw err;
      }
    });
  };

  const readAll = () =>
    run(async () => {
      await markAllRead();
      list.items.forEach((item) => list.updateItem(item.id, { is_read: true }));
    });

  const remove = (id) =>
    run(async () => {
      await deleteNotification(id);
      list.removeItem(id);
    });

  const handleSent = () => {
    list.retry();
    setRefresh((n) => n + 1);
  };

  const prayersToday = summary?.prayers_today || 0;
  const unread = summary?.unread || 0;
  const groups = ["Today", "Yesterday", "Earlier"]
    .map((name) => [name, list.items.filter((n) => groupName(n.created_at) === name)])
    .filter(([, items]) => items.length > 0);
  const ready = !list.loading && !list.error;

  return (
    <div className="nt">
      <section className={summary && prayersToday === 0 ? "nt-scene nt-scene-ask" : "nt-scene"}>
        <div className="nt-saint"><TeresaArt viewBox="0 20 400 400" /></div>
        <CandleStand lit={prayersToday} />
        <header className="nt-header">
          <span className="nt-logo"><img src={logo} alt="" /></span>
          <div className="nt-brand">
            <div className="nt-brand-name">Hope &amp; Heaven</div>
            <div className="nt-brand-by">BY ASHER</div>
          </div>
          <Link to="/notifications" className="nt-round nt-round-on" aria-label="Notifications" aria-current="page">
            <BellIcon />
          </Link>
          <Link to="/profile" className="nt-round" aria-label="Settings">
            <UserIcon />
          </Link>
        </header>
        {summary && (
          <div className="nt-hero">
            {prayersToday > 0 ? (
              <h1>{prayersToday} {prayersToday === 1 ? "person" : "people"} prayed for you today</h1>
            ) : (
              <>
                <h1>Let others pray for you</h1>
                <Link to="/prayer-new" className="nt-gold">Ask for prayer</Link>
              </>
            )}
          </div>
        )}
      </section>

      <main className="nt-sheet">
        <div className="nt-title">
          <h2>Notifications</h2>
          <button type="button" className="nt-all" disabled={unread === 0} onClick={readAll}>
            <CheckIcon /> Mark all read
          </button>
        </div>

        {summary?.can_send && <div className="nt-send"><SendNotificationForm onSent={handleSent} /></div>}
        {actionError && <p role="alert" className="nt-error">{actionError}</p>}

        {list.loading && <p className="nt-wait">Loading…</p>}
        {list.error && (
          <div className="nt-empty">
            <p role="alert">{list.error}</p>
            <button type="button" className="nt-more" onClick={list.retry}>Try again</button>
          </div>
        )}

        {ready && groups.map(([name, items]) => (
          <section key={name}>
            <h3>{name}</h3>
            <ul>
              {items.map((n) => (
                <li key={n.id} className={openId === n.id ? "nt-open" : undefined}>
                  <Row item={n} open={openId === n.id} onClick={() => open(n)} />
                  {openId === n.id && (
                    <div className="nt-actions">
                      {n.kind === "prayer" && <Link to="/prayer-mine">See my prayers</Link>}
                      {n.kind === "story" && <Link to={`/saint-story?id=${n.saint_story}`}>Read the story</Link>}
                      <button type="button" onClick={() => remove(n.id)}>Delete</button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}

        {ready && !list.items.length && !list.hasMore && (
          <div className="nt-empty">
            <strong>Nothing new yet</strong>
            <p>When someone prays for you, or a new story is ready, you will see it here.</p>
          </div>
        )}

        {ready && list.moreError && <p role="alert" className="nt-error">{list.moreError}</p>}
        {ready && list.hasMore && (
          <button type="button" className="nt-more" disabled={list.loadingMore} onClick={list.loadMore}>
            {list.loadingMore ? "Loading" : "Show older"}
          </button>
        )}
      </main>
    </div>
  );
}

/* ---------- One notification ---------- */

function Row({ item, open, onClick }) {
  const unread = !item.is_read;
  const saint = item.kind === "story"
    ? saintPicture({ drawn: drawnSaint(item.saint_slug), slug: item.saint_slug })
    : null;
  return (
    <button type="button" className={unread ? "nt-row nt-row-new" : "nt-row"} aria-expanded={open} onClick={onClick}>
      {item.svg
        ? <span className="nt-pic"><img src={svgSrc(item.svg)} alt="" /></span>
        : saint
        ? <span className="nt-pic nt-pic-saint">{saint}</span>
        : item.kind === "prayer"
        ? <span className="nt-pic nt-pic-prayer"><Candle /></span>
        : <span className="nt-pic nt-pic-verse"><BibleArt /></span>}
      <span className="nt-words">
        <strong>{item.title}</strong>
        <span className="nt-text">{item.message}</span>
        <time dateTime={item.created_at}>{when(item.created_at)}</time>
      </span>
      {unread && <span className="nt-dot" role="img" aria-label="New" />}
    </button>
  );
}

const GLASS = ["#b5432f", "#d9a02f", "#2f7f62"];
const BACK_ROW = Array.from({ length: 9 }, (_, i) => ({ x: 47 + i * 37, y: 62 }));
const FRONT_ROW = Array.from({ length: 9 }, (_, i) => ({ x: 31 + i * 41, y: 112 }));
// Light the middle ones first, then outwards.
const ORDER = [...FRONT_ROW, ...BACK_ROW]
  .map((c, i) => ({ i, far: Math.abs(c.x - 195) + (i < 9 ? 0 : 20) }))
  .sort((a, b) => a.far - b.far)
  .map((c) => c.i);

function CandleStand({ lit }) {
  const isLit = (i) => ORDER.indexOf(i) < lit;
  const row = (candles, first) => candles.map((c, i) => (
    <g key={c.x} transform={`translate(${c.x} ${c.y})`}>
      <Votive lit={isLit(first + i)} color={GLASS[(first + i) % 3]} delay={(i * 0.37 + first * 0.1) % 2} />
    </g>
  ));
  return (
    <svg className="nt-stand" viewBox="0 0 390 170" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <radialGradient id="nt-glow">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" />
          <stop offset="0.4" stopColor="#ffb84d" stopOpacity="0.26" />
          <stop offset="1" stopColor="#ffb84d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M14 80h362v9H14z" fill="#8a5b22" />
      <path d="M14 80h362v3H14z" fill="#d9a94a" />
      {row(BACK_ROW, 9)}
      <path d="M-6 130h402v11H-6z" fill="#8a5b22" />
      <path d="M-6 130h402v3H-6z" fill="#e2b457" />
      {row(FRONT_ROW, 0)}
    </svg>
  );
}

function Votive({ lit, color, delay }) {
  return (
    <g>
      {lit && <circle cy="-14" r="38" fill="url(#nt-glow)" />}
      <path d="M-12-9h24l-3 27H-9z" fill={lit ? color : "#3b3a2c"} />
      <path d="M-12-9h24l-.6 5h-22.800z" fill="#fff6dc" opacity={lit ? 0.75 : 0.18} />
      <path d="M-7-1l2 15" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity={lit ? 0.4 : 0.12} />
      <path d="M0-9v-5" stroke="#2b1a0c" strokeWidth="1.8" />
      {lit && (
        <g className="nt-flame" style={{ animationDelay: `-${delay}s` }}>
          <path d="M0-34c6 8 7 12 7 15a7 7 0 0 1-14 0c0-3 1-7 7-15z" fill="#f79a2b" />
          <path d="M0-26c3 4 4 7 4 9a4 4 0 0 1-8 0c0-2 1-5 4-9z" fill="#fff0b0" />
        </g>
      )}
    </g>
  );
}

/* ---------- Small pictures ---------- */

function Candle() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="24" r="26" fill="#f0a63c" opacity=".22" />
      <circle cx="32" cy="24" r="16" fill="#ffd27a" opacity=".3" />
      <path d="M22 36h20v28H22z" fill="#fff6dc" />
      <path d="M34 36h8v28h-8z" fill="#e6d5ac" />
      <path d="M22 36h20v3c-3 0-3 5-6 5s-2-4-5-4-3 7-6 7-3-6-3-7z" fill="#fffdf4" />
      <path d="M32 37v-6" stroke="#3a2411" strokeWidth="2" />
      <g className="nt-flame">
        <path d="M32 8c8 10 9 14 9 17a9 9 0 0 1-18 0c0-3 1-7 9-17z" fill="#f28a22" />
        <path d="M32 18c4 5 5 8 5 10a5 5 0 0 1-10 0c0-2 1-5 5-10z" fill="#fff0b0" />
      </g>
    </svg>
  );
}

function BibleArt() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 30L12-6h12zM32 30L28-6h8zM32 30L40-6h12z" fill="#fff6d8" opacity=".6" />
      <path d="M4 26c10-4 20-3 28 3 8-6 18-7 28-3v28c-10-3-20-2-28 4-8-6-18-7-28-4z" fill="#7c3a2a" />
      <path d="M8 22c9-3 18-2 24 4v28c-7-5-15-6-24-4z" fill="#fffaf0" />
      <path d="M56 22c-9-3-18-2-24 4v28c7-5 15-6 24-4z" fill="#ece0c4" />
      <path d="M13 29c5-1 9 0 14 3M13 36c5-1 9 0 14 3M13 43c5-1 9 0 14 3" fill="none" stroke="#cdbb92" strokeWidth="2" strokeLinecap="round" />
      <path d="M44 28v18M38 34h12" stroke="#c58f22" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Icons ---------- */

function Line({ size = 20, children }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}
const BellIcon = () => <Line><path d="M6 9a6 6 0 0 1 12 0v5l2 3H4l2-3z" /><path d="M10 21h4" /></Line>;
const UserIcon = () => <Line><circle cx="12" cy="7.5" r="4" /><path d="M4 21c0-4 3-6 8-6s8 2 8 6" /></Line>;
const CheckIcon = () => <Line size={17}><path d="M2 13l5 5L17 7M13 17l1 1L23 8" /></Line>;
