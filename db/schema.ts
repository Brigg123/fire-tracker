export const CREATE_SETTINGS = `
  CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY,
    fire_number REAL NOT NULL DEFAULT 0,
    expected_annual_return REAL NOT NULL DEFAULT 0.07,
    monthly_contribution REAL NOT NULL DEFAULT 0
  )
`;

export const CREATE_ACCOUNTS = `
  CREATE TABLE IF NOT EXISTS accounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    balance REAL NOT NULL DEFAULT 0,
    counts_toward_fire INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`;

export const CREATE_SNAPSHOTS = `
  CREATE TABLE IF NOT EXISTS net_worth_snapshots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    total_net_worth REAL NOT NULL,
    fire_eligible_total REAL NOT NULL,
    notes TEXT
  )
`;

export const CREATE_CONTRIBUTIONS = `
  CREATE TABLE IF NOT EXISTS contributions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    account_id INTEGER REFERENCES accounts(id) ON DELETE CASCADE,
    amount REAL NOT NULL,
    date TEXT NOT NULL,
    notes TEXT
  )
`;
