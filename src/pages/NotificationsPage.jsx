
import { useEffect, useState } from "react";
import BottomNav from "../components/common/BottomNav";
import SendNotificationForm from "../components/notifications/SendNotificationForm";
import timeAgo from "../components/prayer/timeAgo";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import {
  clearAllNotifications,
  deleteNotification,
  getNotificationSummary,
  listNotifications,
  markAllRead,
  markRead,
} from "../services/notifications";

export default function NotificationsPage({ onNavigate }) {
  const list = usePagedPrayers(listNotifications); // loads 20 at a time
  const [summary, setSummary] = useState({
    total: 0,
    unread: 0,
    can_send: false,
  });
  const [activeFilter, setActiveFilter] = useState("all");
  const [actionError, setActionError] = useState("");
  const [refresh, setRefresh] = useState(0);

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

  const unreadCount = summary.unread;
  const viewedCount = summary.total - summary.unread;

  const filteredNotifications =
    activeFilter === "unread"
      ? list.items.filter((item) => !item.is_read)
      : activeFilter === "viewed"
      ? list.items.filter((item) => item.is_read)
      : list.items;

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

  const markAsRead = (item) => {
    if (item.is_read) return;

    run(async () => {
      await markRead(item.id);
      list.updateItem(item.id, { is_read: true });
    });
  };

  const markAllAsRead = () =>
    run(async () => {
      await markAllRead();
      list.items.forEach((item) =>
        list.updateItem(item.id, { is_read: true })
      );
    });

  const handleDelete = (id) =>
    run(async () => {
      await deleteNotification(id);
      list.removeItem(id);
    });

  const clearAll = () => {
    if (!window.confirm("Clear all your notifications?")) return;

    run(async () => {
      await clearAllNotifications();
      list.retry();
    });
  };

  const handleSent = () => {
    list.retry();
    setRefresh((n) => n + 1);
  };

  const filters = [
    { id: "all", label: "All", count: summary.total },
    { id: "unread", label: "Unread", count: unreadCount },
    { id: "viewed", label: "Viewed", count: viewedCount },
  ];

  return (
    <div className="hh-page-outer min-h-screen bg-[#F7F2E8] pb-[105px]">
      <div className="hh-page hh-notif relative isolate mx-auto min-h-screen max-w-[430px] overflow-hidden">
        {/* Soft gold glow (same as other pages) */}
        <div className="pointer-events-none absolute -right-[90px] -top-[120px] -z-10 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(216,173,85,0.20),transparent_68%)]" />


        {/* Header */}
        <header className="flex items-center justify-between px-5 pb-5 pt-7">
          <button
            type="button"
            onClick={() => onNavigate?.("home")}
            aria-label="Go back"
            className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#EAE3D5] bg-[#FFFCF5] text-[#174735] transition-all duration-200 hover:border-[#174735] hover:bg-[#174735] hover:text-white active:scale-95"
          >
            <i className="fa-solid fa-arrow-left text-[14px]" />
          </button>

          <div className="text-center">
            <h1 className="font-serif text-[23px] font-semibold text-[#174735]">
              Notifications
            </h1>
            <p className="mt-0.5 text-[11px] font-medium tracking-[1.8px] text-[#836526]">
              YOUR LITTLE REMINDERS
            </p>
          </div>

          <div className="w-[42px]" aria-hidden="true" />
        </header>

        {/* Intro Card */}
        <section className="px-5 pb-5">
          <div className="rounded-[22px] bg-[#174735] px-5 py-5 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-serif text-[21px]">
                  A moment just for you.
                </p>
                <p className="mt-1 text-[12px] leading-5 text-white/70">
                  Gentle reminders to keep your heart close to God.
                </p>
              </div>

              <div className="flex h-[47px] w-[47px] shrink-0 items-center justify-center rounded-full bg-white/10">
                <i className="fa-regular fa-envelope-open text-[21px] text-[#E8D5A8]" />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-3">
              <span className="h-[7px] w-[7px] rounded-full bg-[#D8AD55]" />

              <p className="text-[12px] text-white/80">
                {unreadCount === 0
                  ? "You're all caught up"
                  : `${unreadCount} unread ${
                      unreadCount === 1
                        ? "notification"
                        : "notifications"
                    }`}
              </p>
            </div>
          </div>
        </section>

        {summary.can_send && <SendNotificationForm onSent={handleSent} />}

        {actionError && (
          <p role="alert" className="px-5 pb-3 text-center text-[12px] text-[#9A4A3A]">
            {actionError}
          </p>
        )}

        {/* Filters */}
        <section className="px-5">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-3">
            <div className="flex flex-nowrap items-center gap-1.5 min-[380px]:gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`whitespace-nowrap rounded-full border px-3 py-[9px] min-[380px]:px-4 text-[12px] font-semibold transition-all duration-200 ${
                    activeFilter === filter.id
                      ? "border-[#174735] bg-[#174735] !text-white"
                      : "border-[#EAE3D5] bg-[#FFFCF5] text-[#68675F] hover:border-[#174735] hover:bg-[#174735] hover:!text-white"
                  }`}
                >
                  {filter.label}
                  <span className="ml-1">{filter.count}</span>
                </button>
              ))}
            </div>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                className="ml-auto shrink-0 text-[11px] font-semibold text-[#174735] transition hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>
        </section>

        {/* Notification List */}
        <section className="px-5 pb-5 pt-5">
          {list.loading ? (
            <p className="py-10 text-center text-sm text-[#68675F]">
              <i className="fa-solid fa-spinner fa-spin mr-2" />
              Loading notifications...
            </p>
          ) : list.error ? (
            <div className="rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5] p-6 text-center">
              <p role="alert" className="text-sm text-[#68675F]">
                {list.error}
              </p>
              <button
                type="button"
                onClick={list.retry}
                className="mt-4 rounded-full bg-[#174735] px-5 py-2 text-xs font-semibold !text-white"
              >
                Try again
              </button>
            </div>
          ) : filteredNotifications.length > 0 || list.hasMore ? (
            <>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-serif text-[17px] font-semibold text-[#1D211D]">
                  {activeFilter === "unread"
                    ? "New notifications"
                    : activeFilter === "viewed"
                    ? "Previously viewed"
                    : "Recent"}
                </h2>

                <span className="text-[11px] text-[#6B6A60]">
                  {filteredNotifications.length} items
                </span>
              </div>

              <div className="space-y-3">
                {filteredNotifications.map((item) => (
                  <article
                    key={item.id}
                    className={`rounded-[24px] border p-5 shadow-[0_6px_18px_rgba(35,50,37,0.06)] transition-all duration-200 ${
                      !item.is_read
                        ? "border-[#D5E3D6] bg-[#FFFCF5]"
                        : "border-[#EAE3D5] bg-[#F2EEE5]"
                    }`}
                  >
                    {/* Tapping the notification marks it as viewed */}
                    <button
                      type="button"
                      onClick={() => markAsRead(item)}
                      className="block w-full text-left"
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E6EEE7] text-[#174735]">
                          <i
                            className="fa-solid fa-bullhorn text-[15px]"
                            aria-hidden="true"
                          />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block font-serif text-[16px] font-semibold leading-[1.3] text-[#174735]">
                            {item.title}
                          </span>
                          <span className="mt-0.5 block text-[12px] text-[#68675F]">
                            <i
                              className="fa-regular fa-clock mr-1"
                              aria-hidden="true"
                            />
                            {timeAgo(item.created_at)}
                          </span>
                        </span>
                      </span>

                      <span
                        className={`mt-4 block whitespace-pre-line break-words font-reading text-[15.5px] leading-[1.75] ${
                          !item.is_read ? "text-[#1F3328]" : "text-[#66675E]"
                        }`}
                      >
                        {item.message}
                      </span>
                    </button>

                    <div className="mt-4 flex items-center justify-between border-t border-[#EAE3D5] pt-3">
                      {!item.is_read ? (
                        <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#174735]">
                          <i
                            className="fa-solid fa-circle text-[11px] text-[#C4973F]"
                            aria-hidden="true"
                          />
                          New
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-[12px] text-[#68675F]">
                          <i
                            className="fa-solid fa-check text-[12px]"
                            aria-hidden="true"
                          />
                          Viewed
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label={`Delete ${item.title}`}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] !text-[#9A8B7C] transition hover:bg-[#F7EAE6] hover:!text-[#B75A54] active:scale-95"
                      >
                        <i
                          className="fa-regular fa-trash-can"
                          aria-hidden="true"
                        />
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {list.moreError && (
                <p role="alert" className="mt-3 text-center text-[12px] text-[#9A4A3A]">
                  {list.moreError}
                </p>
              )}

              {list.hasMore && (
                <button
                  type="button"
                  onClick={list.loadMore}
                  disabled={list.loadingMore}
                  className="mt-3 w-full rounded-full border border-[#D8CFBC] bg-[#FFFCF5] py-3 text-[12px] font-semibold !text-[#174735] disabled:opacity-60"
                >
                  {list.loadingMore ? "Loading..." : "Load more"}
                </button>
              )}

              {/* Clear All */}
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-[15px] border border-[#EAE3D5] bg-[#FFFCF5] py-3.5 text-[12px] font-semibold text-[#A4776F] transition-all duration-200 hover:border-[#B75A54] hover:bg-[#B75A54] hover:text-white active:scale-[0.99]"
              >
                <i className="fa-regular fa-trash-can text-[12px]" />
                Clear all notifications
              </button>
            </>
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center rounded-[22px] border border-[#EAE3D5] bg-[#FFFCF5] px-6 py-12 text-center">
              <div className="flex h-[65px] w-[65px] items-center justify-center rounded-full bg-[#E6EEE7]">
                <i className="fa-regular fa-bell-slash text-[25px] text-[#174735]" />
              </div>

              <h3 className="mt-5 font-serif text-[21px] font-semibold text-[#174735]">
                {activeFilter === "unread"
                  ? "You're all caught up"
                  : activeFilter === "viewed"
                  ? "Nothing viewed yet"
                  : "No notifications yet"}
              </h3>

              <p className="mt-2 max-w-[240px] text-[12px] leading-5 text-[#68675F]">
                {activeFilter === "unread"
                  ? "You have no unread notifications right now."
                  : activeFilter === "viewed"
                  ? "Notifications you have opened will appear here."
                  : "We'll keep this space for your little reminders."}
              </p>

              {activeFilter !== "all" && summary.total > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveFilter("all")}
                  className="mt-5 rounded-full bg-[#174735] px-5 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#245B43]"
                >
                  View all notifications
                </button>
              )}
            </div>
          )}
        </section>

        {/* Footer Note */}
        <div className="px-5 pb-6 text-center">
          <p className="font-serif text-[12px] italic text-[#A49B8A]">
            "Be still, and know that I am God." — Psalm 46:10
          </p>
        </div>

        {/* Bottom Navigation */}
        <BottomNav
          activePage="home"
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}
