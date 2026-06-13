"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      style={{
        background: "#C9A84C",
        color: "#1a0a2e",
        border: "none",
        borderRadius: "9999px",
        padding: "6px 18px",
        fontWeight: 700,
        cursor: "pointer",
        fontSize: "13px",
      }}
    >
      ↓ Guardar como PDF
    </button>
  );
}
