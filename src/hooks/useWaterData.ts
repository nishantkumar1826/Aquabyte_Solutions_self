import { useEffect, useState } from "react";
import { fetchWaterData, type WaterData } from "@/lib/api";

export function useWaterData(pollMs = 4000) {
  const [data, setData] = useState<WaterData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async (silent = false) => {
      try {
        if (!silent) setLoading(true);
        const d = await fetchWaterData();
        if (active) setData(d);
      } catch (e) {
        if (active) setError(e instanceof Error ? e.message : "Failed to load");
      } finally {
        if (active && !silent) setLoading(false);
      }
    };
    load();
    const id = setInterval(() => load(true), pollMs);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [pollMs]);

  return { data, loading, error };
}
