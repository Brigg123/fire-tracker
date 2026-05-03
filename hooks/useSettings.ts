import { useCallback, useEffect, useState } from 'react';
import { getSettings, saveSettings, Settings } from '../db/queries';

export function useSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);

  const load = useCallback(() => {
    setSettings(getSettings());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const update = useCallback((s: Omit<Settings, 'id'>) => {
    saveSettings(s);
    load();
  }, [load]);

  return { settings, update, reload: load };
}
