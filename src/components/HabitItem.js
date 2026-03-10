// ─── HABIT ITEM COMPONENT ────────────────────────────────────────────────────
// Renders a single habit row.
// Contains: checkbox, name, category badge, 7-day dot history, streak, delete.
//
// Props:
//   habit    {object}   — habit data object
//   onToggle {function} — onToggle(id) marks today complete/incomplete
//   onDelete {function} — onDelete(id) removes the habit

import { useState } from "react";
import StreakCounter from "./StreakCounter";
import { getCategoryConfig } from "../utils/categories";
import { getLastNDays, getToday } from "../utils/dateUtils";

const HabitItem = ({ habit, onToggle, onDelete }) => {
  const [isPressing, setIsPressing] = useState(false);

  const isDone = habit.completedDates.includes(getToday());
  const cat    = getCategoryConfig(habit.category);

  const handleToggle = () => {
    setIsPressing(true);
    onToggle(habit.id);
    setTimeout(() => setIsPressing(false), 150);
  };

  return (
    <div style={{
      background:    "#1a1a2e",
      border:        `1px solid ${isDone ? cat.color + "40" : "#1f2937"}`,
      borderRadius:  "16px",
      padding:       "16px 18px",
      marginBottom:  "10px",
      display:       "flex",
      alignItems:    "center",
      gap:           "14px",
      transition:    "all 0.25s ease",
      transform:     isPressing ? "scale(0.98)" : "scale(1)",
      boxShadow:     isDone ? `0 4px 20px ${cat.color}15` : "none",
    }}>

      {/* Checkbox */}
      <button
        onClick={handleToggle}
        style={{
          width:        "28px",
          height:       "28px",
          minWidth:     "28px",
          borderRadius: "8px",
          border:       `2px solid ${isDone ? cat.color : "#374151"}`,
          background:   isDone ? cat.color : "transparent",
          cursor:       "pointer",
          display:      "flex",
          alignItems:   "center",
          justifyContent: "center",
          transition:   "all 0.2s",
        }}
      >
        {isDone && (
          <span style={{ color: "#0f0f1a", fontWeight: "900", fontSize: "13px" }}>✓</span>
        )}
      </button>

      {/* Name + badge + week dots */}
      <div style={{ flex: 1, minWidth: 0 }}>

        {/* Name row */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <span style={{
            fontSize:      "15px",
            fontWeight:    "700",
            color:         isDone ? "white" : "#9ca3af",
            letterSpacing: "-0.3px",
          }}>
            {habit.name}
          </span>

          {/* Category badge */}
          <span style={{
            fontSize:        "10px",
            padding:         "2px 8px",
            borderRadius:    "20px",
            background:      `${cat.color}18`,
            color:           cat.color,
            fontWeight:      "600",
            letterSpacing:   "0.5px",
            whiteSpace:      "nowrap",
          }}>
            {cat.emoji} {cat.label}
          </span>
        </div>

        {/* 7-day dots */}
        <WeekDots completedDates={habit.completedDates} />
      </div>

      {/* Streak */}
      <StreakCounter streak={habit.streak} />

      {/* Delete button */}
      <button
        onClick={() => onDelete(habit.id)}
        style={styles.deleteBtn}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#ef4444")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#374151")}
      >
        ×
      </button>

    </div>
  );
};

// ── WeekDots Sub-component ────────────────────────────────────────────────────
// Shows 7 small dots for the last 7 days. Green = done, dark = missed.
const WeekDots = ({ completedDates }) => {
  const days = getLastNDays(7);
  const today = getToday();

  return (
    <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
      {days.map((day) => {
        const done    = completedDates.includes(day);
        const isToday = day === today;

        return (
          <div
            key={day}
            title={day}
            style={{
              width:        "10px",
              height:       "10px",
              borderRadius: "50%",
              background:   done ? "#4ade80" : "#1f2937",
              border:       isToday ? "2px solid #6366f1" : "2px solid transparent",
              transition:   "background 0.3s",
            }}
          />
        );
      })}
    </div>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  deleteBtn: {
    background:  "none",
    border:      "none",
    color:       "#374151",
    cursor:      "pointer",
    fontSize:    "20px",
    padding:     "4px",
    lineHeight:  1,
    transition:  "color 0.15s",
  },
};

export default HabitItem;