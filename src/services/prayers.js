// Prayer Circle API calls.
import { apiFetch } from "./api";

const RATE_LIMITED = "Please wait a moment and try again";
const GENERIC = "Something went wrong. Please try again.";

// Turn the backend's error body into one readable sentence.
const messageFrom = (status, data) => {
  if (status === 429) return RATE_LIMITED;
  if (status === 404) return "This request is no longer available.";

  if (status === 400 && data) {
    const first =
      data.detail ||
      data.title ||
      data.message ||
      data.text ||
      data.update_text ||
      data.reason;
    const text = Array.isArray(first) ? first[0] : first;
    if (typeof text === "string") return text;
  }

  return GENERIC;
};

export const request = async (endpoint, { method = "GET", body } = {}) => {
  let response;

  try {
    response = await apiFetch(endpoint, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    // fetch throws a TypeError when there is no connection.
    throw new Error(
      err instanceof TypeError
        ? "Please check your connection and try again."
        : err.message || GENERIC,
      { cause: err }
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(messageFrom(response.status, data));
    error.data = data;
    error.status = response.status;
    throw error;
  }

  return data;
};

// The API returns "next" as a full URL; we only need its cursor.
export const getPage = async (path, cursor) => {
  const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : "";
  const data = await request(`${path}${query}`);

  return {
    results: data?.results || [],
    cursor: data?.next
      ? new URL(data.next).searchParams.get("cursor")
      : null,
  };
};

export const listPrayers = (cursor) => getPage("prayers/", cursor);

export const listMyPrayers = (cursor) => getPage("prayers/mine/", cursor);

export const createPrayer = (text, isAnonymous) =>
  request("prayers/", {
    method: "POST",
    body: { text, is_anonymous: isAnonymous },
  });

export const togglePrayed = (id) =>
  request(`prayers/${id}/pray/`, { method: "POST" });

export const reportPrayer = (id, reason) =>
  request(`prayers/${id}/report/`, { method: "POST", body: { reason } });

export const saveUpdate = (id, updateText) =>
  request(`prayers/${id}/`, {
    method: "PATCH",
    body: { update_text: updateText },
  });

export const deletePrayer = (id) =>
  request(`prayers/${id}/`, { method: "DELETE" });

// Moderators only (the server decides who). { can_moderate, pending }
export const getReviewSummary = () => request("prayers/review/summary/");

export const listReviewPrayers = (cursor) => getPage("prayers/review/", cursor);

// action: "approve" | "reject"; target: "request" | "update"
export const reviewPrayer = (id, action, target = "request") =>
  request(`prayers/review/${id}/`, { method: "POST", body: { action, target } });
