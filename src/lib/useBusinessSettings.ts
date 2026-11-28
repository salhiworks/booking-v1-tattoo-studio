import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import type { BusinessSettings } from './types';

export function useBusinessSettings() {
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let alive = true;
    setError(false);
    (async () => {
      try {
        const { data, error: e } = await supabase
          .from('business_settings')
          .select('*')
          .limit(1)
          .maybeSingle();
        if (alive) {
          setError(!!e);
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
