import { h, useEffect, useState } from "../utils/h.js";

function getDefaultDate() {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return d.toISOString().split("T")[0];
}

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

function createInitialForm(adventure, squadCount) {
  return {
    adventureId: adventure.id,
    adventureName: adventure.name,
    fullName: "",
    email: "",
    date: getDefaultDate(),
    timeSlot: "Morning (08:00 AM)",
    participants: Math.max(1, Math.min(12, squadCount || 2)),
    notes: ""
  };
}

/**
 * Contextual adventure booking request modal.
 * Keeps form and request state strictly isolated per adventure.id and clearly
 * marks submissions as simulated demo requests (no false confirmation claims).
 */
export function BookingModal({ adventure, defaultParticipants = 2, squadName = "", onClose }) {
  const [formByAdventure, setFormByAdventure] = useState({});
  const [submittedByAdventure, setSubmittedByAdventure] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
  }, [adventure?.id]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  if (!adventure) return null;

  const currentForm =
    formByAdventure[adventure.id] || createInitialForm(adventure, defaultParticipants);
  const submittedRequest = submittedByAdventure[adventure.id] || null;

  const updateField = (field, value) => {
    setError("");
    setFormByAdventure((prev) => ({
      ...prev,
      [adventure.id]: {
        ...(prev[adventure.id] || createInitialForm(adventure, defaultParticipants)),
        adventureId: adventure.id,
        adventureName: adventure.name,
        [field]: value
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const nameTrimmed = currentForm.fullName.trim();
    const emailTrimmed = currentForm.email.trim();
    const count = Number(currentForm.participants);

    if (!nameTrimmed) {
      setError("Please enter your full name.");
      return;
    }
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!currentForm.date) {
      setError("Please choose a preferred adventure date.");
      return;
    }
    if (!Number.isFinite(count) || count < 1 || count > 12) {
      setError("Participants must be between 1 and 12.");
      return;
    }

    const requestRecord = {
      referenceId: `TL-REQ-${adventure.id.toUpperCase().slice(0, 4)}-${Date.now().toString().slice(-4)}`,
      adventureId: adventure.id,
      adventureName: adventure.name,
      location: adventure.location,
      difficulty: adventure.difficulty,
      duration: adventure.duration.split("·")[0].trim(),
      fullName: nameTrimmed,
      email: emailTrimmed,
      date: currentForm.date,
      timeSlot: currentForm.timeSlot,
      participants: count,
      notes: currentForm.notes.trim(),
      squadName: squadName.trim()
    };

    setSubmittedByAdventure((prev) => ({
      ...prev,
      [adventure.id]: requestRecord
    }));
  };

  const handleEdit = () => {
    setSubmittedByAdventure((prev) => {
      const next = { ...prev };
      delete next[adventure.id];
      return next;
    });
  };

  return h(
    "div",
    {
      className: "booking-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": `Book ${adventure.name}`,
      onClick: onClose
    },
    h(
      "div",
      {
        className: "booking-modal-panel",
        onClick: (e) => e.stopPropagation()
      },
      h(
        "div",
        { className: "booking-modal-header" },
        h(
          "div",
          null,
          h("div", { className: "section-kicker", style: { marginBottom: "4px" } }, `BOOKING REQUEST · ${adventure.id.toUpperCase()}`),
          h("h2", { style: { fontSize: "1.45rem" } }, `Book ${adventure.name}`)
        ),
        h(
          "button",
          {
            type: "button",
            className: "ctrl-btn",
            onClick: onClose,
            "aria-label": "Close booking dialog"
          },
          "✕ Close"
        )
      ),
      h(
        "div",
        { className: "booking-modal-body" },
        h(
          "div",
          { className: "booking-adventure-summary" },
          h(
            "div",
            null,
            h("div", { className: "booking-summary-title" }, adventure.name),
            h("div", { className: "booking-summary-meta" }, `${adventure.location} · ${adventure.difficulty} · ${adventure.duration.split("·")[0].trim()}`)
          ),
          h("span", { className: "pill-thrill" }, `Thrill ${adventure.thrillRating}/10`)
        ),
        submittedRequest
          ? h(
              "div",
              { className: "booking-result-box" },
              h("span", { className: "pill-thrill", style: { display: "inline-block", marginBottom: "12px" } }, "REQUEST SAVED (DEMO)"),
              h("h3", { style: { fontSize: "1.3rem", marginBottom: "8px" } }, `Booking Request Recorded for ${submittedRequest.adventureName}`),
              h(
                "div",
                { className: "disclaimer-banner", style: { marginBottom: "16px" } },
                "Simulated Booking Flow: ThrillLoop does not process live operator reservations or payments yet. No real booking has been confirmed."
              ),
              h(
                "div",
                { className: "booking-receipt-grid" },
                h("div", null, h("span", { className: "booking-receipt-lbl" }, "Reference"), h("strong", null, submittedRequest.referenceId)),
                h("div", null, h("span", { className: "booking-receipt-lbl" }, "Adventure ID"), h("strong", null, submittedRequest.adventureId)),
                h("div", null, h("span", { className: "booking-receipt-lbl" }, "Preferred Date"), h("strong", null, `${submittedRequest.date} · ${submittedRequest.timeSlot}`)),
                h("div", null, h("span", { className: "booking-receipt-lbl" }, "Participants"), h("strong", null, `${submittedRequest.participants} Explorer${submittedRequest.participants === 1 ? "" : "s"}`)),
                h("div", null, h("span", { className: "booking-receipt-lbl" }, "Contact"), h("strong", null, `${submittedRequest.fullName} (${submittedRequest.email})`)),
                submittedRequest.squadName &&
                  h("div", null, h("span", { className: "booking-receipt-lbl" }, "Squad"), h("strong", null, submittedRequest.squadName))
              ),
              h(
                "div",
                { className: "booking-actions-row" },
                h("button", { type: "button", className: "btn-secondary", onClick: handleEdit }, "Edit Request"),
                h("button", { type: "button", className: "btn-primary", onClick: onClose }, "Done")
              )
            )
          : h(
              "form",
              { onSubmit: handleSubmit, className: "booking-form" },
              h(
                "div",
                { className: "booking-form-grid" },
                h(
                  "div",
                  null,
                  h("label", { className: "booking-label", htmlFor: `bk-name-${adventure.id}` }, "Full Name *"),
                  h("input", {
                    id: `bk-name-${adventure.id}`,
                    type: "text",
                    className: "input-field",
                    placeholder: "Your full name",
                    value: currentForm.fullName,
                    onChange: (e) => updateField("fullName", e.target.value)
                  })
                ),
                h(
                  "div",
                  null,
                  h("label", { className: "booking-label", htmlFor: `bk-email-${adventure.id}` }, "Email Address *"),
                  h("input", {
                    id: `bk-email-${adventure.id}`,
                    type: "email",
                    className: "input-field",
                    placeholder: "you@example.com",
                    value: currentForm.email,
                    onChange: (e) => updateField("email", e.target.value)
                  })
                ),
                h(
                  "div",
                  null,
                  h("label", { className: "booking-label", htmlFor: `bk-date-${adventure.id}` }, "Preferred Date *"),
                  h("input", {
                    id: `bk-date-${adventure.id}`,
                    type: "date",
                    className: "input-field",
                    min: getTodayDate(),
                    value: currentForm.date,
                    onChange: (e) => updateField("date", e.target.value)
                  })
                ),
                h(
                  "div",
                  null,
                  h("label", { className: "booking-label", htmlFor: `bk-slot-${adventure.id}` }, "Time Slot"),
                  h(
                    "select",
                    {
                      id: `bk-slot-${adventure.id}`,
                      className: "input-field",
                      value: currentForm.timeSlot,
                      onChange: (e) => updateField("timeSlot", e.target.value)
                    },
                    h("option", { value: "Morning (08:00 AM)" }, "Morning (08:00 AM)"),
                    h("option", { value: "Midday (12:00 PM)" }, "Midday (12:00 PM)"),
                    h("option", { value: "Sunset (04:30 PM)" }, "Sunset (04:30 PM)")
                  )
                ),
                h(
                  "div",
                  null,
                  h("label", { className: "booking-label", htmlFor: `bk-count-${adventure.id}` }, "Participants (1–12)"),
                  h("input", {
                    id: `bk-count-${adventure.id}`,
                    type: "number",
                    min: 1,
                    max: 12,
                    className: "input-field",
                    value: currentForm.participants,
                    onChange: (e) => updateField("participants", e.target.value)
                  })
                ),
                h(
                  "div",
                  null,
                  h("label", { className: "booking-label", htmlFor: `bk-notes-${adventure.id}` }, "Notes / Gear Sizing (Optional)"),
                  h("input", {
                    id: `bk-notes-${adventure.id}`,
                    type: "text",
                    className: "input-field",
                    placeholder: "e.g., First-timers, helmet sizes",
                    value: currentForm.notes,
                    onChange: (e) => updateField("notes", e.target.value)
                  })
                )
              ),
              error &&
                h(
                  "div",
                  { className: "booking-error-banner" },
                  error
                ),
              h(
                "div",
                { className: "booking-actions-row" },
                h("button", { type: "button", className: "btn-secondary", onClick: onClose }, "Cancel"),
                h("button", { type: "submit", className: "btn-primary btn-book-submit" }, `Submit ${adventure.name} Request →`)
              ),
              h(
                "p",
                { className: "share-hint", style: { marginTop: "10px" } },
                "Demo preview: submitting records a local inquiry for this specific adventure without confirming a live booking."
              )
            )
      )
    )
  );
}
