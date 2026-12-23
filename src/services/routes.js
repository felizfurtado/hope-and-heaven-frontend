// The page is kept in the address (#/reflection?q=12...), so the phone's back
// button, refresh and shared links work without any server setup.

const PARAMS = {
  subtopics: ["f", "fn"],
  questions: ["f", "fn", "s", "st"],
  reflection: ["f", "fn", "s", "st", "q"],
  "admin-user": ["u"],
  story: ["id"],
  "saint-story": ["id"],
  saint: ["id"],
  journey: ["id"],
  "journey-day": ["id", "day"],
};

export const toHash = ({ page, params }) => {
  const query = new URLSearchParams();
  (PARAMS[page] || []).forEach((key) => {
    if (params[key] != null) query.set(key, params[key]);
  });
  const text = query.toString();
  return `#/${page}${text ? `?${text}` : ""}`;
};

export const fromHash = (hash) => {
  const [page, query] = hash.replace(/^#\/?/, "").split("?");
  return {
    page: page || "home",
    params: Object.fromEntries(new URLSearchParams(query)),
  };
};
