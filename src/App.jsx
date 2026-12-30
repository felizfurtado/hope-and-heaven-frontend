import { useCallback, useEffect, useLayoutEffect, useState } from "react";

import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import SubtopicPage from "./pages/SubtopicPage";
import BlockedPage from "./pages/BlockedPage";
import SavedPage from "./pages/SavedPage";
import QuestionsPage from "./pages/QuestionsPage";
import PageLoader from "./components/layout/PageLoader";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import { apiUrl } from "./services/api";
import { fromHash, toHash } from "./services/routes";
import BibleVersePage from "./pages/BibleVersePage";
import PrayerSentPage from "./pages/PrayerSentPage";
import SaintPage from "./pages/SaintPage";
import JourneysPage from "./pages/JourneysPage";
import AboutPage from "./pages/AboutPage";
import ComfortPage from "./pages/ComfortPage";
import SupportPage from "./pages/SupportPage";
import Shell from "./ui/Shell";
import logo from "./assets/logo3.png";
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
import StatusPage from "./ui/StatusPage";

const GOOGLE_CLIENT_ID =
  "795808189311-jv2367fj8ilv74cmo937ihu0tcgcunem.apps.googleusercontent.com";

// Pages that work without signing in.
const PUBLIC_PAGES = [
  "explore", "subtopics", "questions", "reflection",
  "prayer-help", "privacy", "terms", "about", "support",
  "saint", "journeys", "journey", "journey-day", "comfort", "ai",
];

// Every address the app has. Anything else shows "Page not found".
const PAGES = [
  ...PUBLIC_PAGES,
  "home", "login", "blocked", "saved", "profile", "notifications", "prayer-sent",
  "prayers", "prayer-new", "prayer-mine", "community",
  "stories", "saint-stories", "story", "saint-story", "story-new", "saint-story-new",
  "admin", "admin-user",
  "how", "prayer", "saints", // sections of the public landing page
];

// The browser would otherwise put back the old scroll position on "back".
window.history.scrollRestoration = "manual";

const LOADER_TIME = 1000; // how long the loader stays after a refresh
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
  const [mode, setMode] = useState("signin"); // signin | signup

  // Page loader: each time the page is opened or refreshed, not between screens.
  const [showLoader, setShowLoader] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), LOADER_TIME);
    return () => clearTimeout(timer);
  }, []);

  // "Get started" has been tapped, so show the sign-in screen.
  const [started, setStarted] = useState(false);

  const [route, setRoute] = useState(() => fromHash(window.location.hash));
  const { page: currentPage, params } = route;

  // Every page opens at the top.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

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
      setStarted(true);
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
    if (fromHash(window.location.hash).page === "login") {
      window.history.replaceState(null, "", "#/home");
      setRoute(fromHash("#/home"));
    }
  }, []);

  const notFound = !PAGES.includes(currentPage);

  const showLogin =
    !user && !notFound && (currentPage === "login" || !PUBLIC_PAGES.includes(currentPage));

  // Before sign-in: the public home page first, unless someone asked to sign in.
  const showWelcome = showLogin && currentPage !== "login" && !started;

  // Google authentication
  useEffect(() => {
    if (!showLogin || showWelcome) return;

    let timer;

    const initializeGoogle = () => {
      if (!window.google) return false;

      const buttonContainer = document.getElementById("google-button");
      if (!buttonContainer) return false;

      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,

        callback: async (response) => {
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
          }
        },
      });

      // Google's own button. Google stops at 40px tall, so it is drawn smaller
      // and scaled by 1.3 in CSS to match the Sign in button. Clear the old one.
      buttonContainer.replaceChildren();
      window.google.accounts.id.renderButton(buttonContainer, {
        theme: "outline",
        size: "large",
        text: mode === "signup" ? "signup_with" : "signin_with",
        shape: "pill",
        logo_alignment: "center",
        width: Math.floor(Math.min(buttonContainer.offsetWidth || 325, 520) / 1.3),
      });

      return true;
    };

    timer = setInterval(() => {
      if (initializeGoogle()) {
        clearInterval(timer);
      }
    }, 200);

    return () => clearInterval(timer);
  }, [showLogin, showWelcome, finishLogin, mode]);

  // Email sign-in and sign-up. A failure is thrown so the page can show it.
  const submitAuth = async (path, body) => {
    setMessage("");
    const fail = (userMessage) => Object.assign(new Error(userMessage), { userMessage });
    let result;
    try {
      result = await fetch(apiUrl(path), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } catch {
      throw fail("Can't reach the server. Please try again.");
    }
    const data = await result.json().catch(() => ({}));
    if (!result.ok) {
      throw fail(
        data.error ||
          (result.status === 429 ? "Too many attempts. Please wait a moment." : "Something went wrong. Please try again.")
      );
    }
    finishLogin(data);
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
    setStarted(false);
    setMessage("");
    window.history.replaceState(null, "", "#/home");
    setRoute(fromHash("#/home"));
  };

  // Sign-in screen
  const renderLogin = () => (
    <LoginPage
      logoSrc={logo}
      initialMode={mode === "signup" ? "signup" : "login"}
      onModeChange={(next) => {
        setMode(next === "signup" ? "signup" : "signin");
        setMessage("");
      }}
      onLogin={(body) => submitAuth("auth/login/", body)}
      onSignup={(body) => submitAuth("auth/register/", body)}
      googleButton={<div id="google-button" className="auth-google" />}
      notice={message}
      onBack={() => {
        // Someone who asked to sign in goes back where they were.
        if (currentPage === "login") {
          if (window.history.state?.from) window.history.back();
          else handleNavigate("explore");
        }
        setMessage("");
        setStarted(false);
      }}
      guestUrl="#/explore"
      termsUrl="#/terms"
      privacyUrl="#/privacy"
    />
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
    const go = { onNavigate: handleNavigate, user };

    if (notFound) {
      return <StatusPage user={user} code="404" title="Page not found" text="This page doesn’t exist or has moved." />;
    }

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
          return <BibleVersePage key={params.q} feeling={feeling} topic={situation.title} questionId={Number(params.q)} {...go} />;
        }
        break;
      case "privacy":
      case "terms":
        return <LegalPage kind={currentPage} {...go} />;
      case "prayer-help":
        return <PrayerHelpPage {...go} />;
      case "blocked":
        return <BlockedPage />;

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
      case "journey":
      case "journey-day":
        return <JourneysPage {...go} />;
      case "ai":
        return <StatusPage user={user} icon="heart" title="Talk freely with AI is coming soon" text="This will be for members. We are still building it." />;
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

  // From the public page to the sign-in form, on "log in" or "create account".
  const openSignIn = (next) => {
    setMode(next);
    setMessage("");
    setStarted(true);
    window.scrollTo({ top: 0 });
  };

  // Which tab lights up, and whether the screen is the dark green one.
  const shellPage = showLogin ? "login" : { community: "prayers", login: "home" }[currentPage] || currentPage;

  return (
    <>
      {showWelcome ? (
        // Outside the app frame: this page uses the whole screen, on computers too.
        <LandingPage
          logoSrc={logo}
          onGetStarted={() => openSignIn("signup")}
          onLogin={() => openSignIn("signin")}
          termsUrl="#/terms"
          privacyUrl="#/privacy"
          contactEmail="support@hopeandheaven.com"
        />
      ) : (
        <Shell page={shellPage} dark={showLogin || currentPage === "prayer-sent"}>
          {renderPage()}
        </Shell>
      )}

      {showLoader && <PageLoader logoSrc={logo} delay={0} />}
    </>
  );
}

export default App;
