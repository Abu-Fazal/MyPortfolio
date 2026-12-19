import React, { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "../../shared/utils/helmet.js";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { SushiStateCard } from "../../design-system/molecules/index.js";
import { useThemeStore } from "../../shared/store/index.js";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
});

/**
 * Top-level React Error Boundary catching unhandled UI render errors safely.
 */
export class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReload = () => {
    this.setState({ hasError: false });
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-white p-sushi-loose dark:bg-sushi-coal-500">
          <SushiStateCard
            state="error"
            title="Something went wrong"
            description="An unexpected interface error occurred. Please reload to continue."
            actionLabel="Reload Page"
            onAction={this.handleReload}
          />
        </div>
      );
    }

    return this.props.children;
  }
}

function ThemeInitializer() {
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return null;
}

/**
 * Root application providers wrapping Helmet SEO, TanStack Query, Theme sync, Toast, and ErrorBoundary.
 */
export function AppProviders({ children }) {
  const theme = useThemeStore((state) => state.theme);

  return (
    <AppErrorBoundary>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeInitializer />
          {children}
          <ToastContainer
            position="bottom-right"
            theme={theme === "dark" ? "dark" : "light"}
            autoClose={4000}
            hideProgressBar={false}
          />
        </QueryClientProvider>
      </HelmetProvider>
    </AppErrorBoundary>
  );
}
