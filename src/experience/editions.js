import * as T from "three";
// All 9 project covers are clean standalone 16:9 artwork, so keep the overlay
// plate transparent instead of drawing bars or titles over the images.
export function createEditions() {
  const blank = new T.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1);
  blank.needsUpdate = true;
  return { draw: () => blank, dispose: () => blank.dispose() };
}
