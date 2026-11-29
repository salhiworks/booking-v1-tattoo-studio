import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import type { BusinessSettings } from './types';

export function useBusinessSettings() {
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [loading, setLoading] = useState(true);
  // "setup": the table is missing (a new, empty Supabase project); "failed": anything else.
  const [error, setError] = useState<'setup' | 'failed' | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let alive = true;
    setError(null);
    (async () => {
      try {
        const { data, error: e } = await supabase
          .from('business_settings')
          .select('*')
          .limit(1)
          .maybeSingle();
        if (alive) {
          setError(e ? (e.code === 'PGRST205' || e.code === '42P01' ? 'setup' : 'failed') : null);
          setSettings((data as BusinessSettings) ?? null);
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [reloadKey]);

  const reload = () => setReloadKey((k) => k + 1);

  return { settings, loading, error, reload };
}
