import Card from "../common/Card";

export default function MetricsWidget({ metrics }) {
  if (!metrics) return null;
  const items = [
    { label: "Total cases", value: metrics.totalCases },
    { label: "At risk", value: `₹${metrics.totalAtRisk.toLocaleString()}` },
    { label: "Recovered", value: `₹${metrics.totalRecovered.toLocaleString()}` },
    { label: "Recovery rate", value: `${metrics.recoveryRatePercent}%` },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
      {items.map((i) => (
        <Card key={i.label}>
          <div style={{ fontSize: 13, color: "#888" }}>{i.label}</div>
          <div style={{ fontSize: 22, fontWeight: 500 }}>{i.value}</div>
        </Card>
      ))}
    </div>
  );
}
