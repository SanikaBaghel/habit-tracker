// ─── useHabits — CUSTOM HOOK ──────────────────────────────────────────────────
// All habit state + business logic lives here.
// Components just call this hook — they never touch localStorage directly.
//
// Returns: { habits, addHabit, deleteHabit, toggleHabit, isCompletedToday, stats }

import { useState, useEffect, useCallback } from "react";
import { saveHabits, loadHabits } from "../services/localStorageService";
import { calculateStreak, calculateLongestStreak } from "../utils/streakUtils";
import { getToday } from "../utils/dateUtils";

export const useHabits = () => {

  // ── 1. State (initialized from localStorage) ──────────────────────────────
  const [habits, setHabits] = useState(() => loadHabits());

  // ── 2. Auto-save whenever habits change ───────────────────────────────────
  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  // ── 3. ADD HABIT ──────────────────────────────────────────────────────────
  /**
   * Creates a new habit and adds it to state.
   * @param {string} name
   * @param {string} category
   */
  const addHabit = useCallback((name, category = "General") => {
    if (!name.trim()) return;

    const newHabit = {
      id: Date.now().toString(),   // unique timestamp ID
      name: name.trim(),
      category,
      createdDate: getToday(),
      completedDates: [],          // array of "YYYY-MM-DD" strings
      streak: 0,
      longestStreak: 0,
    };

    setHabits((prev) => [...prev, newHabit]);
  }, []);

  // ── 4. DELETE HABIT ───────────────────────────────────────────────────────
  /**
   * Removes a habit by ID.
   * @param {string} id
   */
  const deleteHabit = useCallback((id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }, []);

  // ── 5. TOGGLE COMPLETE ────────────────────────────────────────────────────
  /**
   * Marks today as complete/incomplete for a habit.
   * Recalculates streak after every toggle.
   * @param {string} id
   */
  const toggleHabit = useCallback((id) => {
    const today = getToday();

    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit;

        const alreadyDone = habit.completedDates.includes(today);

        const updatedDates = alreadyDone
          ? habit.completedDates.filter((d) => d !== today)  // un-complete
          : [...habit.completedDates, today];                 // complete

        const streak = calculateStreak(updatedDates);
        const longestStreak = Math.max(
          calculateLongestStreak(updatedDates),
          habit.longestStreak
        );

        return { ...habit, completedDates: updatedDates, streak, longestStreak };
      })
    );
  }, []);

  // ── 6. HELPER ─────────────────────────────────────────────────────────────
  /** Returns true if habit was completed today */
  const isCompletedToday = useCallback(
    (id) => {
      const habit = habits.find((h) => h.id === id);
      return habit ? habit.completedDates.includes(getToday()) : false;
    },
    [habits]
  );

  // ── 7. COMPUTED STATS ─────────────────────────────────────────────────────
  const stats = {
    total:              habits.length,
    completedToday:     habits.filter((h) => h.completedDates.includes(getToday())).length,
    bestStreakEver:     habits.reduce((max, h) => Math.max(max, h.longestStreak), 0),
    currentBestStreak:  habits.reduce((max, h) => Math.max(max, h.streak), 0),
  };

  // ── 8. RETURN ─────────────────────────────────────────────────────────────
  return { habits, addHabit, deleteHabit, toggleHabit, isCompletedToday, stats };
};