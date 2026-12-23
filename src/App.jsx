import { useCallback, useEffect, useState } from "react";

import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import SubtopicPage from "./pages/SubtopicPage";
import SavedPage from "./pages/SavedPage";
import QuestionsPage from "./pages/QuestionsPage";
import SplashScreen from "./components/layout/SplashScreen";
import { apiUrl } from "./services/api";
import { fromHash, toHash } from "./services/routes";
import BibleVersePage from "./pages/BibleVersePage";
import PrayerSentPage from "./pages/PrayerSentPage";
import SaintPage from "./pages/SaintPage";
import JourneysPage from "./pages/JourneysPage";
import JourneyPage from "./pages/JourneyPage";
import JourneyDayPage from "./pages/JourneyDayPage";
import AboutPage from "./pages/AboutPage";
import ComfortPage from "./pages/ComfortPage";
import SupportPage from "./pages/SupportPage";
import Shell from "./ui/Shell";
import Link from "./ui/Link";
import { SignInScene } from "./ui/art/Scenes";
import { applyTextSize } from "./ui/lib";
import { forgetAccount, loadAccount } from "./ui/account";
import ProfilePage from "./pages/ProfilePage";
import NotificationsPage from "./pages/NotificationsPage";
import AdminPage from "./pages/AdminPage";
import AdminUserPage from "./pages/AdminUserPage";
import PrayerCirclePage from "./pages/PrayerCirclePage";
import SharePrayerPage from "./pages/SharePrayerPage";
import MyPrayersPage from "./pages/MyPrayersPage";
import PrayerHelpPage from "./pages/PrayerHelpPage";
import ShareStoryPage from "./pages/ShareStoryPage";
import StoriesPage from "./pages/StoriesPage";
import StoryPage from "./pages/StoryPage";
import LegalPage from "./pages/LegalPage";

const GOOGLE_CLIENT_ID =
  "795808189311-jv2367fj8ilv74cmo937ihu0tcgcunem.apps.googleusercontent.com";

// Pages that work without signing in.
const PUBLIC_PAGES = [
  "explore", "subtopics", "questions", "reflection",
  "prayer-help", "privacy", "terms", "about", "support",
  "saint", "journeys", "journey", "journey-day", "comfort",
];

