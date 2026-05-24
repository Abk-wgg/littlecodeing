"use client";

export default function WeekSelector({ curriculum, activeWeek, completedWeeks, onSelect }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        marginBottom: "2rem",
        overflowX: "auto",
        paddingBottom: 4,
      }}
    >
      {curriculum.map((w, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          style={{
            flexShrink: 0,
            padding: "10px 18px",
            borderRadius: 12,
            border: activeWeek === i ? `2px solid ${w.color}` : "2px solid transparent",
            background:
              activeWeek === i ? w.light : completedWeeks.has(i) ? "#F0FDF4" : "#F5F5F4",
            color:
              activeWeek === i ? w.color : completedWeeks.has(i) ? "#15803D" : "#44403C",
            fontWeight: activeWeek === i ? 700 : 500,
            fontSize: 14,
            transition: "all 0.2s",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {completedWeeks.has(i) ? "✅" : w.emoji} Wk {i + 1}
        </button>
      ))}
    </div>
  );
}
