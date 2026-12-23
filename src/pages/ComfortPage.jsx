import Link from "../ui/Link";
import FeelingGrid from "../ui/FeelingGrid";
import { Icon } from "../ui/Icon";
import { Band } from "../ui/ui";
import { ComfortScene } from "../ui/art/Banners";
import { JourneyScene } from "../ui/art/Scenes";

export default function ComfortPage({ onNavigate }) {
  return (
    <>
      <Band title="Comfort" text="Bring what’s on your heart.">
        <blockquote>“Come to me, all you who labor and are heavily burdened, and I will give you rest.”</blockquote>
        <cite>Matthew 11:28</cite>
      </Band>

      <div className="body" style={{ gap: 26, paddingTop: 24 }}>
        <section className="group" style={{ gap: 12 }}>
          <div className="ask-head">
            <span className="mark"><Icon name="heart" size={22} /></span>
            <span className="grow">
              <h2>Choose a question</h2>
              <p>Start with how you feel</p>
            </span>
            <span className="free">Free</span>
          </div>
          <FeelingGrid onNavigate={onNavigate} />
        </section>

        <section className="stack">
          <Link to="/journeys" className="home-banner">
            <JourneyScene />
            <div>
              <p className="heading">Journeys</p>
              <p className="small">A few quiet minutes, one day at a time</p>
              <span className="pill light"><Icon name="path" size={15} />Open</span>
            </div>
          </Link>
          {/* Not built yet: needs an AI service and membership on the backend. */}
          <div className="home-banner" aria-disabled="true">
            <ComfortScene />
            <div>
              <p className="heading">Talk freely with AI</p>
              <p className="small">For members</p>
              <span className="pill light"><Icon name="chat" size={15} />Coming soon</span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
