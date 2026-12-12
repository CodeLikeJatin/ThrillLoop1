/**
 * Resolve dynamic template tokens in script lines, dialogue, and meme captions.
 * Supported tokens: {projectName}, {title}, {theme}, {callToAction}, {cast}, {member0}, {member1}, ...
 */
export function interpolateLine(template, context) {
  if (!template) return "";
  const {
    projectName = "Project",
    title = "The Trailer",
    themeName = "Feature",
    callToAction = "Watch Now",
    characters = []
  } = context;

  let out = String(template)
    .replace(/\{projectName\}/g, projectName)
    .replace(/\{title\}/g, title)
    .replace(/\{theme\}/g, themeName)
    .replace(/\{callToAction\}/g, callToAction)
    .replace(/\{cast\}/g, characters.map((c) => c.name).join(", ") || "The Crew");

  out = out.replace(/\{member(\d+)\}/g, (_, idxStr) => {
    const idx = Number(idxStr);
    const char = characters[idx % Math.max(1, characters.length)];
    return char ? char.name : "You";
  });

  return out;
}

/**
 * Build default 15-second configurable script if caller does not supply one.
 */
export function resolveScript(customScript, totalDuration = 15) {
  if (Array.isArray(customScript) && customScript.length > 0) {
    return customScript;
  }

  const scale = totalDuration / 15;
  return [
    {
      id: "intro",
      label: "Cold Open",
      start: 0,
      end: 3 * scale,
      headline: "{projectName} PRESENTS",
      subline: "{title}",
      dialogue: "One crew. Fifteen seconds. Zero chill.",
      memeCaption: "POV: {member0} said 'trust me, it'll be fun'",
      transition: "fade"
    },
    {
      id: "squad",
      label: "Meet the Cast",
      start: 3 * scale,
      end: 6 * scale,
      headline: "STARRING THE CREW",
      subline: "{cast}",
      dialogue: "{member0}: Everyone locked in?",
      memeCaption: "Me & the squad pretending we aren't terrified",
      transition: "slide"
    },
    {
      id: "action",
      label: "Full Send",
      start: 6 * scale,
      end: 10.5 * scale,
      headline: "{theme}",
      subline: "FIRST-PERSON POV",
      dialogue: "{member1}: NO TURNING BACK NOW!!",
      memeCaption: "Core memory unlocked in 3... 2... 1...",
      transition: "zoom"
    },
    {
      id: "climax",
      label: "Peak Moment",
      start: 10.5 * scale,
      end: 13 * scale,
      headline: "PURE ADRENALINE",
      subline: "SLOW-MOTION PEAK",
      dialogue: "{member0}: THAT WAS UNREAL!!",
      memeCaption: "Expectation: calm. Reality: screaming at 100%",
      transition: "flash",
      slowMotion: true
    },
    {
      id: "outro",
      label: "Finale",
      start: 13 * scale,
      end: 15 * scale,
      headline: "{title}",
      subline: "{cast}",
      dialogue: "{callToAction}",
      memeCaption: "{projectName} · Replay the loop",
      transition: "fade"
    }
  ];
}
