"use client";
import { useSyncExternalStore } from "react";

const never = () => () => {};

/** False on the server and during hydration, true afterwards. */
export const useMounted = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );

const query = "(prefers-reduced-motion: reduce)";
const watchMotion = (notify: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};

/** True when the visitor has asked their device for less motion. */
export const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(query).matches,
    () => false,
  );

const everyTenSeconds = (notify: () => void) => {
  const timer = setInterval(notify, 10_000);
  return () => clearInterval(timer);
};

/** Minutes since 1970, or null on the server, so server and browser markup always match. */
export const useCurrentMinute = () =>
  useSyncExternalStore(
    everyTenSeconds,
    () => Math.floor(Date.now() / 60_000),
    () => null,
  );
