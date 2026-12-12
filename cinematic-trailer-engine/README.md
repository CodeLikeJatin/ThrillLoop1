# Cinematic Trailer Engine

A reusable, zero-dependency React module for generating personalized 15-second (or custom-duration) cinematic trailers with real video clip sequencing, dynamic character roles, dialogue and meme captions, synchronized audio, and downloadable MP4/WebM export.

## Structure

- `src/components/TrailerPlayer.js` — Master-clock player, canvas compositor, audio sync, and export orchestration
- `src/components/TrailerPreview.js` — 16:9 composited `<video>` + `<canvas>` viewport
- `src/components/TrailerControls.js` — Timeline, scene pills, play/pause/restart, volume, fullscreen, and export controls
- `src/engines/characterEngine.js` — Dynamic character names and roles
- `src/engines/scriptEngine.js` — Configurable scripts and token interpolation (`{projectName}`, `{title}`, `{theme}`, `{cast}`, `{member0}`, ...)
- `src/engines/sceneEngine.js` — Timeline scene lookup and transition progress
- `src/engines/videoEngine.js` — Clip sequencing, trimming, and canvas frame rendering
- `src/engines/audioEngine.js` — HTML5 Audio music + SFX synchronization
- `src/engines/exportEngine.js` — `MediaRecorder` export (MP4 where supported, WebM fallback)
- `src/utils/timing.js` & `src/utils/mediaSupport.js` — Clamping, formatting, and MIME-type detection

## Usage

```js
import { TrailerPlayer } from "./cinematic-trailer-engine/src/index.js";

<TrailerPlayer
  projectName="MyApp"
  title="Weekend Escape"
  callToAction="Book Your Spot"
  duration={15}
  selectedTheme={{ name: "Mountain Rush", accentColor: "#FF762B", backgroundColor: "#0B0D14" }}
  members={[{ name: "Aarav", role: "Lead" }, { name: "Riya", role: "Navigator" }]}
  videoClips={[{ src: "/clips/intro.mp4", trimStart: 0, trimEnd: 15 }]}
  music="/audio/theme.wav"
  soundEffects={{ transition: "/audio/whoosh.wav", climax: "/audio/impact.wav" }}
/>
```
