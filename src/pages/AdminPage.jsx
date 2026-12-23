import { useEffect, useMemo, useState } from "react";
import { apiFetch } from "../services/api";
import { isRecent, timeAgo } from "../utils/adminFormat";
import { Icon } from "../ui/Icon";
import { Badge, Failed, Head, Loading } from "../ui/ui";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "active", label: "Active this week" },
  { id: "new", label: "New this week" },
  { id: "admins", label: "Admins" },
];

export default function AdminPage({ onNavigate }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [limit, setLimit] = useState(50);

  useEffect(() => {
    let cancelled = false;

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiFetch("admin/users/");

        if (response.status === 403) {
          throw new Error("You don't have permission to view this page.");
        }

        if (!response.ok) {
          throw new Error("Unable to load users.");
        }

        const result = await response.json();

        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) setError(err.message || "Something went wrong.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchUsers();

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const users = useMemo(() => {
    const term = search.trim().toLowerCase();
    const all = data?.users || [];

    return all.filter((user) => {
      if (filter === "active" && !isRecent(user.last_login)) return false;
      if (filter === "new" && !isRecent(user.date_joined)) return false;
      if (filter === "admins" && !user.is_superuser) return false;

      if (!term) return true;

      return (
        user.full_name.toLowerCase().includes(term) ||
        (user.email || "").toLowerCase().includes(term)
      );
    });
  }, [data, search, filter]);

  const summary = data?.summary;

  const stats = [["Total", summary?.total], ["Active, 7 days", summary?.active_last_7_days], ["New, 7 days", summary?.joined_last_7_days]];

  return (
    <>
      <Head title="Admin" back="/profile" />
      <div className="body" style={{ gap: 20 }}>
        <header><h2 className="title">Who has signed in</h2><p className="muted line" style={{ gap: 6, marginTop: 8 }}><Icon name="lock" size={16} />Only admins can see this</p></header>
        <div className="card green center" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", padding: "18px 8px" }}>
          {stats.map(([label, value]) => <div key={label}><p className="title" style={{ color: "var(--gold-soft)" }}>{value ?? "–"}</p><p className="tiny">{label}</p></div>)}
        </div>
        <input type="search" className="input" aria-label="Search users" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or email" />
        <div className="chips">{FILTERS.map((f) => <button key={f.id} type="button" className="chip" aria-pressed={f.id === filter} onClick={() => setFilter(f.id)}>{f.label}</button>)}</div>
        {loading && <Loading />}
        {!loading && error && <Failed text={error} onRetry={() => setReloadKey((k) => k + 1)} />}
        {!loading && !error && (
          <div className="rows">
            {users.slice(0, limit).map((user) => (
              <button key={user.id} type="button" className="row" onClick={() => onNavigate("admin-user", { userId: user.id })}>
                <Badge letter={(user.full_name || user.email || "?")[0].toUpperCase()} />
                <span className="label" style={{ minWidth: 0, overflowWrap: "anywhere" }}><span className="strong">{user.full_name}</span>{user.is_superuser ? " · Admin" : ""}<br /><span className="value">{user.email || "No email"}</span></span>
                <span className="tiny muted">{timeAgo(user.last_login)}</span>
              </button>
            ))}
            {!users.length && <p className="row muted">No one matches that search.</p>}
          </div>
        )}
        {!loading && users.length > limit && <button type="button" className="btn mid soft" onClick={() => setLimit(limit + 50)}>Show more</button>}
      </div>
    </>
  );
}
