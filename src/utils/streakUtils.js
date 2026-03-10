// ─── STREAK UTILITIES ─────────────────────────────────────────────────────────

import { getToday, getYesterday } from "./dateUtils";

/**
 * Calculates CURRENT streak from completed dates.
 * Streak is 0 if user missed both today and yesterday.
 *
 * Example:
 *   ["2026-03-08", "2026-03-09", "2026-03-10"] → 3
 *   ["2026-03-08", "2026-03-09"]               → 0  (missed today)
 */
export const calculateStreak = (completedDates) => {
  if (!completedDates || completedDates.length === 0) return 0;

  const sorted = [...completedDates].sort().reverse(); // newest first
  const today = getToday();
  const yesterday = getYesterday();

  // Streak only valid if completed today or yesterday
  if (sorted[0] !== today && sorted[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1] + "T00:00:00");
    const curr = new Date(sorted[i] + "T00:00:00");
    const diffDays = (prev - curr) / (1000 * 60 * 60 * 24);

    if (diffDays === 1) {
      streak++;
    } else {
      break; // chain broken
    }
  }

  return streak;
};

/**
 * Calculates the LONGEST streak ever from completed dates.
 *
 * Example:
 *   ["2026-03-01","2026-03-02","2026-03-03","2026-03-05"] → 3
 */
export const calculateLongestStreak = (completedDates) => {
  if (!completedDates || completedDates.length === 0) return 0;

  const sorted = [...completedDates].sort(); // oldest first
  let maxStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1] + "T00:00:00");
    const curr = new Date(sorted[i] + "T00:00:00");
    const diffDays = (curr - prev) / (1000 * 60 * 60 * 24);

    if (diffDays === 1) {
      currentStreak++;
      maxStreak = Math.max(maxStreak, currentStreak);
    } else {
      currentStreak = 1;
    }
  }

  return maxStreak;
};