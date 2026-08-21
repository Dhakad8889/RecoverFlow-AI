const COLORS = {
  open: { bg: "#FAEEDA", text: "#854F0B" },
  recovered: { bg: "#EAF3DE", text: "#3B6D11" },
  not_recovered: { bg: "#FCEBEB", text: "#A32D2D" },
  escalated: { bg: "#EEEDFE", text: "#3C3489" },
};

export default function StatusBadge({ status }) {
  const c = COLORS[status] || COLORS.open;
  return (
    <span
      style={{
        background: c.bg,
        color: c.text,
        padding: "2px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 500,
      }}
    >
      {status.replace("_", " ")}
    </span>
  );
}
