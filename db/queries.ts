import { getDb } from './database';

// ─── Types ───────────────────────────────────────────────────────────────────

export type AccountType = '401k' | 'IRA' | 'Roth IRA' | 'Brokerage' | 'Savings' | 'HSA' | 'Other';

export interface Account {
  id: number;
  name: string;
  type: AccountType;
  balance: number;
  counts_toward_fire: 0 | 1;
  created_at: string;
}

export interface Settings {
  id: number;
  fire_number: number;
  expected_annual_return: number;
  monthly_contribution: number;
}

export interface NetWorthSnapshot {
  id: number;
  date: string;
  total_net_worth: number;
  fire_eligible_total: number;
  notes: string | null;
}

export interface Contribution {
  id: number;
  account_id: number | null;
  amount: number;
  date: string;
  notes: string | null;
}

// ─── Settings ────────────────────────────────────────────────────────────────

export function getSettings(): Settings {
  const db = getDb();
  return db.getFirstSync<Settings>('SELECT * FROM settings WHERE id = 1')!;
}

export function saveSettings(s: Omit<Settings, 'id'>): void {
  const db = getDb();
  db.runSync(
    'UPDATE settings SET fire_number = ?, expected_annual_return = ?, monthly_contribution = ? WHERE id = 1',
    s.fire_number,
    s.expected_annual_return,
    s.monthly_contribution
  );
}

// ─── Accounts ────────────────────────────────────────────────────────────────

export function getAllAccounts(): Account[] {
  const db = getDb();
  return db.getAllSync<Account>('SELECT * FROM accounts ORDER BY created_at ASC');
}

export function insertAccount(a: Omit<Account, 'id' | 'created_at'>): number {
  const db = getDb();
  const result = db.runSync(
    'INSERT INTO accounts (name, type, balance, counts_toward_fire) VALUES (?, ?, ?, ?)',
    a.name,
    a.type,
    a.balance,
    a.counts_toward_fire
  );
  return result.lastInsertRowId;
}

export function updateAccount(a: Omit<Account, 'created_at'>): void {
  const db = getDb();
  db.runSync(
    'UPDATE accounts SET name = ?, type = ?, balance = ?, counts_toward_fire = ? WHERE id = ?',
    a.name,
    a.type,
    a.balance,
    a.counts_toward_fire,
    a.id
  );
}

export function deleteAccount(id: number): void {
  const db = getDb();
  db.runSync('DELETE FROM accounts WHERE id = ?', id);
}

export function toggleFireEligible(id: number, current: 0 | 1): void {
  const db = getDb();
  db.runSync('UPDATE accounts SET counts_toward_fire = ? WHERE id = ?', current === 1 ? 0 : 1, id);
}

// ─── Net Worth Snapshots ──────────────────────────────────────────────────────

export function getAllSnapshots(): NetWorthSnapshot[] {
  const db = getDb();
  return db.getAllSync<NetWorthSnapshot>(
    'SELECT * FROM net_worth_snapshots ORDER BY date DESC'
  );
}

export function insertSnapshot(s: Omit<NetWorthSnapshot, 'id'>): void {
  const db = getDb();
  db.runSync(
    'INSERT INTO net_worth_snapshots (date, total_net_worth, fire_eligible_total, notes) VALUES (?, ?, ?, ?)',
    s.date,
    s.total_net_worth,
    s.fire_eligible_total,
    s.notes ?? null
  );
}

export function deleteSnapshot(id: number): void {
  const db = getDb();
  db.runSync('DELETE FROM net_worth_snapshots WHERE id = ?', id);
}

// ─── Contributions ────────────────────────────────────────────────────────────

export function getAllContributions(): Contribution[] {
  const db = getDb();
  return db.getAllSync<Contribution>(
    'SELECT * FROM contributions ORDER BY date DESC'
  );
}

export function insertContribution(c: Omit<Contribution, 'id'>): void {
  const db = getDb();
  db.runSync(
    'INSERT INTO contributions (account_id, amount, date, notes) VALUES (?, ?, ?, ?)',
    c.account_id ?? null,
    c.amount,
    c.date,
    c.notes ?? null
  );
}
