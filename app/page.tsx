"use client";

import { useSyncExternalStore } from "react";
import OnboardingScreen from "./screens/OnboardingScreen";
import Dashboard from "./screens/Dashboard";

const STORAGE_KEY = "osrs_username";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function useOsrsUsername() {
  return useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(STORAGE_KEY),
    () => null, // server snapshot — always null during SSR
  );
}

export default function Home() {
  const username = useOsrsUsername();

  // null during SSR / before hydration → show nothing to avoid flash
  if (username === undefined) return null;

  if (!username) {
    return (
      <OnboardingScreen
        onComplete={(name) => {
          localStorage.setItem(STORAGE_KEY, name);
          // Dispatch a storage event so useSyncExternalStore picks up the change
          window.dispatchEvent(
            new StorageEvent("storage", { key: STORAGE_KEY }),
          );
        }}
      />
    );
  }

  return (
    <Dashboard
      username={username}
      onReset={() => {
        localStorage.removeItem(STORAGE_KEY);
        window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY }));
      }}
    />
  );
}
