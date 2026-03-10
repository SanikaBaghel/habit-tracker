// ─── STATISTICS PAGE ─────────────────────────────────────────────────────────
// Shows two sections:
//   1. Bar chart — 7-day overall completion rate
//   2. Per-habit progress bars for the last 7 days
//
// Reads from HabitContext — no props needed.

import { useHabitContext } from "../context/HabitContext";
import { getCategoryConfig } from "../utils/categories";
import { getLastNDays, getDayLabel } from "../utils/dateUtils";

const Statistics = () => {
  const { habits } = useHabitContext();
  const last7Days  = getLastNDays(7);

  // ── Compute daily completion rate for bar chart ────────────────────────────
  const dailyRates = last7Days.map((day) => {
    if (habits.length === 0) return { day, rate: 0 };
    const done = habits.filter((h) => h.completedDates.includes(day)).length;
    return { day, rate: Math.round((done / habits.length) * 100) };
  });

  return (
    <div style={styles.card}>

      {/* ── Section 1: Bar Chart ── */}
      <SectionLabel text="7-Day Completion Rate" />
      <BarChart dailyRates={dailyRates} />

      <div style={styles.divider} />

      {/* ── Section 2: Per-Habit Progress Bars ── */}
      <SectionLabel text="Per Habit (Last 7 Days)" />
      {habits.length === 0 ? (
        <p style={styles.emptyText}>Add habits to see stats</p>
      ) : (
        habits.map((habit) => (
          <HabitProgressBar
            key={habit.id}
            habit={habit}
            last7Days={last7Days}
          />
        ))
      )}

    </div>
  );
};

// ── BarChart Sub-component ────────────────────────────────────────────────────
const BarChart = ({ dailyRates }) => (
  <div style={styles.barChart}>
    {dailyRates.map(({ day, rate }) => (
      <div key={day} style={styles.barColumn}>
        <div style={styles.barRate}>{rate}%</div>
        <div style={{
          ...styles.bar,
          height:     `${Math.max(rate, 4)}%`,
          minHeight:  "4px",
          background: rate > 80 ? "#4ade80"
                    : rate > 50 ? "#facc15"
                    : rate > 0  ? "#f97316"
                    :             "#1f2937",
        }} />
        <div style={styles.barDayLabel}>{getDayLabel(day)}</div>
      </div>
    ))}
  </div>
);

// ── HabitProgressBar Sub-component ───────────────────────────────────────────
const HabitProgressBar = ({ habit, last7Days }) => {
  const cat  = getCategoryConfig(habit.category);
  const done = last7Days.filter((d) => habit.completedDates.includes(d)).length;
  const pct  = Math.round((done / 7) * 100);

  return (
    <div style={styles.progressItem}>
      <div style={styles.progressHeader}>
        <span style={styles.progressName}>{habit.name}</span>
        <span style={{ ...styles.progressCount, color: cat.color }}>
          {done}/7
        </span>
      </div>
      <div style={styles.progressTrack}>
        <div style={{
          ...styles.progressFill,
          width:      `${pct}%`,
          background: cat.color,
        }} />
      </div>
    </div>
  );
};

// ── SectionLabel Sub-component ────────────────────────────────────────────────
const SectionLabel = ({ text }) => (
  <div style={styles.sectionLabel}>{text}</div>
);

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  card: {
    background:   "#1a1a2e",
    border:       "1px solid #1f2937",
    borderRadius: "16px",
    padding:      "20px",
  },
  sectionLabel: {
    fontSize:      "12px",
    color:         "#6b7280",
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    marginBottom:  "14px",
    fontWeight:    "700",
  },
  barChart: {
    display:     "flex",
    gap:         "8px",
    alignItems:  "flex-end",
    height:      "80px",
    marginBottom: "6px",
  },
  barColumn: {
    flex:           1,
    display:        "flex",
    flexDirection:  "column",
    alignItems:     "center",
    gap:            "6px",
  },
  barRate: {
    fontSize: "10px",
    color:    "#6b7280",
  },
  bar: {
    width:        "100%",
    borderRadius: "6px 6px 0 0",
    transition:   "height 0.6s ease",
  },
  barDayLabel: {
    fontSize: "9px",
    color:    "#4b5563",
  },
  divider: {
    borderTop:    "1px solid #1f2937",
    margin:       "18px 0",
  },
  progressItem: {
    marginBottom: "12px",
  },
  progressHeader: {
    display:        "flex",
    justifyContent: "space-between",
    marginBottom:   "5px",
  },
  progressName: {
    fontSize: "13px",
    color:    "#d1d5db",
  },
  progressCount: {
    fontSize:    "13px",
    fontFamily:  "'Space Mono', monospace",
  },
  progressTrack: {
    height:       "6px",
    background:   "#1f2937",
    borderRadius: "10px",
    overflow:     "hidden",
  },
  progressFill: {
    height:       "100%",
    borderRadius: "10px",
    transition:   "width 0.6s ease",
  },
  emptyText: {
    color:     "#374151",
    fontSize:  "13px",
    textAlign: "center",
    padding:   "20px 0",
  },
};

export default Statistics;