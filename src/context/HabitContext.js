// ─── HABIT CONTEXT ────────────────────────────────────────────────────────────
// Provides global habit state to the entire component tree.
//
// Usage:
//   1. Wrap app in <HabitProvider>  →  inside App.js
//   2. Consume in any component     →  const { habits, addHabit } = useHabitContext();

import { createContext, useContext } from "react";
import { useHabits } from "../hooks/useHabits";

// 1. Create context (null default catches usage outside provider)
const HabitContext = createContext(null);

// ── 2. Provider ───────────────────────────────────────────────────────────────
export const HabitProvider = ({ children }) => {
  const habitState = useHabits(); // all state + actions

  return (
    <HabitContext.Provider value={habitState}>
      {children}
    </HabitContext.Provider>
  );
};

// ── 3. Consumer hook ──────────────────────────────────────────────────────────
export const useHabitContext = () => {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error("useHabitContext must be used inside <HabitProvider>");
  }
  return context;
};

export default HabitContext;