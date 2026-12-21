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
import CommunityPage from "./pages/CommunityPage";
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
  "prayer-help", "privacy", "terms",
];

const SPLASH_KEY = "hh-splash-seen";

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
        shape: "rectangular",
        width: 280,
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

    setUser(null);
    setMessage("");
    window.history.replaceState(null, "", "#/home");
    setRoute(fromHash("#/home"));
  };

  // Sign-in screen
  const renderLogin = () => {
    const signup = mode === "signup";
    const input =
      "h-12 w-full rounded-[14px] border border-[#EAE3D5] bg-white px-4 text-[14px] text-[#1D211D] outline-none focus:border-[#174735]";

    return (
      <main className="mx-auto min-h-screen w-full max-w-[430px] bg-[#F7F2E8] pb-10 min-[600px]:my-5 min-[600px]:min-h-[850px] min-[600px]:rounded-[25px] min-[600px]:shadow-[0_10px_45px_rgba(0,0,0,0.10)]">
        {/* Hero */}
        <section
          className="relative overflow-hidden bg-[#174735] bg-cover bg-center px-6 pb-16 pt-14 text-center min-[600px]:rounded-t-[25px]"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(10,30,21,0.72), rgba(23,71,53,0.92)), url('${import.meta.env.BASE_URL}community-banner.webp')`,
          }}
        >
          <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-white/15 text-[26px] text-[#E9D6AD] backdrop-blur">
            <i className="fa-solid fa-cross" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-[38px] font-semibold leading-[1.1] text-[#FFFCF5]">
            Hope &amp; Heaven
          </h1>
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[3px] text-[#E9D6AD]">
            By Asher
          </p>
          <div className="mx-auto my-4 h-[2px] w-[34px] rounded-full bg-[#D8AD55]" />
          <p className="font-serif text-[19px] italic text-white/95">
            You are never alone.
          </p>
        </section>

        {/* Form card */}
        <section className="relative -mt-8 px-5">
          <div className="rounded-[26px] border border-[#EAE3D5] bg-[#FFFCF5] p-6 shadow-[0_14px_30px_-18px_rgba(23,71,53,0.45)]">
            <h2 className="text-center font-serif text-[22px] font-semibold text-[#174735]">
              {signup ? "Create your account" : "Welcome home"}
            </h2>
            <p className="mt-1 text-center text-[13px] text-[#68675F]">
              {signup ? "Begin your journey with God." : "Continue your journey with God."}
            </p>

            <form onSubmit={handleEmailSubmit} className="mt-5 space-y-3">
              {signup && (
                <input
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  aria-label="Your name"
                  maxLength={60}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={input}
                />
              )}
              <input
                type="email"
                required
                autoComplete="email"
                placeholder="Email"
                aria-label="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={input}
              />
              <input
                type="password"
                required
                autoComplete={signup ? "new-password" : "current-password"}
                placeholder={signup ? "Password (8+ characters)" : "Password"}
                aria-label="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className={input}
              />

              <button
                type="submit"
                disabled={loading}
                className="h-12 w-full rounded-full bg-[#174735] text-[14px] font-semibold !text-white active:scale-[0.98] disabled:opacity-60"
              >
                {loading ? "Please wait..." : signup ? "Create account" : "Sign in"}
              </button>
            </form>

            <p role="status" className="mt-3 min-h-[18px] text-center text-[12.5px] text-[#9A3B2E]">
              {message}
            </p>

            <button
              type="button"
              onClick={() => {
                setMode(signup ? "signin" : "signup");
                setMessage("");
              }}
              className="mt-1 block w-full bg-transparent text-center text-[13px] font-semibold !text-[#174735]"
            >
              {signup ? "Already have an account? Sign in" : "New here? Create an account"}
            </button>

            <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-[2px] text-[#9B9686]">
              <span className="h-px flex-1 bg-[#EAE3D5]" />
              or
              <span className="h-px flex-1 bg-[#EAE3D5]" />
            </div>

            <div id="google-button" className="flex min-h-10 justify-center" />

            <p className="mt-5 text-center text-xs leading-relaxed text-[#68675F]">
              By continuing you accept our{" "}
              <a href="#/terms" className="underline">Terms</a> and{" "}
              <a href="#/privacy" className="underline">Privacy Policy</a>.
            </p>
          </div>
        </section>
      </main>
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
    const go = { onNavigate: handleNavigate };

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
          return (
            <BibleVersePage
              key={params.q}
              feeling={feeling}
              situation={situation}
              questionId={Number(params.q)}
              user={user}
              {...go}
            />
          );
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
        return <ProfilePage user={user} onLogout={handleLogout} {...go} />;
      case "notifications":
        return <NotificationsPage {...go} />;
      case "community":
        return <CommunityPage {...go} />;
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

    // Unknown or incomplete address.
    return user ? <HomePage user={user} {...go} /> : <ExplorePage {...go} />;
  };

  return (
    <>
      {renderPage()}

      {showSplash && <SplashScreen onComplete={hideSplash} />}
    </>
  );
}

export default App;
