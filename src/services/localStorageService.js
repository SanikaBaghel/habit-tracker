// ─── LOCAL STORAGE SERVICE ────────────────────────────────────────────────────
// Abstracts all localStorage read/write for habits.
// Using a service file means you can swap to an API/database later easily.

const STORAGE_KEY = "habit_tracker_v1";

/** Save habits array to localStorage */
export const saveHabits = (habits) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  } catch (error) {
    console.error("[LocalStorage] Failed to save habits:", error);
  }
};

/** Load habits array from localStorage. Returns [] if empty or error. */
export const loadHabits = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("[LocalStorage] Failed to load habits:", error);
    return [];
  }
};

/** Clear all habit data from localStorage */
export const clearHabits = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("[LocalStorage] Failed to clear habits:", error);
  }
};