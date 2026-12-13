import { h, useState } from "../utils/h.js";
import { SafetyDashboard } from "./SafetyDashboard.js";
import { ThrillStatistics } from "./ThrillStatistics.js";

export function AdventureDetails({ adventure, onBack, onCustomizeSquad, onWatchRealPov, onShareTrip, onBookNow }) {
  const [tab, setTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "A. Adventure Overview" },
    { id: "safety", label: "B. Safety & Equipment" },
    { id: "stats", label: "C. Thrill Statistics" },
    { id: "fun", label: "D. Fun & Experience" }
  ];

  return h(
    "div",
    { className: "page-wrap" },
    h(
      "div",
      { className: "container" },
      h(
        "div",
        { className: "section-header", style: { marginBottom: "28px" } },
        h(
          "div",
          null,
          h(
            "button",
            {
              className: "btn-secondary btn-sm",
              onClick: onBack,
              style: { marginBottom: "14px" }
            },
            "← All Adventures"
          ),
          h("div", { className: "section-kicker" }, adventure.tagline),
          h("h1", { className: "section-title" }, adventure.name),
          h("p", { style: { color: "#AAA79F", maxWidth: "660px", marginTop: "6px" } }, adventure.shortDesc)
        ),
        h(
          "div",
          { style: { display: "flex", flexWrap: "wrap", gap: "10px" } },
          onWatchRealPov &&
            h(
              "button",
              { className: "btn-secondary", onClick: () => onWatchRealPov(adventure) },
              "🎥 Watch Real-Life POV"
            ),
          onShareTrip &&
            h(
              "button",
              { className: "btn-secondary share-trip-btn", onClick: () => onShareTrip(adventure) },
              "↗ Share Trip"
            ),
          h(
            "button",
            { className: "btn-secondary", onClick: onCustomizeSquad },
            "Personalize Your Squad →"
          ),
          onBookNow &&
            h(
              "button",
              {
                className: "btn-primary btn-book-now",
                onClick: () => onBookNow(adventure)
              },
              "Book Now →"
            )
        )
      ),
      h(
        "div",
        { className: "tabs-bar" },
        tabs.map((t) =>
          h(
            "button",
            {
              key: t.id,
              className: `tab-btn ${tab === t.id ? "active" : ""}`,
              onClick: () => setTab(t.id)
            },
            t.label
          )
        )
      ),
      tab === "overview" &&
      h(
        "div",
        { className: "info-grid-2" },
        h("div", { className: "glass-card info-box" }, h("h4", null, "What Is It?"), h("p", null, adventure.overview.whatIsIt)),
        h("div", { className: "glass-card info-box" }, h("h4", null, "How Does It Work?"), h("p", null, adventure.overview.howItWorks)),
        h("div", { className: "glass-card info-box" }, h("h4", null, "Common Locations"), h("p", null, adventure.overview.commonLocations)),
        h("div", { className: "glass-card info-box" }, h("h4", null, "During the Experience"), h("p", null, adventure.overview.duringExperience)),
        h("div", { className: "glass-card info-box" }, h("h4", null, "What to Expect"), h("p", null, adventure.overview.whatToExpect))
      ),
      tab === "safety" && h(SafetyDashboard, { safety: adventure.safety }),
      tab === "stats" && h(ThrillStatistics, { stats: adventure.stats }),
      tab === "fun" &&
      h(
        "div",
        { className: "info-grid-2" },
        h("div", { className: "glass-card info-box" }, h("h4", null, "Most Exciting Moments"), h("p", null, adventure.fun.excitingMoments)),
        h("div", { className: "glass-card info-box" }, h("h4", null, "Unique Features"), h("p", null, adventure.fun.uniqueFeatures)),
        h("div", { className: "glass-card info-box" }, h("h4", null, "Teamwork Opportunities"), h("p", null, adventure.fun.teamworkOpportunities)),
        h("div", { className: "glass-card info-box" }, h("h4", null, "Memorable Moments & Why People Love It"), h("p", null, `${adventure.fun.memorableMoments} ${adventure.fun.whyPeopleEnjoy}`))
      )
    )
  );
}
