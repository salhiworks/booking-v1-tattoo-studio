import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import { businessToday, dateKey, resolveTimeZone } from './businessTime';

/**
 * Today's date key (YYYY-MM-DD) on the studio's clock, from
 * business_settings.time_zone. Falls back to the device date only while the
 * setting loads or when it cannot be read or is not valid.
 */
export function useBusinessToday(): string {
  const [timeZone, setTimeZone] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    supabase
      .from('business_settings')
      .select('time_zone')
      .limit(1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!alive || error) return;
        setTimeZone(resolveTimeZone(data as { time_zone?: string | null } | null));
      });
    return () => {
      alive = false;
    };
  }, []);

  return dateKey(timeZone ? businessToday(timeZone) : new Date());
}
