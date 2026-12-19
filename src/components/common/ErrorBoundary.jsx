import { Component } from "react";

// Shows a way out instead of a white page if something crashes.
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F7F2E8] px-6 text-center">
        <h1 className="font-serif text-2xl text-[#174735]">Something went wrong.</h1>
        <p className="text-sm text-[#68675F]">Please reload the app.</p>
        <button
          type="button"
          onClick={() => {
            window.location.hash = "";
            window.location.reload();
          }}
          className="rounded-full bg-[#174735] px-6 py-3 text-sm font-semibold !text-white"
        >
          Reload
        </button>
      </main>
    );
  }
}
