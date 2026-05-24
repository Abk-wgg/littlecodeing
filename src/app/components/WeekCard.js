"use client";
import { typeColors } from "../data";

const stepEmojis = ["1️⃣", "2️⃣", "3️⃣"];

export default function WeekCard({ week, weekIndex, isCompleted, onToggleComplete }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        border: `2px solid ${week.color}20`,
        padding: "2rem",
        marginBottom: "1.5rem",
        boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "1.5rem",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <span style={{ fontSize: 36 }}>{week.emoji}</span>
            <div>
              <p
                style={{
                  margin: 0,
                  fontSize: 12,
                  fontWeight: 600,
                  color: week.color,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                }}
              >
                Week {weekIndex + 1}
              </p>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#1C1917" }}>
                {week.title}
              </h2>
            </div>
          </div>
          <p style={{ margin: 0, color: "#78716C", fontSize: 15, maxWidth: 480 }}>
            🎯 Goal: {week.goal}
          </p>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span
            style={{
              background: week.light,
              color: week.color,
              borderRadius: 10,
              padding: "4px 12px",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            ⏱ {week.duration}
          </span>
          <button
            onClick={onToggleComplete}
            style={{
              background: isCompleted ? "#DCFCE7" : week.color,
              color: isCompleted ? "#15803D" : "#fff",
              border: "none",
              borderRadius: 10,
              padding: "8px 16px",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            {isCompleted ? "✅ Done!" : "Mark Done"}
          </button>
        </div>
      </div>

      {/* Activities */}
      <h3
        style={{
          fontSize: 13,
          fontWeight: 700,
          color: "#44403C",
          marginBottom: 12,
          textTransform: "uppercase",
          letterSpacing: 0.5,
        }}
      >
        📋 This Week&apos;s Activities
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: "1.75rem" }}>
        {week.activities.map((act, i) => {
          const t = typeColors[act.type] || typeColors.activity;
          return (
            <div
              key={i}
              style={{
                display: "flex",
                gap: 14,
                background: "#FAFAF9",
                borderRadius: 12,
                padding: "14px 16px",
                border: "1px solid #E7E5E4",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: week.light,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  flexShrink: 0,
                }}
              >
                {stepEmojis[i]}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}
                >
                  <span style={{ fontWeight: 600, fontSize: 15, color: "#1C1917" }}>
                    {act.name}
                  </span>
                  <span
                    style={{
                      background: t.bg,
                      color: t.text,
                      fontSize: 11,
                      fontWeight: 600,
                      borderRadius: 6,
                      padding: "2px 8px",
                      textTransform: "uppercase",
                    }}
                  >
                    {t.label}
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: 14, color: "#78716C", lineHeight: 1.5 }}>
                  {act.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tools + Achievement */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={{ background: "#F5F5F4", borderRadius: 12, padding: "14px 16px" }}>
          <p
            style={{
              margin: "0 0 8px",
              fontWeight: 600,
              fontSize: 13,
              color: "#57534E",
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            🛠 You&apos;ll need
          </p>
          {week.tools.map((t, i) => (
            <p key={i} style={{ margin: "4px 0", fontSize: 14, color: "#44403C" }}>
              • {t}
            </p>
          ))}
        </div>
        <div
          style={{
            background: week.light,
            borderRadius: 12,
            padding: "14px 16px",
            border: `1px solid ${week.color}30`,
          }}
        >
          <p
            style={{
              margin: "0 0 8px",
              fontWeight: 600,
              fontSize: 13,
              color: week.color,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            🏅 Achievement
          </p>
          <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#1C1917" }}>
            {week.achievement}
          </p>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "#78716C" }}>
            Earned after completing this week!
          </p>
        </div>
      </div>
    </div>
  );
}
