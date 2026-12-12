import { h } from "../utils/h.js";

export function SafetyDashboard({ safety }) {
  return h(
    "div",
    null,
    h(
      "div",
      { className: "disclaimer-banner" },
      "Virtual Simulation Notice: Educational safety information shown on ThrillLoop does not replace certified in-person instruction or guarantee real-world safety."
    ),
    h(
      "div",
      { className: "info-grid-2" },
      h(
        "div",
        { className: "glass-card info-box" },
        h("h4", null, "Required Safety Equipment"),
        h(
          "ul",
          null,
          safety.requiredEquipment.map((eq) =>
            h("li", { key: eq.name }, h("strong", null, `${eq.name}: `), eq.howItWorks)
          )
        )
      ),
      h(
        "div",
        { className: "glass-card info-box" },
        h("h4", null, "Supervision & Procedures"),
        h("p", { style: { marginBottom: "12px" } }, h("strong", null, "Supervision: "), safety.supervision),
        h("p", null, h("strong", null, "Procedures: "), safety.procedures)
      ),
      h(
        "div",
        { className: "glass-card info-box" },
        h("h4", null, "Risks, Weather & Health"),
        h("p", { style: { marginBottom: "10px" } }, h("strong", null, "Potential Risks: "), safety.potentialRisks),
        h("p", { style: { marginBottom: "10px" } }, h("strong", null, "Weather Restrictions: "), safety.weatherRestrictions),
        h("p", { style: { marginBottom: "10px" } }, h("strong", null, "Health Considerations: "), safety.healthConsiderations),
        h("p", null, h("strong", null, "Who Should Avoid: "), safety.whoShouldAvoid)
      ),
      h(
        "div",
        { className: "glass-card info-box" },
        h("h4", null, "Pre-Adventure Checklist"),
        h(
          "ul",
          null,
          safety.preChecklist.map((item) => h("li", { key: item }, `✓ ${item}`))
        )
      )
    )
  );
}
