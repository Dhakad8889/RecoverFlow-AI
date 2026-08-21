import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { recoveryService } from "../services/recoveryService";
import AuditTrailRow from "../components/recovery/AuditTrailRow";
import Loader from "../components/common/Loader";

export default function CaseDetail() {
  const { id } = useParams();
  const { data: logs, loading } = useFetch(() => recoveryService.getAuditTrail(id), [id]);

  return (
    <div style={{ padding: 24 }}>
      <h1>Case audit trail</h1>
      {loading ? <Loader /> : logs.map((log) => <AuditTrailRow key={log.id} log={log} />)}
    </div>
  );
}
