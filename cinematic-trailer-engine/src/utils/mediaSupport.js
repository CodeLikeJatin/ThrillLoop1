/**
 * Detect supported MediaRecorder MIME types, preferring MP4 where supported
 * and falling back to WebM.
 */
export function getSupportedRecordingFormat() {
  if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") {
    return { mimeType: "", extension: "webm", supported: false };
  }

  const candidates = [
    { mimeType: "video/mp4;codecs=avc1.42E01E,mp4a.40.2", extension: "mp4" },
    { mimeType: "video/mp4", extension: "mp4" },
    { mimeType: "video/webm;codecs=vp9,opus", extension: "webm" },
    { mimeType: "video/webm;codecs=vp8,opus", extension: "webm" },
    { mimeType: "video/webm", extension: "webm" }
  ];

  for (const item of candidates) {
    if (MediaRecorder.isTypeSupported(item.mimeType)) {
      return { ...item, supported: true };
    }
  }

  return { mimeType: "", extension: "webm", supported: true };
}

/**
 * Check if HTML5 Canvas captureStream is available.
 */
export function supportsCanvasCapture(canvas) {
  return Boolean(canvas && typeof canvas.captureStream === "function" && typeof MediaRecorder !== "undefined");
}
