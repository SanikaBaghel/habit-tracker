// ─── DATE UTILITIES ───────────────────────────────────────────────────────────

/** Returns today's date as YYYY-MM-DD */
export const getToday = () => new Date().toISOString().split("T")[0];

/** Returns yesterday's date as YYYY-MM-DD */
export const getYesterday = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
};

/** Returns array of last N days as YYYY-MM-DD strings (oldest → newest) */
export const getLastNDays = (n = 7) => {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return d.toISOString().split("T")[0];
  });
};

/** Returns short day label e.g. "Mon" */
export const getDayLabel = (dateStr) => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return days[new Date(dateStr + "T00:00:00").getDay()];
};

/** Returns formatted display e.g. "Mar 10" */
export const formatDisplayDate = (dateStr) =>
  new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

/** Returns full readable date e.g. "Monday, March 10" */
export const getTodayDisplay = () =>
  new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });