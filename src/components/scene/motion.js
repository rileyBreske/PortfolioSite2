import { useSyncExternalStore } from "react";

/**
 * The switch for the site's continuous background motion (the hero terrain).
 * Motion runs unless the visitor paused it or their system asks for less.
 */
const KEY = "rb-motion";
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
const listeners = new Set();

let paused = false;
try {
  paused = localStorage.getItem(KEY) === "paused";
} catch {
  // Storage blocked: start with motion on.
}

const notify = () => listeners.forEach((fn) => fn());
reduce.addEventListener("change", notify);

export const motionAllowed = () => !paused && !reduce.matches;

/** Calls `fn` whenever motion is paused, resumed or the system setting changes. */
export function onMotionChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setPaused(next) {
  paused = next;
  try {
    localStorage.setItem(KEY, next ? "paused" : "on");
  } catch {
    // The choice lasts for this page only.
  }
  notify();
}

export function useMotion() {
  return {
    paused: useSyncExternalStore(onMotionChange, () => paused),
    reduced: useSyncExternalStore(onMotionChange, () => reduce.matches),
  };
}
