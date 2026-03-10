// ─── HABIT LIST COMPONENT ────────────────────────────────────────────────────
// Renders all habits or an empty state message.
// Props:
//   habits   {array}    — array of habit objects
//   onToggle {function} — passed down to HabitItem
//   onDelete {function} — passed down to HabitItem

import HabitItem from "./HabitItem";

const HabitList = ({ habits, onToggle, onDelete }) => {

  // ── Empty state ───────────────────────────────────────────────────────────
  if (habits.length === 0) {
    return (
      <div style={styles.emptyState}>
        <div style={styles.emptyIcon}>🌱</div>
        <p style={styles.emptyText}>No habits yet — start building!</p>
      </div>
    );
  }

  // ── Habit list ────────────────────────────────────────────────────────────
  return (
    <div>
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  emptyState: {
    textAlign: "center",
    padding:   "48px 0",
    color:     "#374151",
  },
  emptyIcon: {
    fontSize:      "48px",
    marginBottom:  "12px",
    opacity:       0.4,
  },
  emptyText: {
    fontSize:        "14px",
    letterSpacing:   "1px",
    textTransform:   "uppercase",
    color:           "#4b5563",
  },
};

export default HabitList;