import { motionAllowed } from "../scene/motion";

const GLYPHS = "ABCDEFGHKLMNPRSTUVWXYZabcdefhkmnoprstuvwxyz0123456789#$%&*+=?/<>[]{}";
const RUN = 7; // unsettled characters ahead of the settled text
const SPEED = 42; // characters settled per second
const LONGEST = 1.1; // seconds; longer lines speed up to fit
const FLICKER = 55; // ms between changes of the random characters
const STAGGER = 75; // ms between lines that arrive together

const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/** Marks where the browser broke `real` into lines, as a list of text positions. */
function lineBreaks(real) {
  const walker = document.createTreeWalker(real, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const breaks = new Set();
  let start = 0;
  let bottom = null;
  while (walker.nextNode()) {
    const { data } = walker.currentNode;
    for (const { index, 0: word } of data.matchAll(/\S+/g)) {
      range.setStart(walker.currentNode, index);
      range.setEnd(walker.currentNode, index + word.length);
      const box = range.getBoundingClientRect();
      if (bottom !== null && box.top >= bottom - 2) breaks.add(start + index - 1);
      bottom = box.bottom;
    }
    start += data.length;
  }
  return breaks;
}

/** Splits every piece of text in `root` into settled, scrambled and still-hidden parts. */
function split(root, breaks) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  let start = 0;
  return nodes.map((node) => {
    // Fixed line breaks: random characters are wider or narrower than the real ones.
    const text = [...node.data].map((c, i) => (breaks.has(start + i) ? "\n" : c)).join("");
    const parts = ["", "live", "rest"].map((name) => {
      const part = document.createElement("span");
      if (name) part.dataset.decode = name;
      return part;
    });
    node.replaceWith(...parts);
    const piece = { text, start, parts };
    start += text.length;
    return piece;
  });
}

/**
 * Resolves the text in `real` out of random characters. A copy is animated on
 * top while the real text keeps its place, so nothing moves and screen readers
 * only ever meet the real words. Returns a function that ends it early.
 */
function play(host, real) {
  const copy = real.cloneNode(true);
  copy.dataset.decode = "copy";
  copy.setAttribute("aria-hidden", "true");
  copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  const pieces = split(copy, lineBreaks(real));
  const length = pieces.reduce((sum, p) => sum + p.text.length, 0);
  const speed = Math.max(SPEED, (length + RUN) / LONGEST);
  let noise = [];
  let changed = -Infinity;
  let began = 0;
  let frame = 0;

  const end = () => {
    cancelAnimationFrame(frame);
    copy.remove();
    delete host.dataset.decode;
  };

  const tick = (now) => {
    began ||= now;
    const settled = Math.floor(((now - began) / 1000) * speed) - RUN;
    if (settled >= length) return end();
    if (now - changed > FLICKER) {
      changed = now;
      noise = Array.from({ length: RUN }, glyph);
    }
    for (const { text, start, parts } of pieces) {
      const a = Math.min(Math.max(settled - start, 0), text.length);
      const b = Math.min(Math.max(settled + RUN - start, 0), text.length);
      parts[0].textContent = text.slice(0, a);
      // Spaces stay spaces, so words keep their shape.
      parts[1].textContent = [...text.slice(a, b)].map((c, i) => (c.trim() ? noise[i % RUN] : c)).join("");
      parts[2].textContent = text.slice(b);
    }
    frame = requestAnimationFrame(tick);
  };

  host.append(copy);
  host.dataset.decode = "playing";
  frame = requestAnimationFrame(tick);
  return end;
}

const waiting = new Map();
let observer = null;

/** Lines that arrive together start one after another, in reading order. */
function arrive(entries) {
  entries
    .filter((entry) => entry.isIntersecting)
    .forEach((entry, i) => {
      observer.unobserve(entry.target);
      const start = waiting.get(entry.target);
      waiting.delete(entry.target);
      start?.(Math.min(i, 10) * STAGGER);
    });
}

/**
 * Hides `host` until it scrolls into view, then decodes it once. Does nothing
 * when motion is paused or reduced. Returns a cleanup function.
 */
export function decodeOnArrival(host, real) {
  if (!("IntersectionObserver" in window) || !motionAllowed()) return () => {};
  observer ??= new IntersectionObserver(arrive, { rootMargin: "0px 0px -7% 0px" });
  let timer = 0;
  let end = null;
  host.dataset.decode = "pending";
  waiting.set(host, (delay) => {
    timer = setTimeout(() => (end = play(host, real)), delay);
  });
  observer.observe(host);
  return () => {
    clearTimeout(timer);
    observer.unobserve(host);
    waiting.delete(host);
    end?.();
    delete host.dataset.decode;
  };
}
