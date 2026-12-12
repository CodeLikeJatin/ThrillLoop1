import { h, useState } from "../utils/h.js";
import { MemberCard } from "./MemberCard.js";

export function SquadBuilder({
  adventure,
  squadName,
  onSquadNameChange,
  members,
  onMembersChange,
  onBack,
  onGenerate
}) {
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");

  const handleAddMember = (e) => {
    e.preventDefault();
    setError("");
    const trimmed = newName.trim();
    if (!trimmed) {
      setError("Please enter the squad member's name.");
      return;
    }
    const next = [
      ...members,
      {
        id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: trimmed
      }
    ];
    onMembersChange(next);
    setNewName("");
  };

  const handleRename = (id, value) => {
    onMembersChange(members.map((m) => (m.id === id ? { ...m, name: value } : m)));
  };

  const handleMove = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= members.length) return;
    const copy = [...members];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onMembersChange(copy);
  };

  const handleRemove = (id) => {
    onMembersChange(members.filter((m) => m.id !== id));
  };

  const canGenerate =
    squadName.trim().length > 0 &&
    members.length > 0 &&
    members.every((m) => m.name.trim().length > 0);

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
            { className: "btn-secondary btn-sm", onClick: onBack, style: { marginBottom: "14px" } },
            `← Back to ${adventure.name}`
          ),
          h("div", { className: "section-kicker" }, `PERSONALIZE FOR ${adventure.name.toUpperCase()}`),
          h("h1", { className: "section-title" }, "Build Your Adventure Squad")
        )
      ),
      h(
        "div",
        { className: "squad-layout" },
        // Left Column: Squad Name & Add Member Form
        h(
          "div",
          { className: "glass-card", style: { padding: "28px" } },
          h("label", { style: { display: "block", fontWeight: 700, marginBottom: "8px" } }, "1. Squad or Group Name"),
          h("input", {
            type: "text",
            className: "input-field",
            placeholder: "e.g., Skywalkers, Rapids Crew, Apex Squad",
            value: squadName,
            onChange: (e) => onSquadNameChange(e.target.value)
          }),
          h(
            "form",
            { onSubmit: handleAddMember, style: { marginTop: "26px" } },
            h("label", { style: { display: "block", fontWeight: 700, marginBottom: "12px" } }, "2. Add Squad Member"),
            h("input", {
              type: "text",
              className: "input-field",
              placeholder: "Friend's Name",
              value: newName,
              onChange: (e) => setNewName(e.target.value),
              style: { marginBottom: "14px" }
            }),
            error &&
              h(
                "div",
                {
                  style: {
                    padding: "10px 14px",
                    borderRadius: "8px",
                    background: "rgba(255,70,70,0.16)",
                    border: "1px solid rgba(255,70,70,0.45)",
                    color: "#ffb3b3",
                    fontSize: "0.85rem",
                    marginBottom: "12px"
                  }
                },
                error
              ),
            h(
              "button",
              { type: "submit", className: "btn-secondary", style: { width: "100%" } },
              "+ Add Member to Squad"
            )
          ),
          h(
            "div",
            { className: "member-list" },
            members.map((m, idx) =>
              h(MemberCard, {
                key: m.id,
                member: m,
                index: idx,
                total: members.length,
                onRename: handleRename,
                onMoveUp: (i) => handleMove(i, -1),
                onMoveDown: (i) => handleMove(i, 1),
                onRemove: handleRemove
              })
            )
          )
        ),
        // Right Column: Live Squad Preview & Generate CTA
        h(
          "div",
          { className: "glass-card", style: { padding: "28px" } },
          h("div", { className: "section-kicker" }, "LIVE SQUAD PREVIEW"),
          h("h3", { style: { fontSize: "1.6rem", marginBottom: "6px" } }, squadName.trim() || "Your Squad Name"),
          h("p", { style: { color: "#A0A0A0", fontSize: "0.9rem", marginBottom: "20px" } }, `${members.length} member${members.length === 1 ? "" : "s"} starring in ${adventure.name}`),
          members.length === 0
            ? h(
                "div",
                {
                  style: {
                    padding: "36px 20px",
                    textAlign: "center",
                    borderRadius: "14px",
                    border: "1px dashed rgba(255,255,255,0.2)",
                    color: "#A0A0A0",
                    marginBottom: "24px"
                  }
                },
                "Enter your friends' names on the left to see your squad cast here."
              )
            : h(
                "div",
                {
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))",
                    gap: "14px",
                    marginBottom: "24px"
                  }
                },
                members.map((m) =>
                  h(
                    "div",
                    {
                      key: m.id,
                      style: {
                        padding: "12px",
                        borderRadius: "12px",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,118,43,0.4)",
                        textAlign: "center"
                      }
                    },
                    h(
                      "div",
                      {
                        style: {
                          width: "64px",
                          height: "64px",
                          borderRadius: "12px",
                          background: "linear-gradient(135deg, #FF762B, #FF4D00)",
                          display: "grid",
                          placeItems: "center",
                          fontWeight: 900,
                          fontSize: "1.5rem",
                          color: "#fff",
                          margin: "0 auto 8px"
                        }
                      },
                      (m.name || "?").trim().charAt(0).toUpperCase()
                    ),
                    h("div", { style: { fontWeight: 700, fontSize: "0.86rem", wordBreak: "break-word" } }, m.name || "Unnamed")
                  )
                )
              ),
          h(
            "button",
            {
              className: "btn-primary",
              style: { width: "100%" },
              disabled: !canGenerate,
              onClick: onGenerate
            },
            "Generate Personalized Adventure →"
          ),
          !canGenerate &&
            h(
              "p",
              { style: { color: "#A0A0A0", fontSize: "0.8rem", marginTop: "10px", textAlign: "center" } },
              "Enter a squad name and add at least 1 member."
            )
        )
      )
    )
  );
}
