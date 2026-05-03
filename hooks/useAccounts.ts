import { useCallback, useEffect, useState } from 'react';
import {
  Account,
  deleteAccount,
  getAllAccounts,
  insertAccount,
  toggleFireEligible,
  updateAccount,
} from '../db/queries';

export function useAccounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);

  const load = useCallback(() => {
    setAccounts(getAllAccounts());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const add = useCallback(
    (a: Omit<Account, 'id' | 'created_at'>) => {
      insertAccount(a);
      load();
    },
    [load]
  );

  const edit = useCallback(
    (a: Omit<Account, 'created_at'>) => {
      updateAccount(a);
      load();
    },
    [load]
  );

  const remove = useCallback(
    (id: number) => {
      deleteAccount(id);
      load();
    },
    [load]
  );

  const toggle = useCallback(
    (id: number, current: 0 | 1) => {
      toggleFireEligible(id, current);
      load();
    },
    [load]
  );

  const totalNetWorth = accounts.reduce((sum, a) => sum + a.balance, 0);
  const fireEligibleTotal = accounts
    .filter((a) => a.counts_toward_fire === 1)
    .reduce((sum, a) => sum + a.balance, 0);

  return { accounts, add, edit, remove, toggle, reload: load, totalNetWorth, fireEligibleTotal };
}
