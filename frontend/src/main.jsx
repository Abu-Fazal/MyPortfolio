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
        <div className="flex min-h-screen items-center justify-center bg-white p-mono-loose dark:bg-mono-coal-500">
          <div className="flex max-w-md flex-col items-start gap-mono-base rounded-lg border border-mono-coal-500 bg-white p-mono-loose shadow-mono-2 dark:border-mono-coal-400 dark:bg-mono-coal-600">
            <p className="text-mono-400 font-mono-semibold text-mono-coal-500 dark:text-white">
              Something went wrong
            </p>
            <p className="text-mono-200 text-mono-grey-500 dark:text-mono-grey-300">
              The app could not render this screen. Reload to try again.
            </p>
            <button
              type="button"
              className="inline-flex items-center rounded bg-mono-coal-500 px-mono-base py-mono-small text-mono-200 font-mono-medium text-white"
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
