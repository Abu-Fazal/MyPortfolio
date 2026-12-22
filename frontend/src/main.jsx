import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app/App.jsx";
import "./assets/styles/tailwind.css";

class RootErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-background p-space-6">
          <div className="flex max-w-md flex-col items-start gap-space-3 rounded-lg border border-border bg-surface-container-lowest p-space-6 shadow-mono-2">
            <p className="text-body-lg font-semibold text-mono-coal-500 dark:text-white">
              Something went wrong
            </p>
            <p className="text-body-sm text-mono-grey-500 dark:text-mono-grey-300">
              The app could not render this screen. Reload to try again.
            </p>
            <button
              type="button"
              className="inline-flex items-center rounded bg-primary px-space-3 py-space-2 text-body-sm font-medium text-on-primary"
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </React.StrictMode>
);

window.__PORTFOLIO_MOUNTED__ = true;
