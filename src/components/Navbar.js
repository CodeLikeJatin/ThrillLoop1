import { h } from "../utils/h.js";

export function Navbar({ currentView, onNavigate, selectedAdventure, squadName }) {
  return h(
    "header",
    { className: "navbar" },
    h(
      "div",
      { className: "container navbar-inner" },
      h(
        "button",
        {
          className: "brand-logo",
          onClick: () => onNavigate("landing"),
          "aria-label": "THRILLLOOP Home"
        },
        h("span", { className: "brand-mark" }, "TL"),
        h("span", null, "THRILL", h("span", { style: { color: "#FF762B" } }, "LOOP"))
      ),
      h(
        "nav",
        { className: "nav-links" },
        h(
          "button",
          {
            className: `nav-link ${currentView === "landing" ? "active" : ""}`,
            onClick: () => onNavigate("landing")
          },
          "Home"
        ),
        h(
          "button",
          {
            className: `nav-link ${currentView === "explore" ? "active" : ""}`,
            onClick: () => onNavigate("explore")
          },
          "Adventures"
        ),
        selectedAdventure &&
          h(
            "button",
            {
              className: `nav-link ${currentView === "details" ? "active" : ""}`,
              onClick: () => onNavigate("details")
            },
            "Info & Safety"
          ),
        selectedAdventure &&
          h(
            "button",
            {
              className: `nav-link ${currentView === "squad" ? "active" : ""}`,
              onClick: () => onNavigate("squad")
            },
            "Squad Builder"
          )
      ),
      h(
        "div",
        { style: { display: "flex", alignItems: "center", gap: "12px" } },
        squadName &&
          h("span", { className: "nav-pill" }, `Squad: ${squadName}`),
        h(
          "button",
          {
            className: "btn-primary btn-sm",
            onClick: () => onNavigate("explore")
          },
          "Explore Adventures"
        )
      )
    )
  );
}
