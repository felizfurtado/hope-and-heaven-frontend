import { useEffect, useState } from "react";
import Link from "../ui/Link";
import { Icon } from "../ui/Icon";
import { Badge, Btn, Card, Head, Round, Rows } from "../ui/ui";
import { TEXT_SIZES, applyTextSize } from "../ui/lib";
import { send, store, useStored } from "../ui/account";
import { apiFetch } from "../services/api";
import { request } from "../services/prayers";

const Section = ({ title, children }) => <section className="group"><h2 className="heading">{title}</h2>{children}</section>;

export default function ProfilePage({ user, onLogout }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [asking, setAsking] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const size = useStored("hh-text-size", 0);
  const [saved, setSaved] = useState();

  useEffect(() => {
    let cancelled = false;
    const count = (path) => apiFetch(path).then((r) => (r.ok ? r.json() : Promise.reject()));
    Promise.all([count("saved-verses/"), count("saved-passages/")])
      .then(([a, b]) => !cancelled && setSaved(a.length + b.length))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const name = user?.full_name || [user?.first_name, user?.last_name].filter(Boolean).join(" ") || user?.name || user?.username || "Friend";
  const photo = user?.profile_picture || user?.picture || user?.avatar || user?.photo || user?.image;

  const nextSize = () => {
    const next = (size + 1) % TEXT_SIZES.length;
    store("hh-text-size", next);
    applyTextSize();
    send("me/settings/", "PATCH", { text_size: next });
  };

  const deleteAccount = async () => {
    setDeleting(true);
    setError("");
    try {
      await request("account/", { method: "DELETE" });
      onLogout();
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  };

  return (
    <>
      <Head title="Settings" bare back="/home" right={<Round to="/notifications" icon="bell" label="Notifications" />} />
      <div className="body settings">
        <div className="stack">
          <Card className="me-card">
            <div className="line" style={{ gap: 18 }}>
              <span className="avatar">
                {photo && !imageFailed
                  ? <img src={photo} alt="" referrerPolicy="no-referrer" onError={() => setImageFailed(true)} />
                  : <span>{name[0].toUpperCase()}</span>}
              </span>
              <div className="grow"><p className="heading">{name}</p><p className="small" style={{ overflowWrap: "anywhere", color: "var(--on-green)" }}>{user?.email}</p></div>
            </div>
            <p style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid rgba(255, 255, 255, 0.2)", color: "var(--on-green)" }}>Grow in faith, find peace in His presence, and remember you are never alone.</p>
          </Card>
          {user?.is_superuser && (
            <Link to="/admin" className="card green line" style={{ padding: 16 }}>
              <Badge icon="people" kind="soft" />
              <span className="grow"><span className="card-title">Who has signed in</span><br /><span className="small" style={{ color: "var(--on-green)" }}>Only admins can see this</span></span>
              <Icon name="chev" size={20} />
            </Link>
          )}
        </div>
        <Section title="Your spiritual space"><Rows items={[{ icon: "save", label: "My saved verses", value: saved, to: "/saved" }, { icon: "pray", label: "My prayer requests", to: "/prayer-mine" }, { icon: "path", label: "My journeys", to: "/journeys" }]} /></Section>
        <Section title="Preferences"><Rows items={[{ icon: "text", label: "Text size", value: TEXT_SIZES[size][0], onClick: nextSize }, { icon: "people", label: "Blocked people", to: "/blocked" }]} /></Section>
        <Section title="Hope &amp; Heaven"><Rows items={[{ icon: "info", label: "About Hope & Heaven", to: "/about" }, { icon: "chat", label: "Help and support", to: "/support" }, { icon: "doc", label: "Privacy policy", to: "/privacy" }, { icon: "doc", label: "Terms", to: "/terms" }, { icon: "phone", label: "Help right now", to: "/prayer-help" }]} /></Section>
        <div className="actions">
          <Btn kind="red" icon="out" onClick={() => window.confirm("Sign out of Hope & Heaven?") && onLogout()}>Sign out</Btn>
          {asking ? (
            <div className="stack center" style={{ paddingTop: 10 }}>
              <p className="error">This removes your account, prayers and saved verses for good.</p>
              {error && <p className="error" role="alert">{error}</p>}
              <div className="two"><Btn mid kind="soft" onClick={() => setAsking(false)}>Cancel</Btn><Btn mid kind="red" disabled={deleting} onClick={deleteAccount}>{deleting ? "Deleting…" : "Delete"}</Btn></div>
            </div>
          ) : <Btn kind="red" icon="trash" onClick={() => setAsking(true)}>Delete my account</Btn>}
        </div>
      </div>
    </>
  );
}
