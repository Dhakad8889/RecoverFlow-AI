import Card from "../common/Card";
import StatusBadge from "../common/StatusBadge";
import Button from "../common/Button";

export default function RecoveryCaseCard({ recoveryCase, onProcess }) {
  return (
    <Card style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 500 }}>{recoveryCase.customer?.name}</div>
          <div style={{ fontSize: 13, color: "#888" }}>
            ₹{recoveryCase.revenueAtRisk.toLocaleString()} at risk
          </div>
        </div>
        <StatusBadge status={recoveryCase.status} />
      </div>
      {recoveryCase.diagnosis && (
        <p style={{ fontSize: 13, color: "#555", marginTop: 8 }}>{recoveryCase.diagnosis}</p>
      )}
      {recoveryCase.status === "open" && (
        <Button onClick={() => onProcess(recoveryCase.id)} style={{ marginTop: 8 }}>
          Process case
        </Button>
      )}
    </Card>
  );
}
