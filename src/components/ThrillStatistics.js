import { h } from "../utils/h.js";

export function ThrillStatistics({ stats }) {
  const bars = [
    { label: "Thrill Rating", value: stats.thrillRating },
    { label: "Adrenaline Factor", value: stats.adrenalineFactor },
    { label: "Fear Factor", value: stats.fearFactor }
  ];

  return h(
    "div",
    null,
    h(
      "div",
      { className: "disclaimer-banner" },
      "Illustrative Experience Ratings: These scores reflect simulated virtual thrill intensity and general perceptions—not certified real-world safety ratings."
    ),
    h(
      "div",
      { className: "info-grid-2" },
      h(
        "div",
        { className: "glass-card info-box" },
        h("h4", null, "Experience Intensity Metrics"),
        bars.map((b) =>
          h(
            "div",
            { className: "stat-bar-row", key: b.label },
            h(
              "div",
              { className: "stat-bar-head" },
              h("span", null, b.label),
              h("span", { style: { color: "#86AF99", fontWeight: 700 } }, `${b.value} / 10`)
            ),
            h(
              "div",
              { className: "stat-track" },
              h("div", {
                className: "stat-fill",
                style: { width: `${(b.value / 10) * 100}%` }
              })
            )
          )
        )
      ),
      h(
        "div",
        { className: "glass-card info-box" },
        h("h4", null, "Adventure Profile"),
        h(
          "ul",
          null,
          h("li", null, h("strong", null, "Difficulty Level: "), stats.difficultyLevel),
          h("li", null, h("strong", null, "Physical Activity: "), stats.physicalActivityLevel),
          h("li", null, h("strong", null, "Approximate Duration: "), stats.approxDuration)
        )
      )
    )
  );
}
