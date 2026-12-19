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

            localStorage.setItem("access", data.access);
            localStorage.setItem("refresh", data.refresh);
            localStorage.setItem("user", JSON.stringify(data.user));

            setUser(data.user);
            setMessage("");
            // Stay on the page they were on; leave the login page itself.
            if (fromHash(window.location.hash).page === "login") {
              window.history.replaceState(null, "", "#/home");
              setRoute(fromHash("#/home"));
            }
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
  }, [showLogin]);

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

  // Google sign-in screen
  const renderLogin = () => (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F2E8] px-5">
      <div className="w-full max-w-[380px] rounded-3xl border border-[#EAE3D5] bg-[#FFFCF5] p-8 text-center shadow-sm">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E6EEE7]">
          <i className="fa-solid fa-cross text-2xl text-[#174735]" />
        </div>

        <h1 className="font-serif text-4xl font-bold text-[#174735]">
          Hope &amp; Heaven
        </h1>
        <p className="mt-1 text-[12px] font-semibold uppercase tracking-[3px] text-[#836526]">
          By Asher
        </p>

        <p className="mt-2 text-sm text-[#68675F]">
          You are never alone.
        </p>

        <div className="my-8">
          <p className="font-serif text-xl text-[#1D211D]">
            Welcome home.
          </p>

          <p className="mt-2 text-sm text-[#68675F]">
            Continue your journey with God.
          </p>
        </div>

        <div
          id="google-button"
          className="flex min-h-10 justify-center"
        />

        <p role="status" className="mt-4 text-xs text-[#68675F]">
          {loading ? "Please wait..." : message}
        </p>

        <button
          type="button"
          onClick={() => handleNavigate("explore")}
          className="mt-3 bg-transparent text-[13px] font-semibold underline !text-[#174735]"
        >
          Read without signing in
        </button>

        <p className="mt-5 text-xs leading-relaxed text-[#68675F]">
          By signing in you accept our{" "}
          <a href="#/terms" className="underline">Terms</a> and{" "}
          <a href="#/privacy" className="underline">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );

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
