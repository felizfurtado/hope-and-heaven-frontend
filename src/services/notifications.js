// Notification API calls.
import { getPage, request } from "./prayers";

export const listNotifications = (cursor) => getPage("notifications/", cursor);

// { total, unread, can_send, prayers_today }. "Today" starts at this device's midnight.
export const getNotificationSummary = () => {
  const midnight = new Date();
  midnight.setHours(0, 0, 0, 0);
  return request(`notifications/summary/?since=${encodeURIComponent(midnight.toISOString())}`);
};

export const sendNotification = (title, message, svg = "") =>
  request("notifications/", { method: "POST", body: { title, message, svg } });

export const markRead = (id) =>
  request(`notifications/${id}/read/`, { method: "POST" });

export const markAllRead = () =>
  request("notifications/read-all/", { method: "POST" });

export const deleteNotification = (id) =>
  request(`notifications/${id}/`, { method: "DELETE" });

export const clearAllNotifications = () =>
  request("notifications/clear-all/", { method: "POST" });