const SPLASH_KEY = "hh-splash-seen";
applyTextSize();

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("signin"); // signin | signup
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  // Splash screen: only on the first open of a visit.
  const [showSplash, setShowSplash] = useState(
    () => !sessionStorage.getItem(SPLASH_KEY)
  );
  const hideSplash = useCallback(() => {
    sessionStorage.setItem(SPLASH_KEY, "1");
    setShowSplash(false);
  }, []);

  // Page navigation
  const [route, setRoute] = useState(() => fromHash(window.location.hash));
  const { page: currentPage, params } = route;

  useEffect(() => {
    const sync = () => {
      setRoute(fromHash(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const signedIn = Boolean(user);
  useEffect(() => {
    if (signedIn) loadAccount();
  }, [signedIn]);

  useEffect(() => {
    const expired = () => {
      setUser(null);
      setMessage("Please sign in again to continue.");
    };
    // Signing out in another tab signs out here too.
    const otherTab = (event) => {
      if (event.key === "user" && !event.newValue) setUser(null);
    };
    window.addEventListener("auth:expired", expired);
    window.addEventListener("storage", otherTab);
    return () => {
      window.removeEventListener("auth:expired", expired);
      window.removeEventListener("storage", otherTab);
    };
  }, []);

  const finishLogin = useCallback((data) => {
    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
    setMessage("");
    setForm({ name: "", email: "", password: "" });
    if (fromHash(window.location.hash).page === "login") {
      window.history.replaceState(null, "", "#/home");
      setRoute(fromHash("#/home"));
    }
  }, []);

  const showLogin =
    !user && (currentPage === "login" || !PUBLIC_PAGES.includes(currentPage));

  // Google authentication
  useEffect(() => {
    if (!showLogin) return;

    let timer;

    const initializeGoogle = () => {
      if (!window.google) return false;

      const buttonContainer = document.getElementById("google-button");
      if (!buttonContainer) return false;

      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,

        callback: async (response) => {
          setLoading(true);
          setMessage("Verifying your account...");

          try {
            const result = await fetch(apiUrl("auth/google/"), {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                credential: response.credential,
              }),
            });

            const data = await result.json();

            if (!result.ok) {
              throw new Error(data.error || "Login failed");
            }

            finishLogin(data);
          } catch (error) {
            setMessage(error.message || "Something went wrong.");
          } finally {
            setLoading(false);
          }
        },
      });

      window.google.accounts.id.renderButton(buttonContainer, {
        theme: "outline",
        size: "large",
        text: "continue_with",
        shape: "pill",
        width: 320,
      });

      return true;
    };

    timer = setInterval(() => {
      if (initializeGoogle()) {
        clearInterval(timer);
      }
    }, 200);

    return () => clearInterval(timer);
  }, [showLogin, finishLogin]);

  const handleEmailSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setMessage("");

    try {
      const result = await fetch(
        apiUrl(mode === "signup" ? "auth/register/" : "auth/login/"),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const data = await result.json().catch(() => ({}));
      if (!result.ok) {
        throw new Error(
          data.error ||
            (result.status === 429
              ? "Too many attempts. Please wait a moment."
              : "Something went wrong.")
        );
      }
      finishLogin(data);
    } catch (error) {
      setMessage(
        error instanceof TypeError
          ? "Can't reach the server. Please try again."
          : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  // Go to a page. Going to the page we came from is a real "back".
  const handleNavigate = (page, data = null) => {
    const next = { page, params: { ...params } };

    if (page === "subtopics" && data) {
      next.params = { f: data.id, fn: data.name };
    } else if (data) {
      const names = {
        feelingId: "f", feelingName: "fn", situationId: "s",
        situationTitle: "st", questionId: "q", userId: "u", storyId: "id",
      };
      Object.entries(names).forEach(([from, to]) => {
        if (data[from] != null) next.params[to] = data[from];
      });
    }

    const hash = toHash(next);
    if (window.history.state?.from === hash) {
      window.history.back();
      return;
    }

    window.history.pushState({ from: toHash(route) }, "", hash);
    setRoute(fromHash(hash));
    window.scrollTo({ top: 0 });
  };

  // Logout (also used after deleting the account)
  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
    forgetAccount();

    setUser(null);
    setMessage("");
    window.history.replaceState(null, "", "#/home");
    setRoute(fromHash("#/home"));
  };

  // Sign-in screen
  const renderLogin = () => {
    const signup = mode === "signup";
    const field = (name, props) => (
      <input className="input" value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} {...props} />
    );

    return (
      <>
        <div className="hero" style={{ aspectRatio: "400 / 470" }}><SignInScene /></div>
        <div className="body grow sign-in" style={{ paddingTop: 20, gap: 24 }}>
          <div>
            <p className="strong" style={{ color: "var(--gold-soft)" }}>Hope &amp; Heaven</p>
            <h1 className="display" style={{ margin: "10px 0 14px", fontSize: "2.25rem" }}>You are never alone.</h1>
            <p className="text" style={{ color: "var(--on-green)" }}>Tell us how you feel. Get a verse, a prayer, and people praying for you.</p>
          </div>

          <div className="actions">
            <div id="google-button" style={{ display: "flex", justifyContent: "center", minHeight: 44 }} />
            <p role="status" className="center strong" style={{ color: "var(--gold-soft)" }}>{message}</p>
          </div>

          <form onSubmit={handleEmailSubmit} className="stack">
            <p className="small center" style={{ color: "var(--on-green)" }}>{signup ? "Create an account with email" : "Or sign in with email"}</p>
            {signup && field("name", { type: "text", autoComplete: "name", placeholder: "Your name", "aria-label": "Your name", maxLength: 60 })}
            {field("email", { type: "email", required: true, autoComplete: "email", placeholder: "Email", "aria-label": "Email" })}
            {field("password", { type: "password", required: true, autoComplete: signup ? "new-password" : "current-password", placeholder: signup ? "Password (8+ characters)" : "Password", "aria-label": "Password" })}
            <button type="submit" className="btn gold" disabled={loading}>{loading ? "Please wait…" : signup ? "Create account" : "Sign in"}</button>
            <button type="button" className="link" onClick={() => { setMode(signup ? "signin" : "signup"); setMessage(""); }}>
              {signup ? "Already have an account? Sign in" : "New here? Create an account"}
            </button>
          </form>

          <div className="actions push">
            <Link to="/explore" className="link">Continue as guest</Link>
            <p className="tiny center" style={{ color: "var(--on-green)" }}>By continuing, you agree to our <a href="#/terms" style={{ textDecoration: "underline" }}>Terms</a> and <a href="#/privacy" style={{ textDecoration: "underline" }}>Privacy Policy</a>.</p>
          </div>
        </div>
      </>
    );
  };

  // Render current page
  const renderPage = () => {
    if (showLogin) return renderLogin();

    const feeling = params.f
      ? { id: Number(params.f), name: params.fn || "" }
      : null;
    const situation = params.s
      ? { id: Number(params.s), title: params.st || "" }
      : null;
    const go = { onNavigate: handleNavigate, user };

    switch (currentPage) {
      case "explore":
        return <ExplorePage {...go} />;
      case "subtopics":
        if (feeling) return <SubtopicPage feeling={feeling} {...go} />;
        break;
      case "questions":
        if (feeling && situation) {
          return <QuestionsPage feeling={feeling} situation={situation} {...go} />;
        }
        break;
      case "reflection":
        if (feeling && situation && params.q) {
          return <BibleVersePage key={params.q} feeling={feeling} questionId={Number(params.q)} {...go} />;
        }
        break;
      case "privacy":
      case "terms":
        return <LegalPage kind={currentPage} {...go} />;
      case "prayer-help":
        return <PrayerHelpPage {...go} />;
      case "saved":
        return <SavedPage {...go} />;
      case "profile":
        return <ProfilePage onLogout={handleLogout} {...go} />;
      case "notifications":
        return <NotificationsPage {...go} />;
      case "prayer-sent":
        return <PrayerSentPage />;
      case "saint":
        return <SaintPage key={params.id} id={params.id} />;
      case "journeys":
        return <JourneysPage />;
      case "journey":
        return <JourneyPage id={params.id} />;
      case "journey-day":
        return <JourneyDayPage key={`${params.id}-${params.day}`} id={params.id} day={params.day} {...go} />;
      case "comfort":
        return <ComfortPage {...go} />;
      case "about":
        return <AboutPage {...go} />;
      case "support":
        return <SupportPage {...go} />;
      case "prayers":
        return <PrayerCirclePage {...go} />;
      case "prayer-new":
        return <SharePrayerPage {...go} />;
      case "prayer-mine":
        return <MyPrayersPage {...go} />;
      case "stories":
        return <StoriesPage key="hope" kind="hope" {...go} />;
      case "saint-stories":
        return <StoriesPage key="saint" kind="saint" {...go} />;
      case "story":
        if (params.id) return <StoryPage kind="hope" id={params.id} {...go} />;
        break;
      case "saint-story":
        if (params.id) return <StoryPage kind="saint" id={params.id} {...go} />;
        break;
      case "story-new":
        return <ShareStoryPage key="hope" kind="hope" {...go} />;
      case "saint-story-new":
        return <ShareStoryPage key="saint" kind="saint" {...go} />;
      case "admin":
        if (user.is_superuser) return <AdminPage {...go} />;
        break;
      case "admin-user":
        if (user.is_superuser && params.u) {
          return <AdminUserPage userId={Number(params.u)} {...go} />;
        }
        break;
      default:
        break;
    }

    // Unknown or incomplete address (and the old community page).
    if (currentPage === "community") return <PrayerCirclePage {...go} />;
    return user ? <HomePage {...go} /> : <ExplorePage {...go} />;
  };

  // Which tab lights up, and whether the screen is the dark green one.
  const shellPage = showLogin ? "login" : { community: "prayers" }[currentPage] || currentPage;

  return (
    <>
      <Shell page={shellPage} dark={showLogin || currentPage === "prayer-sent"}>
        {renderPage()}
      </Shell>

      {showSplash && <SplashScreen onComplete={hideSplash} />}
    </>
  );
}

export default App;
