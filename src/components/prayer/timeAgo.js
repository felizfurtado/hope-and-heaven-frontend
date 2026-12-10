export default function timeAgo(isoDate) {
  const seconds = Math.max(0, (Date.now() - new Date(isoDate)) / 1000);

  if (seconds < 60) return "Just now";

  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  const [name, size] = units.find(([, length]) => seconds >= length);
  const count = Math.floor(seconds / size);

  return `${count} ${name}${count === 1 ? "" : "s"} ago`;
}
