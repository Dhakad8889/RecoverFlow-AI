import { useFetch } from "../hooks/useFetch";
import { recoveryService } from "../services/recoveryService";
import MetricsWidget from "../components/recovery/MetricsWidget";
import Loader from "../components/common/Loader";
import Button from "../components/common/Button";

export default function Dashboard() {
  const { data: metrics, loading } = useFetch(() => recoveryService.getMetrics());

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <h1>Dashboard</h1>
        <Button onClick={() => recoveryService.runDetection()}>Run detection</Button>
      </div>
      {loading ? <Loader /> : <MetricsWidget metrics={metrics} />}
    </div>
  );
}
