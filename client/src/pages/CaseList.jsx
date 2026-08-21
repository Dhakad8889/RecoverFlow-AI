import { useRecoveryCases } from "../hooks/useRecoveryCases";
import RecoveryCaseCard from "../components/recovery/RecoveryCaseCard";
import Loader from "../components/common/Loader";
import { recoveryService } from "../services/recoveryService";

export default function CaseList() {
  const { cases, loading, refresh } = useRecoveryCases();

  const handleProcess = async (id) => {
    await recoveryService.processCase(id);
    refresh();
  };

  if (loading) return <Loader />;

  return (
    <div style={{ padding: 24 }}>
      <h1>Recovery cases</h1>
      {cases.map((c) => (
        <RecoveryCaseCard key={c.id} recoveryCase={c} onProcess={handleProcess} />
      ))}
    </div>
  );
}
