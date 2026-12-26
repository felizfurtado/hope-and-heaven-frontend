import { TONES } from "./tones";

export const toneFor = (index) => TONES[index % TONES.length];

// The feed starts at the tapped prayer, then goes round the rest. Each slide
// keeps the colour of its tile.
export const openAt = (items, index) => {
  const ids = items.map((item) => item.id);
  return {
    ids: [...ids.slice(index), ...ids.slice(0, index)],
    tones: Object.fromEntries(ids.map((id, i) => [id, toneFor(i)])),
  };
};
