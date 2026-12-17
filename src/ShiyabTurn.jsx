import React, { useLayoutEffect, useRef } from "react";
import { z } from "./experience/control";
// Adaptation of the supplied GSAP player. The controller owns one shared progress
// value. Keep the last decoded picture on screen while the next frame is loading.
const file = (n) => "/shiyab/turn" + String(n + 1).padStart(2, "0") + ".webp";
export default function ShiyabTurn() {
  const photo = useRef(null);
  useLayoutEffect(() => {
    const canvas = photo.current,
      c = canvas.getContext("2d", { alpha: false });
    const cache = new Map();
    let requested = -1,
      shown = -1,
      live = true;
    function paint(i, im) {
      if (!live || requested !== i || shown === i) return;
      c.drawImage(im, 0, 0, 620, 620);
      shown = i;
      canvas.dataset.frame = i + 1;
    }
    function preload(i) {
      if (i < 0 || i > 60) return;
      if (cache.has(i)) {
        const im = cache.get(i);
        if (im.complete && im.naturalWidth) paint(i, im);
        return;
      }
      const im = new Image();
      im.decoding = "async";
      im.src = window.previewAssets?.[file(i)] || file(i);
      cache.set(i, im);
      im.decode()
        .then(() => paint(i, im))
        .catch(() => {
          cache.delete(i);
        });
    }
    function render(p) {
      const i = Math.round(p * 60);
      if (i === requested) return;
      const dir = i > requested ? 1 : -1;
      requested = i;
      preload(i);
      for (let d = 1; d <= 8; d++) {
        preload(i + dir * d);
        if (d <= 4) preload(i - dir * d);
      }
      for (const key of cache.keys())
        if (Math.abs(key - i) > 10) cache.delete(key);
    }
    z.frame = render;
    render(z.about);
    return () => {
      live = false;
      cache.clear();
      z.frame = null;
    };
  }, []);
  return (
    <canvas
      width="620"
      height="620"
      className="turn"
      ref={photo}
      role="img"
      aria-label="Shiyab in sunglasses, turning from front to right profile"
    />
  );
}
