import * as SQLite from 'expo-sqlite';
import {
  CREATE_ACCOUNTS,
  CREATE_CONTRIBUTIONS,
  CREATE_SETTINGS,
  CREATE_SNAPSHOTS,
} from './schema';

let db: SQLite.SQLiteDatabase | null = null;

export function getDb(): SQLite.SQLiteDatabase {
  if (!db) {
    db = SQLite.openDatabaseSync('fire_tracker.db');
  }
  return db;
}

export function initDb(): void {
  const database = getDb();
  database.execSync(CREATE_SETTINGS);
  database.execSync(CREATE_ACCOUNTS);
  database.execSync(CREATE_SNAPSHOTS);
  database.execSync(CREATE_CONTRIBUTIONS);

  // Ensure a single settings row exists
  const row = database.getFirstSync<{ id: number }>('SELECT id FROM settings LIMIT 1');
  if (!row) {
    database.runSync(
      'INSERT INTO settings (id, fire_number, expected_annual_return, monthly_contribution) VALUES (1, 0, 0.07, 0)'
    );
  }
}
