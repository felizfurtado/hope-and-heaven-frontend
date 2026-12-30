import Link from "../ui/Link";
import JourneyBanner from "../components/common/JourneyBanner";
import { Band } from "../ui/ui";
import FeelingGrid from "../ui/FeelingGrid";
import ai from "../assets/home/ai.jpg";
import "../ui/comfort.css";

export default function ComfortPage({ onNavigate }) {
  return (
    <>
      <Band title="Comfort" text="Bring what’s on your heart.">
        <blockquote>“Come to me, all you who labor and are heavily burdened, and I will give you rest.”</blockquote>
        <cite>Matthew 11:28</cite>
      </Band>

      <div className="body" style={{ gap: 24 }}>
        <section>
          <div className="cf-title">
            <div>
              <h2>Choose a question</h2>
              <p>Start with how you feel</p>
            </div>
            <span>Free</span>
          </div>
          <div className="cf-two"><FeelingGrid onNavigate={onNavigate} /></div>
        </section>

        <section className="cf-banners">
          <JourneyBanner to="/journeys" />
          {/* Not built yet: needs an AI service and membership on the backend. */}
          <Link to="/ai" className="cf-banner cf-talk">
            <img className="cf-photo cf-ai" src={ai} alt="" />
            <span className="cf-banner-text">
              <strong>Talk freely with AI</strong>
              <span>For members</span>
              <span className="cf-soon">Coming soon</span>
            </span>
          </Link>
        </section>
      </div>
    </>
  );
}
