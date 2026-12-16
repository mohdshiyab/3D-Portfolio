import * as T from "three";
// Keep the stage, printed film and dot compositor in the same display space,
// both on the main framebuffer and when drawing to the two intermediate targets.
export function surface(options, basic = false) {
  const m = basic
    ? new T.MeshBasicMaterial(options)
    : new T.MeshStandardMaterial(options);
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <colorspace_fragment>",
      "gl_FragColor=sRGBTransferOETF(gl_FragColor);",
    );
  };
  return m;
}
