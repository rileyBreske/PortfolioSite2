"""Writes src/assets/grain-dark.webp and grain-light.webp, the site's film grain.

Needs Python with numpy and opencv-python-headless. Each number in STRENGTH is
how far the grain moves a pixel, on average, in 0-255 levels: higher is
grainier. The tiles are seamless.

Specks are white or black with varying transparency. A black speck hardly shows
on a dark page, nor a white one on a light page, so each tile is weighted for
the background it sits on. That keeps the grain even instead of speckled.
"""

from pathlib import Path

import cv2
import numpy as np

SIZE = 256
STRENGTH = {"dark": 1.7, "light": 1.7}
BACKGROUND = {"dark": 11, "light": 236}

noise = np.random.default_rng(4).normal(0, 1, (SIZE, SIZE)).astype(np.float32)
# A slight blur gives the soft, one-pixel clumps of film rather than TV static.
soft = cv2.GaussianBlur(np.pad(noise, 8, mode="wrap"), (0, 0), 0.5)[8:-8, 8:-8]
soft = np.clip((soft - soft.mean()) / soft.std(), -2.5, 2.5)

for theme, strength in STRENGTH.items():
    level = BACKGROUND[theme]
    alpha = np.where(soft > 0, soft * strength / (255 - level), -soft * strength / level)
    tile = np.zeros((SIZE, SIZE, 4), np.uint8)
    tile[..., :3] = np.where(soft > 0, 255, 0)[..., None]
    tile[..., 3] = np.clip(alpha * 255 + 0.5, 0, 255)
    path = Path(__file__).parent.parent / f"src/assets/grain-{theme}.webp"
    cv2.imwrite(str(path), tile, [cv2.IMWRITE_WEBP_QUALITY, 101])
