
const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api"
).replace(/\/+$/, "");

export const apiUrl = (endpoint) =>
  `${API_BASE_URL}/${endpoint.replace(/^\/+/, "")}`;

let refreshPromise = null;

const SESSION_EXPIRED = "Your session has expired. Please sign in again.";
const NO_SERVER = "Can't reach the server. Please try again in a moment.";

const endSession = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  localStorage.removeItem("user");
  window.dispatchEvent(new Event("auth:expired"));
};

// Only a 401 from the server means the login is really over. Being offline,
// a restart during a deploy or a rate limit must keep the person signed in.
const requestNewToken = async () => {
  const refresh = localStorage.getItem("refresh");

  if (!refresh) {
    endSession();
    throw new Error(SESSION_EXPIRED);
  }

  let response;
  try {
    response = await fetch(apiUrl("token/refresh/"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });
  } catch (error) {
    throw new Error(NO_SERVER, { cause: error });
  }

  if (response.status === 401) {
    // Another tab may have refreshed first.
    if (localStorage.getItem("refresh") !== refresh) {
      return localStorage.getItem("access");
    }
    endSession();
    throw new Error(SESSION_EXPIRED);
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.access) throw new Error(NO_SERVER);

  localStorage.setItem("access", data.access);
  // Save the rotated refresh token if the backend returns one.
  if (data.refresh) localStorage.setItem("refresh", data.refresh);

  return data.access;
};

const refreshAccessToken = () => {
  if (!refreshPromise) {
    refreshPromise = requestNewToken().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
};

export const apiFetch = async (endpoint, options = {}) => {
  const makeRequest = (token) => {
    const headers = new Headers(options.headers || {});

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return fetch(apiUrl(endpoint), {
      ...options,
      headers,
    });
  };

  const access = localStorage.getItem("access");
  const response = await makeRequest(access);

  if (response.status !== 401 || !access) {
    return response;
  }

  return makeRequest(await refreshAccessToken());
};
