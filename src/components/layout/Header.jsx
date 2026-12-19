
import { useEffect, useState } from "react";
import logo from "../../assets/logo3.png";
import { getNotificationSummary } from "../../services/notifications";

// How often to look for new notifications while a page is open.
const CHECK_EVERY_MS = 60000;

// Number of unread notifications, for the badge on the bell.
function useUnreadCount() {
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const check = () => {
      if (document.hidden || !localStorage.getItem("access")) return;

      getNotificationSummary()
        .then((summary) => {
          if (!cancelled) setUnread(summary.unread);
        })
        .catch(() => {
          // No badge update this time; the next check will try again.
        });
    };

    check();
    const timer = setInterval(check, CHECK_EVERY_MS);
    document.addEventListener("visibilitychange", check);

    return () => {
      cancelled = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);

  return unread;
}

export default function Header({ onNavigate }) {
  const unread = useUnreadCount();

  return (
    <header className="hh-header flex h-[76px] w-full items-center justify-between px-[22px]">

      {/* Brand */}
      <div className="hh-header-brand flex min-w-0 items-center gap-[10px]">
        <img
          src={logo}
          alt="Hope & Heaven logo"
          className="h-[48px] w-[48px] shrink-0 object-contain"
        />

        <div className="flex flex-col">
          <span className="whitespace-nowrap font-serif text-[21px] font-semibold leading-[1.05] tracking-[-0.6px] text-[#174735]">
            Hope & Heaven
          </span>

          <span className="mt-[5px] text-[9px] font-medium uppercase tracking-[3px] text-[#77766E]">
            BY ASHER
          </span>
        </div>
      </div>

      {/* Notifications */}
      {localStorage.getItem("access") && (
      <button
        type="button"
        aria-label={
          unread > 0 ? `Notifications, ${unread} new` : "Notifications"
        }
        onClick={() => onNavigate?.("notifications")}
        className="relative grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full border border-[#EAE3D5] bg-[#FFFCF5] text-[16px] !text-[#174735] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D8AD55] hover:shadow-sm active:scale-95"
      >
        <i className="fa-regular fa-bell" aria-hidden="true" />
        {unread > 0 && (
          <span className="absolute -right-1.5 -top-1.5 grid h-[20px] min-w-[20px] place-items-center rounded-full border-2 border-[#F7F2E8] bg-[#D92D20] px-1 text-[10px] font-bold text-white">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>
      )}

    </header>
  );
}
