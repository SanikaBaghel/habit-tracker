// ─── HABIT FORM COMPONENT ────────────────────────────────────────────────────
// Collapsible form to create a new habit.
// Includes: name input, category selector, submit + cancel.
//
// Props:
//   onAdd(name, category) — called when user submits a valid habit

import { useState } from "react";
import { CATEGORIES } from "../utils/categories";

const HabitForm = ({ onAdd }) => {
  const [isOpen,   setIsOpen]   = useState(false);
  const [name,     setName]     = useState("");
  const [category, setCategory] = useState("General");
  const [shake,    setShake]    = useState(false); // input error animation

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleInputChange = (e) => setName(e.target.value);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    onAdd(name.trim(), category);
    handleReset();
  };

  const handleReset = () => {
    setName("");
    setCategory("General");
    setIsOpen(false);
  };

  // ── Collapsed: show Add button ────────────────────────────────────────────
  if (!isOpen) {
    return (
      <div style={{ marginBottom: "24px" }}>
        <button onClick={() => setIsOpen(true)} style={styles.addBtn}>
          <span style={{ fontSize: "20px" }}>+</span>
          Add New Habit
        </button>
      </div>
    );
  }

  // ── Expanded: show form ───────────────────────────────────────────────────
  return (
    <div style={{ marginBottom: "24px" }}>
      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20%,60% { transform: translateX(-6px); }
          40%,80% { transform: translateX(6px); }
        }
      `}</style>

      <div style={styles.card}>

        {/* Name Input */}
        <input
          value={name}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Habit name (e.g. Drink Water)"
          autoFocus
          style={{
            ...styles.input,
            borderColor: shake ? "#ef4444" : "#2d2d4e",
            animation:   shake ? "shake 0.4s ease" : "none",
          }}
        />

        {/* Category Selector */}
        <div style={styles.categoryRow}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setCategory(cat.label)}
              style={{
                ...styles.chip,
                borderColor: category === cat.label ? cat.color : "#2d2d4e",
                background:  category === cat.label ? `${cat.color}20` : "transparent",
                color:       category === cat.label ? cat.color : "#6b7280",
              }}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* Buttons */}
        <div style={styles.btnRow}>
          <button onClick={handleSubmit} style={styles.submitBtn}>
            Add Habit
          </button>
          <button onClick={handleReset} style={styles.cancelBtn}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  addBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    border: "none",
    borderRadius: "14px",
    color: "white",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontFamily: "inherit",
    boxShadow: "0 4px 20px #6366f140",
  },
  card: {
    background: "#1a1a2e",
    border: "1px solid #6366f150",
    borderRadius: "16px",
    padding: "20px",
    animation: "slideDown 0.2s ease",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    background: "#0f0f1a",
    border: "1.5px solid #2d2d4e",
    borderRadius: "10px",
    padding: "12px 14px",
    color: "white",
    fontSize: "15px",
    fontFamily: "inherit",
    outline: "none",
    marginBottom: "14px",
    transition: "border-color 0.2s",
  },
  categoryRow: {
    display: "flex",
    gap: "8px",
    marginBottom: "16px",
    flexWrap: "wrap",
  },
  chip: {
    padding: "6px 12px",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
    fontFamily: "inherit",
    border: "1.5px solid",
    transition: "all 0.15s",
  },
  btnRow: {
    display: "flex",
    gap: "10px",
  },
  submitBtn: {
    flex: 1,
    padding: "12px",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontWeight: "700",
    fontSize: "14px",
    cursor: "pointer",
    fontFamily: "inherit",
  },
  cancelBtn: {
    padding: "12px 18px",
    background: "transparent",
    border: "1.5px solid #2d2d4e",
    borderRadius: "10px",
    color: "#6b7280",
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: "14px",
  },
};

export default HabitForm;