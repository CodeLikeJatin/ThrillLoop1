import { getSupportedRecordingFormat, supportsCanvasCapture } from "../utils/mediaSupport.js";

/**
 * Record the composited trailer canvas into a downloadable MP4 (where supported)
 * or WebM fallback file.
 */
export class TrailerExportEngine {
  constructor() {
    this.recorder = null;
    this.chunks = [];
    this.format = getSupportedRecordingFormat();
  }

  isSupported(canvas) {
    return supportsCanvasCapture(canvas) && this.format.supported;
  }

  start(canvas, fps = 30) {
    if (!this.isSupported(canvas)) {
      throw new Error("Canvas recording is not supported in this browser.");
    }
    this.chunks = [];
    const stream = canvas.captureStream(fps);
    const options = this.format.mimeType ? { mimeType: this.format.mimeType } : undefined;
    this.recorder = new MediaRecorder(stream, options);
    this.recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    };
    this.recorder.start(250);
  }

  stop(filenameBase = "cinematic-trailer") {
    return new Promise((resolve, reject) => {
      if (!this.recorder || this.recorder.state === "inactive") {
        reject(new Error("No active recording to stop."));
        return;
      }
      this.recorder.onstop = () => {
        const type = this.format.mimeType || "video/webm";
        const blob = new Blob(this.chunks, { type });
        const url = URL.createObjectURL(blob);
        const filename = `${filenameBase}.${this.format.extension}`;
        resolve({ blob, url, filename, mimeType: type, extension: this.format.extension });
      };
      this.recorder.stop();
    });
  }
}
