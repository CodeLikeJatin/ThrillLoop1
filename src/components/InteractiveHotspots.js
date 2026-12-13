import { h } from "../utils/h.js";

export function InteractiveHotspots({
  adventure,
  members,
  currentTime,
  activeHotspot,
  onSelectHotspot,
  onCloseHotspot
}) {
  // Equipment hotspots visible in their timeline window
  const visibleEquipment = (adventure.hotspots || []).filter(
    (hs) => currentTime >= hs.startTime && currentTime <= hs.endTime
  );

  // Dynamic squad member hotspots during Scene 2 (5-10s), Scene 4 (15-22s), Scene 6 (27-30s)
  const showSquadPins =
    (currentTime >= 5.2 && currentTime <= 9.8) ||
    (currentTime >= 15.5 && currentTime <= 21.8) ||
    (currentTime >= 27.2 && currentTime <= 29.8);

  const squadHotspots = showSquadPins
    ? members.slice(0, 4).map((m, idx) => ({
        id: `squad-hs-${m.id}`,
        label: m.name,
        category: "Squad Member",
        x: 20 + idx * 20,
        y: currentTime >= 15 && currentTime < 22 ? 78 : 74,
        title: m.name,
        description: `${m.name} is part of your personalized ${adventure.name} crew.`,
        details: "Active squad explorer · Featured in your 30s POV adventure loop."
      }))
    : [];

  const allVisible = [...visibleEquipment, ...squadHotspots];

  return h(
    "div",
    { className: "hotspot-layer" },
    allVisible.map((hs) =>
      h(
        "button",
        {
          key: hs.id,
          className: "hotspot-pin",
          style: { left: `${hs.x}%`, top: `${hs.y}%` },
          onClick: () => onSelectHotspot(hs)
        },
        h("span", { style: { color: "#86AF99" } }, "●"),
        h("span", null, hs.label)
      )
    ),
    activeHotspot &&
      h(
        "div",
        { className: "hotspot-modal-backdrop", onClick: onCloseHotspot },
        h(
          "div",
          { className: "hotspot-modal", onClick: (e) => e.stopPropagation() },
          h(
            "div",
            { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" } },
            h("span", { className: "pill-thrill" }, activeHotspot.category),
            h(
              "button",
              { className: "icon-btn", onClick: onCloseHotspot },
              "✕ Close"
            )
          ),
          h("h3", { style: { fontSize: "1.35rem", marginBottom: "8px", color: "#E8E5DF" } }, activeHotspot.title),
          h("p", { style: { color: "#E8E5DF", fontSize: "0.95rem", marginBottom: "10px" } }, activeHotspot.description),
          h("p", { style: { color: "#AAA79F", fontSize: "0.86rem", marginBottom: "18px" } }, activeHotspot.details),
          h(
            "button",
            { className: "btn-primary btn-sm", onClick: onCloseHotspot, style: { width: "100%" } },
            "Resume Adventure ▶"
          )
        )
      )
  );
}
