/**
 * Everything adjustable about the hero terrain. Lengths are in "field units":
 * one unit is the square root of the hero's area, so a phone and an ultrawide
 * show about the same amount of land. Try changes live at /dev/terrain.html
 * (`npm run dev`), then copy them here.
 */
export const terrain = {
  // Landform
  seed: 58,
  scale: 2.2, // base frequency: higher shows more, smaller formations
  octaves: 4,
  lacunarity: 2.03, // frequency step between octaves
  persistence: 0.2, // amplitude step between octaves
  amplitude: 1, // elevation range; also how many contours a slope crosses
  ridge: 0.4, // 0 = rolling, 1 = sharp ridgelines
  warp: 0.45, // how far the land is folded by the domain warp

  // Contours: the edges of layers cut into the land
  contours: 36, // layers across the elevation range
  edgeWidth: 0.6, // CSS px, from the middle of an edge to its side
  edgeDepth: 0, // how sharply an edge turns toward or away from the light
  edgeLight: 3.6, // brightness of the edge itself
  shadow: 0, // shade each layer casts on the one below

  // Light
  lightAngle: 128, // degrees anticlockwise from the right; 90 is straight above
  lightHeight: 0.75, // lower rakes across the surface and deepens relief
  relief: 0, // shading of the slopes; 0 keeps the map flat
  exposure: 0.45, // brightness of the lit part
  paper: 0, // 1 draws the light theme: pale relief on the light page
  curve: 1, // the black that sweeps from the top right to the bottom left
  curveSoftness: 1, // width of its edge

  // Film grain, drawn with the light rather than laid on top
  grain: 0.5,

  // Atmosphere
  haze: 0.3,
  hazeSpeed: 1,

  // Motion
  speed: 1,
  pointer: 1,
};

/** Phones: one octave less and a smaller canvas. */
export const light = { octaves: 3 };

/** Canvas limits. 5 megapixels is a 3440 x 1440 display at full sharpness. */
export const limits = {
  full: { ratio: 2, pixels: 5_000_000 },
  light: { ratio: 1.75, pixels: 1_100_000 },
};
