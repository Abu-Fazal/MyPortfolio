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
        <div className="flex min-h-screen items-center justify-center bg-white p-sushi-loose dark:bg-sushi-coal-500">
          <div className="flex max-w-md flex-col items-start gap-sushi-base rounded-lg border border-sushi-red-500 bg-white p-sushi-loose shadow-sushi-2 dark:border-sushi-red-400 dark:bg-sushi-coal-600">
            <p className="text-sushi-400 font-sushi-semibold text-sushi-coal-500 dark:text-white">
              Something went wrong
            </p>
            <p className="text-sushi-200 text-sushi-grey-500 dark:text-sushi-grey-300">
              The app could not render this screen. Reload to try again.
            </p>
            <button
              type="button"
              className="inline-flex items-center rounded bg-sushi-red-500 px-sushi-base py-sushi-small text-sushi-200 font-sushi-medium text-white"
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
