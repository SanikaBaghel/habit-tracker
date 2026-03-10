// ─── DASHBOARD COMPONENT ─────────────────────────────────────────────────────
// Shows 4 summary stat cards: Total, Done Today, Best Streak, Top Current.
// Props: stats { total, completedToday, bestStreakEver, currentBestStreak }

const STAT_CARDS = [
  {
    key:    "total",
    label:  "Total Habits",
    icon:   "📋",
    accent: "#60a5fa",
  },
  {
    key:     "completedToday",
    label:   "Done Today",
    icon:    "✅",
    accent:  "#4ade80",
    isRatio: true,           // shows  completedToday / total
  },
  {
    key:    "bestStreakEver",
    label:  "Best Streak",
    icon:   "🏆",
    accent: "#facc15",
    suffix: "d",
  },
  {
    key:    "currentBestStreak",
    label:  "Top Current",
    icon:   "🔥",
    accent: "#f97316",
    suffix: "d",
  },
];

// ── Main Component ────────────────────────────────────────────────────────────
const Dashboard = ({ stats }) => {
  return (
    <div style={styles.grid}>
      {STAT_CARDS.map((card) => {
        const value = card.isRatio
          ? `${stats[card.key]}/${stats.total}`
          : `${stats[card.key]}${card.suffix ?? ""}`;

        return (
          <StatCard
            key={card.key}
            label={card.label}
            value={value}
            icon={card.icon}
            accent={card.accent}
          />
        );
      })}
    </div>
  );
};

// ── StatCard Sub-component ────────────────────────────────────────────────────
const StatCard = ({ label, value, icon, accent }) => (
  <div style={{ ...styles.card, borderColor: `${accent}30` }}>
    {/* decorative bg circle */}
    <div style={{ ...styles.cardCircle, background: `${accent}18` }} />

    <div style={styles.cardIcon}>{icon}</div>

    <div style={{ ...styles.cardValue, color: accent }}>{value}</div>

    <div style={styles.cardLabel}>{label}</div>
  </div>
);

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "12px",
    marginBottom: "28px",
  },
  card: {
    background: "#1a1a2e",
    border: "1px solid",
    borderRadius: "16px",
    padding: "18px 16px",
    position: "relative",
    overflow: "hidden",
  },
  cardCircle: {
    position: "absolute",
    top: "-10px",
    right: "-10px",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
  },
  cardIcon: {
    fontSize: "22px",
    marginBottom: "6px",
  },
  cardValue: {
    fontSize: "26px",
    fontWeight: "800",
    fontFamily: "'Space Mono', monospace",
    letterSpacing: "-1px",
  },
  cardLabel: {
    fontSize: "11px",
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: "1px",
    marginTop: "2px",
  },
};

export default Dashboard;