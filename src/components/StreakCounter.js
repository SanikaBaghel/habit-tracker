// ─── STREAK COUNTER COMPONENT ────────────────────────────────────────────────
// Displays the current streak for one habit.
// Shows "—" when streak is 0, or "🔥 N days" when active.
//
// Props:
//   streak {number} — current streak count

const StreakCounter = ({ streak }) => {
  const isActive = streak > 0;

  return (
    <div style={styles.wrapper}>

      {/* Number or dash */}
      <div style={{ ...styles.number, color: isActive ? "#f97316" : "#374151" }}>
        {isActive ? streak : "—"}
      </div>

      {/* Label only shown when streak is active */}
      {isActive && (
        <div style={styles.label}>🔥 days</div>
      )}

    </div>
  );
};

const styles = {
  wrapper: {
    textAlign: "center",
    minWidth: "52px",
  },
  number: {
    fontSize: "20px",
    fontWeight: "900",
    fontFamily: "'Space Mono', monospace",
    lineHeight: 1,
  },
  label: {
    fontSize: "10px",
    color: "#f9731680",
    marginTop: "2px",
  },
};

export default StreakCounter;