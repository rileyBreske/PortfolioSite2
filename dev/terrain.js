// Live controls for the hero terrain. Not part of the build: vite.config.js
// lists the pages that ship, and this isn't one. Any setting can also go in the
// address, e.g. /dev/terrain.html?seed=12&t=40&bare (t = seconds, frozen).
import { terrain } from "../src/components/scene/terrain/config";
import { createTerrain, toField } from "../src/components/scene/terrain/renderer";

const ranges = {
  seed: [1, 200, 1],
  scale: [0.5, 5],
  lacunarity: [1.5, 3],
  persistence: [0.1, 0.8],
  amplitude: [0.2, 2],
  ridge: [0, 1],
  warp: [0, 1.5],
  contours: [4, 50, 1],
  edgeWidth: [0.4, 4],
  edgeDepth: [0, 3],
  edgeLight: [0, 5],
  shadow: [0, 1],
  lightAngle: [0, 360, 1],
  lightHeight: [0.2, 2],
  relief: [0, 2],
  exposure: [0.5, 3],
  paper: [0, 1, 1],
  curve: [0, 1],
  curveSoftness: [0.2, 2.5],
  grain: [0, 3],
  haze: [0, 1],
  hazeSpeed: [0, 10],
  speed: [0, 20],
  pointer: [0, 4],
};

const query = new URLSearchParams(location.search);
const settings = { ...terrain };
for (const key in settings) if (query.has(key)) settings[key] = Number(query.get(key));

const canvas = document.querySelector("canvas");
const form = document.querySelector("form");
form.hidden = query.has("bare");

for (const [key, [min, max, step = 0.01]] of Object.entries(ranges)) {
  const label = document.createElement("label");
  const input = Object.assign(document.createElement("input"), { type: "range", min, max, step, value: settings[key] });
  const value = document.createElement("output");
  value.textContent = settings[key];
  input.addEventListener("input", () => {
    settings[key] = Number(input.value);
    value.textContent = input.value;
  });
  label.append(key, input, value);
  form.append(label);
}
const copy = Object.assign(document.createElement("button"), { type: "button", textContent: "Copy settings" });
copy.addEventListener("click", () => navigator.clipboard.writeText(JSON.stringify(settings, null, 2)));
form.append(copy);

const view = await createTerrain(canvas, settings);
const resize = () => view.resize(innerWidth, innerHeight, Math.min(devicePixelRatio, 2));
resize();
addEventListener("resize", resize);

const pointer = { x: 0, y: 0, strength: 0 };
addEventListener("pointermove", (e) =>
  Object.assign(pointer, toField(e.clientX, e.clientY, innerWidth, innerHeight), { strength: 1 }),
);

const frozen = query.has("t") ? Number(query.get("t")) : null;
const began = performance.now();
const loop = (now) => {
  view.draw(frozen ?? (now - began) / 1000, pointer);
  document.documentElement.dataset.ready = "";
  requestAnimationFrame(loop);
};
requestAnimationFrame(loop);
