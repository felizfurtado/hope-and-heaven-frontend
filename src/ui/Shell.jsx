import { useEffect, useState } from "react";
import Link from "./Link";
import { Icon } from "./Icon";
import { SideScene } from "./art/Scenes";

const TABS = [
  { to: "/home", label: "Home", icon: "home", match: ["home", "saved", "notifications", "profile", "about", "support", "admin", "admin-user", "privacy", "terms", "prayer-help"] },
  { to: "/saint-stories", label: "Stories", icon: "book", match: ["stories", "saint-stories", "story", "story-new", "saint-story-new"] },
  { to: "/comfort", label: "Comfort", icon: "heart", match: ["comfort", "explore", "subtopics", "questions", "journeys", "journey", "journey-day", "ai"] },
  { to: "/prayers", label: "Prayer", icon: "pray", match: ["prayers", "prayer-mine", "prayer-new"] },
];

export default function Shell({ page, dark, children }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    let timer;
    const show = (event) => {
      setMessage(event.detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(""), 2400);
    };
    window.addEventListener("hh:toast", show);
    return () => {
      window.removeEventListener("hh:toast", show);
      clearTimeout(timer);
    };
  }, []);

  // Pages with their own main button at the bottom have no bar.
  const bar = TABS.some((t) => t.match.includes(page));

  return (
    <>
      <div className="sides" aria-hidden="true">
        <SideScene />
        <div className="sides-text">
          <p className="title">Hope &amp; Heaven</p>
          <p className="text">You are never alone.</p>
        </div>
      </div>
      <div className={"app" + (dark ? " dark" : "")}>
        <main className="page">{children}</main>
        {bar && (
          <nav className="nav" aria-label="Main">
            <div>
              {TABS.map((t) => (
                <Link key={t.to} to={t.to} aria-current={t.match.includes(page) ? "page" : undefined}>
                  <Icon name={t.icon} size={22} />
                  {t.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
      <div className="toast" role="status" data-on={!!message}>{message}</div>
    </>
  );
}
