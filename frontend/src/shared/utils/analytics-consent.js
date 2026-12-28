import { useEffect, useState } from "react";

const STORAGE_KEY = "myportfolio-analytics-consent";
const CHANGE_EVENT = "portfolio:analytics-consent-change";

export function getAnalyticsConsent() {
  if (typeof window === "undefined") return "unknown";
  try {
    const choice = window.localStorage.getItem(STORAGE_KEY);
    return choice === "accepted" || choice === "rejected" ? choice : "unknown";
  } catch {
    return "unknown";
  }
}

export function setAnalyticsConsent(choice) {
  if (choice !== "accepted" && choice !== "rejected") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function clearAnalyticsConsent() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useAnalyticsConsent() {
  const [choice, setChoice] = useState(getAnalyticsConsent);
  useEffect(() => {
    const refresh = () => setChoice(getAnalyticsConsent());
    window.addEventListener(CHANGE_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(CHANGE_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return choice;
}
