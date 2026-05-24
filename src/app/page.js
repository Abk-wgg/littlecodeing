"use client";

import { useState } from "react";
import { curriculum } from "./data";
import WeekCard from "./components/WeekCard";
import WeekSelector from "./components/WeekSelector";
import ParentTip from "./components/ParentTip";
import ProgressBar from "./components/ProgressBar";

export default function Home() {
  const [activeWeek, setActiveWeek] = useState(0);
  const [completedWeeks, setCompletedWeeks] = useState(new Set());

  const week = curriculum[activeWeek];

  const toggleComplete = (w) => {
    setCompletedWeeks((prev) => {
      const next = new Set(prev);
      next.has(w) ? next.delete(w) : next.add(w);
      return next;
    });
  };

  return (
    <main
      style={{
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        maxWidth: 860,
        margin: "0 auto",
        padding: "2rem 1rem",
        background: "#FAFAF9",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <div style={{ fontSize: 52, marginBottom: 8 }}>👶💻</div>
        <h1 style={{ fontSize: 30, fontWeight: 700, color: "#1C1917", margin: "0 0 8px" }}>
          Little Coder Curriculum
        </h1>
        <p style={{ color: "#78716C", fontSize: 16, margin: 0 }}>
          A 6-week adventure in coding for 7-year-olds
        </p>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            marginTop: 12,
            background: "#FEF9C3",
            borderRadius: 20,
            padding: "6px 16px",
            fontSize: 14,
            color: "#713F12",
          }}
        >
          <span>⭐</span>
          <span>{completedWeeks.size} of 6 weeks completed</span>
        </div>
      </div>

      {/* Progress bar */}
      <ProgressBar completedCount={completedWeeks.size} total={6} />

      {/* Week selector tabs */}
      <WeekSelector
        curriculum={curriculum}
        activeWeek={activeWeek}
        completedWeeks={completedWeeks}
        onSelect={setActiveWeek}
      />

      {/* Week detail card */}
      <WeekCard
        week={week}
        weekIndex={activeWeek}
        isCompleted={completedWeeks.has(activeWeek)}
        onToggleComplete={() => toggleComplete(activeWeek)}
      />

      {/* Parent tip */}
      <ParentTip />

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button
          onClick={() => setActiveWeek((w) => Math.max(0, w - 1))}
          disabled={activeWeek === 0}
          style={{
            padding: "10px 20px",
            borderRadius: 10,
            border: "1.5px solid #D6D3D1",
            background: "#fff",
            color: activeWeek === 0 ? "#D6D3D1" : "#44403C",
            fontWeight: 600,
            fontSize: 14,
            cursor: activeWeek === 0 ? "not-allowed" : "pointer",
          }}
        >
          ← Previous week
        </button>

        {completedWeeks.size === 6 && (
          <div style={{ textAlign: "center", fontSize: 20 }}>🎊 All done! Amazing job! 🎊</div>
        )}

        <button
          onClick={() => setActiveWeek((w) => Math.min(5, w + 1))}
          disabled={activeWeek === 5}
          style={{
            padding: "10px 20px",
            borderRadius: 10,
            border: "none",
            background: activeWeek === 5 ? "#E7E5E4" : week.color,
            color: activeWeek === 5 ? "#A8A29E" : "#fff",
            fontWeight: 600,
            fontSize: 14,
            cursor: activeWeek === 5 ? "not-allowed" : "pointer",
          }}
        >
          Next week →
        </button>
      </div>

      {/* Footer */}
      <p
        style={{
          textAlign: "center",
          color: "#A8A29E",
          fontSize: 13,
          marginTop: "2.5rem",
        }}
      >
        Built with ❤️ for curious young minds • All tools are free
      </p>
    </main>
  );
}
