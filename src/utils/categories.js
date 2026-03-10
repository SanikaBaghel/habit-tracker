// ─── CATEGORIES ───────────────────────────────────────────────────────────────
// Single source of truth for all habit categories.
// Used in HabitForm (selector), HabitItem (badge), Statistics (colors).

export const CATEGORIES = [
  { label: "Health",      emoji: "💪", color: "#4ade80" },
  { label: "Study",       emoji: "📚", color: "#60a5fa" },
  { label: "Fitness",     emoji: "🏃", color: "#f97316" },
  { label: "Mindfulness", emoji: "🧘", color: "#c084fc" },
  { label: "General",     emoji: "✨", color: "#facc15" },
];

/**
 * Returns category config for a label. Falls back to "General".
 * @param {string} label
 * @returns {{ label, emoji, color }}
 */
export const getCategoryConfig = (label) =>
  CATEGORIES.find((c) => c.label === label) ?? CATEGORIES[4];