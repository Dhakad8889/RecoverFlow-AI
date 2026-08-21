import { useEffect, useState, useCallback } from "react";
import { recoveryService } from "../services/recoveryService";

export function useRecoveryCases() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setCases(await recoveryService.listCases());
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  return { cases, loading, error, refresh };
}
