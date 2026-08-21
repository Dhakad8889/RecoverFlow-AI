export default function AuditTrailRow({ log }) {
  return (
    <div style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: "1px solid #f0f0f0", fontSize: 13 }}>
      <span style={{ color: "#888", minWidth: 140 }}>{new Date(log.createdAt).toLocaleTimeString()}</span>
      <span style={{ fontWeight: 500, minWidth: 140 }}>{log.agent}</span>
      <span>{log.action}</span>
      {log.reason && <span style={{ color: "#888" }}>— {log.reason}</span>}
    </div>
  );
}
