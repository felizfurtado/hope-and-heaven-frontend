import { useEffect, useState } from "react";
import SendNotificationForm from "../components/notifications/SendNotificationForm";
import timeAgo from "../components/prayer/timeAgo";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import { Head, Paged } from "../ui/ui";
import { Icon } from "../ui/Icon";
import {
  clearAllNotifications,
  deleteNotification,
  getNotificationSummary,
  listNotifications,
  markAllRead,
  markRead,
} from "../services/notifications";

export default function NotificationsPage() {
  const list = usePagedPrayers(listNotifications); // loads 20 at a time
  const [summary, setSummary] = useState({
    total: 0,
    unread: 0,
    can_send: false,
  });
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

  return (
    <>
      <Head title="Notifications" back="/home" card={unreadCount ? `${unreadCount} new for you` : "You’re all caught up"} />
      <div className="body" style={{ gap: 14 }}>
        {unreadCount > 0 && <button type="button" className="link small" style={{ alignSelf: "flex-end" }} onClick={markAllAsRead}>Mark all read</button>}
        {summary.can_send && <SendNotificationForm onSent={handleSent} />}
        {actionError && <p role="alert" className="error">{actionError}</p>}
        {!list.loading && !list.error && !list.items.length && !list.hasMore && !list.newCount ? (
          <div className="note-empty">
            <span><Icon name="bell" size={30} /></span>
            <p className="strong">Nothing here yet</p>
            <p className="small muted">New notifications will show up here.</p>
          </div>
        ) : (
          <Paged
            list={list}
            render={(item) => (
              <article key={item.id} className={"note" + (item.is_read ? "" : " unread")}>
                <button type="button" className="note-open" onClick={() => markAsRead(item)}>
                  <span className="note-icon"><Icon name="bell" size={18} /></span>
                  <span className="grow">
                    <span className="note-title">{item.title}</span>
                    <span className="note-text">{item.message}</span>
                    <span className="note-time">{timeAgo(item.created_at)}{item.is_read ? "" : " · New"}</span>
                  </span>
                </button>
                <button type="button" className="note-delete" aria-label={`Delete ${item.title}`} onClick={() => handleDelete(item.id)}>
                  <Icon name="trash" size={16} />
                </button>
              </article>
            )}
          />
        )}
        {!list.loading && list.items.length > 0 && <button type="button" className="btn red" onClick={clearAll}><Icon name="trash" size={20} />Clear all</button>}
      </div>
    </>
  );
}
