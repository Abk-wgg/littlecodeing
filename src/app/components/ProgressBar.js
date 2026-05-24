export default function ProgressBar({ completedCount, total }) {
  const pct = Math.round((completedCount / total) * 100);

  return (
    <div style={{ marginBottom: "2rem" }}>
      <div
        style={{
          background: "#E7E5E4",
          borderRadius: 99,
          height: 10,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: "linear-gradient(90deg, #6366F1, #EC4899)",
            borderRadius: 99,
            transition: "width 0.5s ease",
          }}
        />
      </div>
    </div>
  );
}
