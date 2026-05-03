import { useCallback, useEffect, useState } from 'react';
import {
  deleteSnapshot,
  getAllSnapshots,
  insertSnapshot,
  NetWorthSnapshot,
} from '../db/queries';

export function useHistory() {
  const [snapshots, setSnapshots] = useState<NetWorthSnapshot[]>([]);

  const load = useCallback(() => {
    setSnapshots(getAllSnapshots());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const takeSnapshot = useCallback(
    (totalNetWorth: number, fireEligibleTotal: number, notes?: string) => {
      const date = new Date().toISOString().split('T')[0];
      insertSnapshot({ date, total_net_worth: totalNetWorth, fire_eligible_total: fireEligibleTotal, notes: notes ?? null });
      load();
    },
    [load]
  );

  const remove = useCallback(
    (id: number) => {
      deleteSnapshot(id);
      load();
    },
    [load]
  );

  return { snapshots, takeSnapshot, remove, reload: load };
}
