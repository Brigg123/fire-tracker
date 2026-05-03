import { useCallback, useEffect, useState } from 'react';
import { Contribution, getAllContributions, insertContribution } from '../db/queries';

export function useContributions() {
  const [contributions, setContributions] = useState<Contribution[]>([]);

  const load = useCallback(() => {
    setContributions(getAllContributions());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const add = useCallback(
    (c: Omit<Contribution, 'id'>) => {
      insertContribution(c);
      load();
    },
    [load]
  );

  return { contributions, add, reload: load };
}
