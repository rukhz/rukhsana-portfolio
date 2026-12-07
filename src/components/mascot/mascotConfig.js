export const MASCOT_STATES = {
  IDLE: "idle",
  ENTRANCE: "entrance",
  WAVE: "wave",
  JUMP: "jump",
  PEEK: "peek",
  CURIOUS: "curious",
  CELEBRATE: "celebrate",
  SIT: "sit",
  GOODBYE: "goodbye",
};

// Detects an optional Blender-exported GLB without triggering 404 console errors when absent.
const glbModules = import.meta.glob("../../assets/models/blob-mascot.glb", {
  eager: true,
  import: "default",
});

export const BLOB_GLB_URL =
  glbModules["../../assets/models/blob-mascot.glb"] || null;

export function supportsWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
