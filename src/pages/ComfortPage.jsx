import Link from "../ui/Link";
import { Band } from "../ui/ui";
import FeelingCards from "../components/comfort/FeelingCards";
import { CatherineArt, XavierArt } from "../ui/art/HomeArt";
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
          <FeelingCards onNavigate={onNavigate} />
        </section>

        <section className="cf-banners">
          <Link to="/journeys" className="cf-banner cf-journeys">
            <XavierArt />
            <span className="cf-banner-text">
              <strong>Journeys</strong>
              <span>A few quiet minutes, one day at a time</span>
              <span className="cf-soon">Coming soon</span>
            </span>
          </Link>
          {/* Not built yet: needs an AI service and membership on the backend. */}
          <div className="cf-banner cf-talk">
            <CatherineArt />
            <span className="cf-banner-text">
              <strong>Talk freely with AI</strong>
              <span>For members</span>
              <span className="cf-soon">Coming soon</span>
            </span>
          </div>
        </section>
      </div>
    </>
  );
}
