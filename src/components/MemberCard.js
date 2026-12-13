import { h } from "../utils/h.js";

export function MemberCard({
  member,
  index,
  total,
  onRename,
  onMoveUp,
  onMoveDown,
  onRemove
}) {
  return h(
    "div",
    { className: "member-card" },
    h(
      "div",
      {
        className: "member-avatar",
        style: {
          display: "grid",
          placeItems: "center",
          background: "linear-gradient(135deg, #153D2D, #1E523C)",
          fontWeight: 900,
          fontSize: "1.35rem",
          color: "#fff"
        }
      },
      (member.name || "?").trim().charAt(0).toUpperCase()
    ),
    h(
      "div",
      { style: { flex: 1, minWidth: 0 } },
      h("input", {
        type: "text",
        className: "input-field",
        value: member.name,
        placeholder: "Enter member name...",
        onChange: (e) => onRename(member.id, e.target.value),
        style: { padding: "8px 12px", fontSize: "0.9rem", marginBottom: "8px" }
      }),
      h(
        "div",
        { className: "member-controls" },
        h(
          "button",
          {
            type: "button",
            className: "icon-btn",
            disabled: index === 0,
            onClick: () => onMoveUp(index)
          },
          "↑"
        ),
        h(
          "button",
          {
            type: "button",
            className: "icon-btn",
            disabled: index === total - 1,
            onClick: () => onMoveDown(index)
          },
          "↓"
        ),
        h(
          "button",
          {
            type: "button",
            className: "icon-btn danger",
            onClick: () => onRemove(member.id)
          },
          "Remove"
        )
      )
    )
  );
}
