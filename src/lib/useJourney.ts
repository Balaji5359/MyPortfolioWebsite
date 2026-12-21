import { useEffect, useMemo, useState } from 'react';
import { useSite } from '@/lib/content';
import { getAllCards } from '@/lib/jrfApi';
import { fromLegacy, isMonthKey, normaliseId, yearKey, yearOf, type JourneyConfig, type JourneyMonth, type LegacyCard, type YearSummary } from '@/lib/journey';

/** JRF months saved before the block editor live in the JRF_Experience table. */
let legacyCache: LegacyCard[] | null = null;

export const useJourney = (cfg: JourneyConfig) => {
  const { raw, loaded } = useSite();
  const [legacy, setLegacy] = useState<LegacyCard[] | null>(cfg.kind === 'jrf' ? legacyCache : []);

  const reloadLegacy = () => {
    if (cfg.kind !== 'jrf') return;
    getAllCards().then(r => { legacyCache = r.cards || []; setLegacy(legacyCache); }).catch(() => setLegacy([]));
  };
  useEffect(() => { if (cfg.kind === 'jrf') reloadLegacy(); }, [cfg.kind]); // eslint-disable-line react-hooks/exhaustive-deps

  const months = useMemo(() => {
    const byId = new Map<string, JourneyMonth>();
    (legacy || []).forEach(c => { const m = fromLegacy(c); byId.set(m.id, m); });
    Object.entries(raw).forEach(([k, v]) => {
      if (isMonthKey(cfg, k) && v && typeof v === 'object') {
        const m = v as JourneyMonth; const id = normaliseId(m.id);
        const old = byId.get(id) as (JourneyMonth & { legacyId?: string }) | undefined;
        byId.set(id, { ...m, id, ...(old?.legacyId ? { legacyId: old.legacyId } : {}) });
      }
    });
    return Array.from(byId.values()).sort((a, b) => b.id.localeCompare(a.id));
  }, [raw, legacy, cfg]);

  const years = useMemo(() => {
    const ys = Array.from(new Set(months.map(m => yearOf(m.id))));
    return ys.sort((a, b) => b.localeCompare(a)).map(y => ({
      year: y,
      months: months.filter(m => yearOf(m.id) === y),
      summary: raw[yearKey(cfg, y)] as YearSummary | undefined,
    }));
  }, [months, raw, cfg]);

  return { months, years, ready: loaded && legacy !== null, reloadLegacy };
};
