import { useEffect, useState } from "react";
import logo from "../../assets/logo3.png";
import { Icon } from "../../ui/Icon";
import { Failed } from "../../ui/ui";
import { saintImage } from "../../services/community";
import timeAgo from "../prayer/timeAgo";
import DeleteButton from "./DeleteButton";
import "../../ui/saint-story.css";

// The top of the page takes its colour from the edges of the saint's picture.
const PLAIN = [44, 97, 79]; // used until the picture is read, or if it cannot be read

// The average colour along the top and side edges of the picture.
function edgeColour(img) {
  const size = 24;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);
  const sum = [0, 0, 0];
  let count = 0;
  for (let y = 0; y < size / 2; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = (y * size + x) * 4;
      if ((y < 2 || x < 2 || x > size - 3) && data[i + 3] > 200) {
        for (let c = 0; c < 3; c += 1) sum[c] += data[i + c];
        count += 1;
      }
    }
  }
  return count ? sum.map((v) => Math.round(v / count)) : PLAIN;
}

function useSceneColours(image) {
  const [read, setRead] = useState({ image: null, rgb: PLAIN });

  useEffect(() => {
    if (!image) return undefined;
    let live = true;
    const img = new Image();
    img.onload = () => {
      try {
        const rgb = edgeColour(img);
        if (live) setRead({ image, rgb });
      } catch {
        // The picture could not be read. The plain green stays.
      }
    };
    img.src = image;
    return () => {
      live = false;
    };
  }, [image]);

  const rgb = read.image === image ? read.rgb : PLAIN;
  const deep = rgb.map((v, i) => Math.round(v * 0.5 + [8, 30, 20][i] * 0.5));
  const [r, g, b] = rgb.map((v) => (v / 255) ** 2.2);
  const bright = 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2;
  return { "--top": `rgb(${rgb})`, "--deep": `rgb(${deep})`, "--brand": bright ? "#14281f" : "#fff" };
}

// The reading page for one saint story. `story` is null while it is loading.
export default function SaintStory({ story, error, onBack, onHome, onMore, onDelete }) {
  const image = story?.saint_slug ? saintImage(story.saint_slug) : null;
  const colours = useSceneColours(image);

  // A new story starts from the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [story?.id]);

  return (
    <div className="ss">
      <section className="ss-scene" style={colours}>
        {image && <img className="ss-photo" src={image} alt={story.saint_name} />}
        <header className="ss-header">
          <button type="button" className="ss-round" aria-label="Back" onClick={onBack}><Icon name="back" size={22} /></button>
          <div className="ss-brand">
            <span className="ss-logo"><img src={logo} alt="" /></span>
            <div>
              <div className="ss-brand-name">Hope &amp; Heaven</div>
              <div className="ss-brand-by">BY ASHER</div>
            </div>
          </div>
          <button type="button" className="ss-round" aria-label="Home" onClick={onHome}><Icon name="home" size={20} /></button>
        </header>
        {story && (
          <div className={image ? "ss-title" : "ss-title ss-title-only"}>
            <p>{story.saint_name}</p>
            <h1>{story.title}</h1>
          </div>
        )}
      </section>

      {story && (
        <article className="ss-sheet">
          <p className="ss-meta">{timeAgo(story.created_at)} · {story.minutes} min read</p>
          <div className="ss-text">
            {story.text.split(/\n+/).filter(Boolean).map((text, i) => <p key={i}>{text}</p>)}
          </div>
          <div className="ss-end">
            <button type="button" className="ss-more" onClick={onMore}>More saint stories</button>
            {story.can_delete && <DeleteButton onDelete={onDelete} />}
          </div>
        </article>
      )}
      {error && <div className="ss-sheet"><Failed text={error} /></div>}
      {!story && !error && (
        <div className="ss-sheet ss-loading" role="status" aria-label="Loading"><span /><span /><span /><span /></div>
      )}
    </div>
  );
}
