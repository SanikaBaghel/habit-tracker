// ─── HOME PAGE ────────────────────────────────────────────────────────────────
// Main page: Dashboard stats + HabitForm + HabitList.
// Reads state from HabitContext — no props needed.

import Dashboard  from "../components/Dashboard";
import HabitForm  from "../components/HabitForm";
import HabitList  from "../components/HabitList";
import { useHabitContext } from "../context/HabitContext";

const Home = () => {
  const { habits, addHabit, toggleHabit, deleteHabit, stats } = useHabitContext();

  return (
    <div>

      {/* ── Stats Summary ── */}
      <Dashboard stats={stats} />

      {/* ── Section Header ── */}
      <div style={styles.sectionHeader}>
        <span style={styles.sectionTitle}>Your Habits</span>
        <span style={styles.sectionHint}>tap to complete</span>
      </div>

      {/* ── Add Habit Form ── */}
      <HabitForm onAdd={addHabit} />

      {/* ── All Habits ── */}
      <HabitList
        habits={habits}
        onToggle={toggleHabit}
        onDelete={deleteHabit}
      />

    </div>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  sectionHeader: {
    display:        "flex",
    justifyContent: "space-between",
    alignItems:     "center",
    marginBottom:   "14px",
  },
  sectionTitle: {
    fontSize:        "12px",
    color:           "#6b7280",
    textTransform:   "uppercase",
    letterSpacing:   "1.5px",
    fontWeight:      "700",
  },
  sectionHint: {
    fontSize: "11px",
    color:    "#4b5563",
  },
};

export default Home;