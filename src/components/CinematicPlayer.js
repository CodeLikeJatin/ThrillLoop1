import { h } from "../utils/h.js";
import { TrailerPlayer } from "../../cinematic-trailer-engine/src/index.js";

export function CinematicPlayer({ adventure, squadName, members }) {
  return h(TrailerPlayer, {
    projectName: "THRILLLOOP",
    title: `${squadName}: ${adventure.name}`,
    callToAction: "Choose the Thrill. Live the Loop.",
    duration: 15,
    showOverlays: false,
    showScenePills: false,
    members,
    selectedTheme: {
      name: adventure.name,
      accentColor: "#86AF99",
      backgroundColor: "#171B1B",
      textColor: "#E8E5DF"
    },
    videoClips: adventure.trailerClips || [
      {
        src: adventure.trailerVideoSrc || adventure.videoSrc,
        trimStart: adventure.trailerTrimStart || 0,
        trimEnd: (adventure.trailerTrimStart || 0) + 15
      }
    ],
    music: adventure.audioSrc,
    soundEffects: {
      transition: "./assets/audio/sfx-transition.wav",
      climax: "./assets/audio/sfx-thrill.wav"
    }
  });
}
