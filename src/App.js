// ─── APP.JS ───────────────────────────────────────────────────────────────────
// Root component. Sets up:
//   - HabitProvider  (global state via Context)
//   - Tab navigation (Today ↔ Stats)
//   - Page rendering (Home / Statistics)

import { useState } from "react";
import { HabitProvider, useHabitContext } from "./context/HabitContext";
import Home       from "./pages/Home";
import Statistics from "./pages/Statistics";
import { getTodayDisplay } from "./utils/dateUtils";

// ── Inner app wrapped in provider ─────────────────────────────────────────────
const AppContent = () => {
  const [activeTab, setActiveTab] = useState("today");
  const { stats } = useHabitContext();
  const dateDisplay = getTodayDisplay();

  return (
    <div style={styles.screen}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800;900&family=Space+Mono:wght@700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #0f0f1a; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0f0f1a; }
        ::-webkit-scrollbar-thumb { background: #2d2d4e; border-radius: 4px; }
      `}</style>

      <div style={styles.container}>

        {/* ── Header ── */}
        <header style={styles.header}>
          <div>
            <div style={styles.logoRow}>
              <span style={{ fontSize: "28px" }}>🔥</span>
              <h1 style={styles.logo}>HabitStack</h1>
            </div>
            <p style={styles.dateText}>{dateDisplay}</p>
          </div>

          {/* Today's progress badge */}
          <div style={styles.badge}>
            {stats.completedToday}/{stats.total}
            <span style={{ color: "#4ade80", marginLeft: "4px" }}>✓</span>
          </div>
        </header>

        {/* ── Main content ── */}
        <main style={styles.main}>

          {/* Tab switcher */}
          <TabBar activeTab={activeTab} onSwitch={setActiveTab} />

          {/* Page render */}
          {activeTab === "today" ? <Home /> : <Statistics />}

        </main>

      </div>
    </div>
  );
};

// ── TabBar Sub-component ──────────────────────────────────────────────────────
const TABS = [
  { key: "today", label: "Today" },
  { key: "stats", label: "Stats"  },
];

const TabBar = ({ activeTab, onSwitch }) => (
  <div style={styles.tabBar}>
    {TABS.map((tab) => (
      <button
        key={tab.key}
        onClick={() => onSwitch(tab.key)}
        style={{
          ...styles.tabBtn,
          background: activeTab === tab.key
            ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
            : "transparent",
          color: activeTab === tab.key ? "white" : "#6b7280",
        }}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

// ── Root App with Provider ────────────────────────────────────────────────────
const App = () => (
  <HabitProvider>
    <AppContent />
  </HabitProvider>
);

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  screen: {
    minHeight:  "100vh",
    background: "#0f0f1a",
    fontFamily: "'Outfit', 'Segoe UI', sans-serif",
    color:      "white",
  },
  container: {
    maxWidth: "420px",
    margin:   "0 auto",
    paddingBottom: "40px",
  },
  header: {
    padding:      "36px 24px 24px",
    borderBottom: "1px solid #1a1a2e",
    marginBottom: "24px",
    display:      "flex",
    alignItems:   "center",
    justifyContent: "space-between",
  },
  logoRow: {
    display:     "flex",
    alignItems:  "center",
    gap:         "10px",
    marginBottom: "4px",
  },
  logo: {
    fontSize:   "26px",
    fontWeight: "900",
    background: "linear-gradient(135deg, #c084fc, #818cf8)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor:  "transparent",
    letterSpacing: "-1px",
  },
  dateText: {
    fontSize:      "12px",
    color:         "#4b5563",
    letterSpacing: "0.5px",
  },
  badge: {
    background:   "#1a1a2e",
    border:       "1px solid #2d2d4e",
    borderRadius: "50px",
    padding:      "8px 16px",
    fontSize:     "13px",
    color:        "#9ca3af",
    fontWeight:   "600",
  },
  main: {
    padding: "0 20px",
  },
  tabBar: {
    display:      "flex",
    background:   "#1a1a2e",
    borderRadius: "12px",
    padding:      "4px",
    marginBottom: "24px",
    border:       "1px solid #1f2937",
  },
  tabBtn: {
    flex:         1,
    padding:      "10px",
    border:       "none",
    borderRadius: "9px",
    fontSize:     "13px",
    fontWeight:   "700",
    cursor:       "pointer",
    fontFamily:   "inherit",
    transition:   "all 0.2s",
  },
};

export default App;