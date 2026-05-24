"use client";
import { useState } from "react";
import { tips } from "../data";

export default function ParentTip() {
  const [showTip, setShowTip] = useState(0);

  return (
    <div
      style={{
        background: "#F0F9FF",
        border: "1px solid #BAE6FD",
        borderRadius: 14,
        padding: "16px 20px",
        marginBottom: "1.5rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <p style={{ margin: "0 0 4px", fontWeight: 700, fontSize: 14, color: "#0369A1" }}>
            💡 Parent tip
          </p>
          <p style={{ margin: 0, fontSize: 14, color: "#0C4A6E", lineHeight: 1.6 }}>
            {tips[showTip]}
          </p>
        </div>
        <button
          onClick={() => setShowTip((s) => (s + 1) % tips.length)}
          style={{
            background: "#BAE6FD",
            color: "#0369A1",
            border: "none",
            borderRadius: 8,
            padding: "6px 12px",
            fontSize: 12,
            fontWeight: 600,
            marginLeft: 12,
            flexShrink: 0,
          }}
        >
          Next tip →
        </button>
      </div>
    </div>
  );
}
