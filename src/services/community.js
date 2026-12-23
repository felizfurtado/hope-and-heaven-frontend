// Categories, Stories of Hope and Saint Stories.
import { getPage, request } from "./prayers";

// Keys must match Category in the backend's core/models.py.
export const CATEGORIES = [
  ["health", "Health"],
  ["family", "Family"],
  ["work", "Work & money"],
  ["anxiety", "Anxiety"],
  ["grief", "Grief"],
  ["relationships", "Relationships"],
  ["faith", "Faith"],
  ["thanks", "Thanksgiving"],
  ["other", "Other"],
];

export const categoryLabel = (key) =>
  CATEGORIES.find(([value]) => value === key)?.[1] || "Other";

// Portraits the app already ships, in public/saints/.
export const SAINTS = [
  "anne", "augustine-of-hippo", "benedict-of-nursia", "cajetan", "dymphna",
  "elizabeth-ann-seton", "elizabeth-of-hungary", "elizabeth-of-the-trinity",
  "francis-de-sales", "francis-of-assisi", "francis-xavier",
  "ignatius-of-loyola", "joan-of-arc", "john-bosco", "john-paul-ii",
  "john-the-apostle", "joseph", "joseph-of-cupertino", "josephine-bakhita",
  "jude", "luke-the-evangelist", "maria-goretti", "martha", "mary-of-egypt",
  "matthew-the-apostle", "michael-the-archangel", "monica", "padre-pio",
  "paul-the-apostle", "peregrine", "raphael-the-archangel", "rita-of-cascia",
  "stephen-the-first-martyr", "therese-of-lisieux", "thomas-aquinas",
  "thomas-more",
].map((name) => `st-${name}`);

export const saintImage = (slug) =>
  `${import.meta.env.BASE_URL}saints/${slug}.webp`;

export const getCommunityMe = () => request("community/me/");

export const listStories = (cursor, category) =>
  getPage("stories/", cursor, { category });
export const getStory = (id) => request(`stories/${id}/`);
export const createStory = (body) =>
  request("stories/", { method: "POST", body });
export const deleteStory = (id) =>
  request(`stories/${id}/`, { method: "DELETE" });
export const publishStory = (id) =>
  request(`stories/${id}/publish/`, { method: "POST" });
export const reportStory = (id, reason) =>
  request(`stories/${id}/report/`, { method: "POST", body: { reason } });

export const listSaintStories = (cursor) => getPage("saint-stories/", cursor);
export const getSaintStory = (id) => request(`saint-stories/${id}/`);
export const createSaintStory = (body) =>
  request("saint-stories/", { method: "POST", body });
export const deleteSaintStory = (id) =>
  request(`saint-stories/${id}/`, { method: "DELETE" });

export const blockStoryAuthor = (id) =>
  request(`stories/${id}/block/`, { method: "POST" });
