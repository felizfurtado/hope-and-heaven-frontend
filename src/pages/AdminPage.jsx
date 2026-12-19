import { useEffect, useMemo, useState } from "react";
import BottomNav from "../components/common/BottomNav";
import InnerPageHeader from "../components/layout/InnerPageHeader";
import UserAvatar from "../components/admin/UserAvatar";
import { apiFetch } from "../services/api";
import { formatDate, isRecent, timeAgo } from "../utils/adminFormat";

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

  const stats = [
    { label: "Total users", value: summary?.total },
    { label: "Active · 7 days", value: summary?.active_last_7_days },
    { label: "New · 7 days", value: summary?.joined_last_7_days },
  ];

  return (
    <main className="hh-page hh-admin relative mx-auto min-h-screen w-full max-w-[430px] overflow-hidden bg-[#F7F2E8] pb-[112px] text-[#1D211D] shadow-[0_10px_45px_rgba(0,0,0,0.10)]">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-[90px] -top-[120px] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(216,173,85,0.20),transparent_68%)]" />

      <InnerPageHeader
        onBack={() => onNavigate("profile")}
        backLabel="Back to profile"
      />

      {/* Page heading */}
      <section className="hh-title relative animate-[rise_0.6s_ease_both] px-[22px] pb-5 pt-5">
        <span className="mb-[10px] block text-[11px] font-semibold uppercase tracking-[2px] text-[#174735]">
          Admin
        </span>

        <h1 className="font-serif text-[29px] font-medium leading-[1.2]">
          Who has <em className="font-normal">signed in.</em>
        </h1>

        <div className="my-4 h-[2px] w-[34px] rounded-full bg-[#D8AD55]" />

        <p className="max-w-[315px] text-[13.5px] leading-[1.65] text-[#68675F]">
          Everyone with a Hope &amp; Heaven account, most recent sign-in
          first. Tap a person for their details.
        </p>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 px-[22px]">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[16px] border border-[#EAE3D5] bg-[#FFFCF5] px-3 py-3 text-center"
          >
            <p className="font-serif text-[24px] leading-none text-[#174735]">
              {loading || error ? "–" : stat.value}
            </p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[1px] text-[#836526]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="hh-search relative mx-[22px] mt-5">
        <i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[14px] text-[#68675F]" />

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name or email..."
          aria-label="Search users"
          className="h-[50px] w-full rounded-[16px] border border-[#EAE3D5] bg-[#FFFCF5] pl-[42px] pr-4 text-[14px] outline-none transition placeholder:text-[#9A988E] focus:border-[#174735] focus:ring-[3px] focus:ring-[#174735]/10"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto px-[22px] pt-4 [scrollbar-width:none]">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
            className={`shrink-0 rounded-full border px-4 py-[7px] text-[12px] font-semibold transition ${
              filter === item.id
                ? "border-[#174735] bg-[#174735] !text-white"
                : "border-[#EAE3D5] bg-[#FFFCF5] text-[#68675F] hover:border-[#C6BDAA]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div className="hh-list space-y-3 px-[22px] pt-5">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-[84px] animate-pulse rounded-[19px] border border-[#EAE3D5] bg-[#FFFCF5]"
            />
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="px-[22px] pt-5">
          <div className="rounded-[20px] border border-[#EAE3D5] bg-[#FFFCF5] p-6 text-center">
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#E6EEE7] text-[#416C4B]">
              <i className="fa-solid fa-circle-exclamation text-lg" />
            </div>

            <p className="text-sm text-[#68675F]">{error}</p>

            <button
              type="button"
              onClick={() => setReloadKey((key) => key + 1)}
              className="mt-4 rounded-full bg-[#174735] px-5 py-2 text-xs font-semibold !text-white transition hover:bg-[#103629]"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Users */}
      {!loading && !error && (
        <>
          <div className="hh-count px-[22px] pb-3 pt-5 text-[12px] text-[#68675F]">
            <strong className="font-semibold text-[#1D211D]">
              {users.length}
            </strong>{" "}
            {users.length === 1 ? "user" : "users"}
          </div>

          {users.length > 0 ? (
            <section className="hh-list space-y-3 px-[22px]">
              {users.slice(0, limit).map((user, index) => (
                <button
                  key={user.id}
                  type="button"
                  onClick={() => onNavigate("admin-user", { userId: user.id })}
                  className="group flex w-full items-center gap-3 rounded-[19px] border border-[#EAE3D5] bg-[#FFFCF5] p-4 text-left transition duration-200 hover:-translate-y-[2px] hover:border-[#C6BDAA] hover:shadow-[0_8px_18px_rgba(35,50,37,0.07)] active:scale-[0.99]"
                  style={{
                    animation: `rise 0.45s ease ${Math.min(index, 10) * 0.04}s both`,
                  }}
                >
                  <UserAvatar user={user} />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate font-serif text-[15.5px] font-medium text-[#1D211D]">
                        {user.full_name}
                      </h3>

                      {user.is_superuser && (
                        <span className="shrink-0 rounded-full bg-[#E6EEE7] px-2 py-[2px] text-[11px] font-bold uppercase tracking-[1px] text-[#174735]">
                          Admin
                        </span>
                      )}
                    </div>

                    <p className="truncate text-[12px] text-[#68675F]">
                      {user.email || "No email"}
                    </p>

                    <p className="mt-1 text-[12px] text-[#836526]">
                      <i className="fa-regular fa-clock mr-1" />
                      {timeAgo(user.last_login)}
                      <span className="text-[#B7B0A2]">
                        {" "}
                        · Joined {formatDate(user.date_joined)}
                      </span>
                    </p>
                  </div>

                  <div className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-[#F7F2E8] text-[12px] text-[#68675F] transition group-hover:translate-x-1 group-hover:bg-[#E6EEE7] group-hover:text-[#174735]">
                    <i className="fa-solid fa-arrow-right" />
                  </div>
                </button>
              ))}
              {users.length > limit && (
                <button
                  type="button"
                  onClick={() => setLimit(limit + 50)}
                  className="w-full rounded-full border border-[#D8CFBC] bg-[#FFFCF5] py-3 text-[13px] font-semibold !text-[#174735]"
                >
                  Show more
                </button>
              )}
            </section>
          ) : (
            <div className="mx-[22px] rounded-[20px] border border-dashed border-[#D8CFBC] bg-[#FFFCF5] px-5 py-7 text-center">
              <i className="fa-solid fa-magnifying-glass mb-3 text-[22px] text-[#174735]" />
              <p className="font-serif text-[16px]">No user found</p>
              <small className="mt-1 block text-[12.5px] text-[#68675F]">
                Try a different search.
              </small>
            </div>
          )}
        </>
      )}

      <BottomNav activePage="profile" onNavigate={onNavigate} />
    </main>
  );
}
