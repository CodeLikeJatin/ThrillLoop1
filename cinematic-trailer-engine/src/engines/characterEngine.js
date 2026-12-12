const DEFAULT_ROLES = [
  "Lead Explorer",
  "Navigator",
  "Stunt Specialist",
  "Lookout",
  "Crew Captain",
  "Trailblazer"
];

/**
 * Normalize members into consistent character descriptors with dynamic names and roles.
 */
export function normalizeCharacters(members = []) {
  return members.map((m, idx) => {
    const rawName = typeof m === "string" ? m : m?.name || `Member ${idx + 1}`;
    const role = (typeof m === "object" && m?.role) || DEFAULT_ROLES[idx % DEFAULT_ROLES.length];
    return {
      id: (typeof m === "object" && m?.id) || `char_${idx}`,
      name: rawName.trim() || `Member ${idx + 1}`,
      role,
      initial: (rawName.trim() || "?").charAt(0).toUpperCase(),
      accentColor: (typeof m === "object" && m?.accentColor) || null
    };
  });
}

/**
 * Format a concise cast line from normalized characters.
 */
export function formatCastLine(characters) {
  if (!characters.length) return "";
  return characters.map((c) => `${c.name} (${c.role})`).join(" · ");
}
