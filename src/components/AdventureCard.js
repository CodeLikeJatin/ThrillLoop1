import { h } from "../utils/h.js";

export function AdventureCard({ adventure, onLearnMore, onExperience, onWatchRealPov }) {
  return h(
    "article",
    {
      className: "glass-card adventure-card",
      onClick: () => onLearnMore(adventure)
    },
    h(
      "div",
      { className: "card-preview" },
      h("video", {
        src: adventure.videoSrc,
        autoPlay: true,
        loop: true,
        muted: true,
        playsInline: true,
        onTimeUpdate: (e) => {
          if (adventure.clipMaxSeconds && e.currentTarget.currentTime >= adventure.clipMaxSeconds) {
            e.currentTarget.currentTime = 0;
          }
        },
        style: { width: "100%", height: "100%", objectFit: "cover", display: "block" }
      }),
      h(
        "div",
        { className: "card-badge-row" },
        h("span", { className: "pill-dark" }, adventure.difficulty),
        h("span", { className: "pill-thrill" }, `Thrill ${adventure.thrillRating}/10`)
      )
    ),
    h(
      "div",
      { className: "card-body" },
      h("h3", { className: "card-title" }, adventure.name),
      h("p", { className: "card-desc" }, adventure.shortDesc),
      h(
        "div",
        { className: "card-meta" },
        h("span", null, adventure.difficulty),
        h("span", null, adventure.duration.split("·")[0].trim())
      ),
      h(
        "div",
        { className: "card-actions", onClick: (e) => e.stopPropagation() },
        h(
          "button",
          {
            className: "btn-secondary btn-sm",
            onClick: () => onLearnMore(adventure)
          },
          "Learn More"
        ),
        h(
          "button",
          {
            className: "btn-primary btn-sm",
            onClick: () => onExperience(adventure)
          },
          "Experience Now"
        )
      ),
      onWatchRealPov &&
        h(
          "button",
          {
            className: "btn-secondary btn-sm",
            onClick: (e) => {
              e.stopPropagation();
              onWatchRealPov(adventure);
            },
            style: { width: "100%", marginTop: "8px", borderColor: "rgba(255, 118, 43, 0.4)" }
          },
          "🎥 Watch Real-Life POV (Fullscreen)"
        )
    )
  );
}
