import { useEffect, useState } from "react";
import BottomNav from "../components/common/BottomNav";
import InnerPageHeader from "../components/layout/InnerPageHeader";
import UserAvatar from "../components/admin/UserAvatar";
import { apiFetch } from "../services/api";
import {
  formatDate,
  formatDateTime,
  isRecent,
  timeAgo,
} from "../utils/adminFormat";

export default function AdminUserPage({ userId, onNavigate }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const fetchUser = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await apiFetch(`admin/users/${userId}/`);

        if (response.status === 403) {
          throw new Error("You don't have permission to view this page.");
        }

        if (response.status === 404) {
          throw new Error("This user could not be found.");
        }

        if (!response.ok) {
          throw new Error("Unable to load this user.");
        }

        const result = await response.json();

        if (!cancelled) setUser(result);
      } catch (err) {
        if (!cancelled) setError(err.message || "Something went wrong.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchUser();

    return () => {
      cancelled = true;
    };
  }, [userId, reloadKey]);

  const details = user
    ? [
        ["Email", user.email || "No email"],
        ["Username", user.username],
        ["User ID", `#${user.id}`],
        [
          "Sign-in method",
          user.signs_in_with_google ? "Google" : "Admin account",
        ],
        ["Joined", formatDateTime(user.date_joined)],
        ["Last sign-in", formatDateTime(user.last_login)],
        ["Account", user.is_active ? "Active" : "Disabled"],
      ]
    : [];

  return (
    <main className="hh-page hh-admin relative mx-auto min-h-screen w-full max-w-[430px] overflow-hidden bg-[#F7F2E8] pb-[112px] text-[#1D211D] shadow-[0_10px_45px_rgba(0,0,0,0.10)]">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-[90px] -top-[120px] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(216,173,85,0.20),transparent_68%)]" />

      <InnerPageHeader
        onBack={() => onNavigate("admin")}
        backLabel="Back to users"
      />

      {/* Loading */}
      {loading && (
        <div className="hh-list space-y-4 px-[22px] pt-5">
          {[190, 280, 160].map((height) => (
            <div
              key={height}
              style={{ height }}
              className="animate-pulse rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5]"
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

            <p className="text-sm text-[#77766E]">{error}</p>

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

      {!loading && !error && user && (
        <>
          {/* Profile card */}
          <section className="hh-title relative animate-[rise_0.6s_ease_both] px-[22px] pt-3">
            <div className="rounded-[24px] border border-[#EAE3D5] bg-[#FFFCF5] px-5 pb-6 pt-7 text-center">
              <div className="mx-auto w-fit rounded-full border-[3px] border-[#D8AD55]/60 p-[3px]">
                <UserAvatar user={user} size={84} />
              </div>

              <h1 className="mt-4 font-serif text-[26px] font-medium leading-tight">
                {user.full_name}
              </h1>

              <p className="mt-1 break-all text-[12.5px] text-[#77766E]">
                {user.email || "No email"}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {user.is_superuser && (
                  <span className="rounded-full bg-[#E6EEE7] px-3 py-1 text-[10px] font-bold uppercase tracking-[1px] text-[#174735]">
                    Admin
                  </span>
                )}

                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[1px] ${
                    isRecent(user.last_login)
                      ? "bg-[#E6EEE7] text-[#174735]"
                      : "bg-[#F3EEE3] text-[#A7864C]"
                  }`}
                >
                  {isRecent(user.last_login)
                    ? "Active this week"
                    : "Not active this week"}
                </span>

                {!user.is_active && (
                  <span className="rounded-full bg-[#F5EAE4] px-3 py-1 text-[10px] font-bold uppercase tracking-[1px] text-[#A44D3F]">
                    Disabled
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* Quick stats */}
          <div className="mt-4 grid grid-cols-3 gap-2 px-[22px]">
            {[
              {
                icon: "fa-regular fa-clock",
                label: "Last seen",
                value: timeAgo(user.last_login).replace(
                  "No sign-in recorded",
                  "Never"
                ),
              },
              {
                icon: "fa-regular fa-calendar",
                label: "Joined",
                value: formatDate(user.date_joined),
              },
              {
                icon: "fa-solid fa-bookmark",
                label: "Saved",
                value: user.saved_count,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-[16px] border border-[#EAE3D5] bg-[#FFFCF5] px-2 py-3 text-center"
              >
                <i className={`${stat.icon} text-[13px] text-[#B68C52]`} />
                <p className="mt-2 text-[12.5px] font-semibold leading-tight text-[#1D211D]">
                  {stat.value}
                </p>
                <p className="mt-1 text-[9.5px] font-semibold uppercase tracking-[1px] text-[#A7864C]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Account details */}
          <section className="px-[22px] pt-7">
            <h2 className="mb-3 text-[10px] font-bold uppercase tracking-[1.5px] text-[#8A897E]">
              Account details
            </h2>

            <div className="divide-y divide-[#EAE3D5] rounded-[20px] border border-[#EAE3D5] bg-[#FFFCF5] px-4">
              {details.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 py-3"
                >
                  <span className="shrink-0 text-[12px] text-[#77766E]">
                    {label}
                  </span>
                  <span className="break-all text-right text-[12.5px] font-medium text-[#1D211D]">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Saved verses */}
          <section className="px-[22px] pt-7">
            <h2 className="mb-3 text-[10px] font-bold uppercase tracking-[1.5px] text-[#8A897E]">
              Saved verses · {user.saved_count}
            </h2>

            {user.saved_verses.length > 0 ? (
              <div className="space-y-3">
                {user.saved_verses.map((verse) => (
                  <article
                    key={verse.id}
                    className="rounded-[20px] border border-[#EAE3D5] bg-[#FFFCF5] p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif text-[16px] text-[#174735]">
                        {verse.reference}
                      </h3>
                      <span className="shrink-0 text-[10px] text-[#A7864C]">
                        {formatDate(verse.saved_at)}
                      </span>
                    </div>

                    <p className="mt-2 font-reading text-[13.5px] leading-[1.7] text-[#55574E]">
                      {verse.text}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[20px] border border-dashed border-[#D8CFBC] bg-[#FFFCF5] px-5 py-7 text-center">
                <i className="fa-regular fa-bookmark mb-3 text-[22px] text-[#174735]" />
                <p className="font-serif text-[16px]">Nothing saved yet</p>
              </div>
            )}
          </section>
        </>
      )}

      <BottomNav activePage="profile" onNavigate={onNavigate} />
    </main>
  );
}
