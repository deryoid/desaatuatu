import { useMemo, useState } from 'react';
import VillageLayout from '../../layouts/VillageLayout';
import type { HealthStatistic } from '../../types/desa';

export default function Health({ healthStats }: { healthStats: HealthStatistic[] }) {
    const [activeCat, setActiveCat] = useState<string>('semua');

    const categories = useMemo(() => {
        const set = new Set<string>();
        for (const h of healthStats) {
            if (h.category) set.add(h.category);
        }
        return ['semua', ...Array.from(set)];
    }, [healthStats]);

    const filtered = useMemo(() => {
        if (activeCat === 'semua') return healthStats;
        return healthStats.filter((h) => h.category === activeCat);
    }, [healthStats, activeCat]);

    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
                <div className="rounded-3xl border border-[#d2eadc] bg-gradient-to-br from-[#eaf7ef] via-white to-[#fff5ed] p-5 shadow-sm dark:border-[#1f372b] dark:from-[#12241b] dark:via-[#101e17] dark:to-[#1c1a15] sm:p-7">
                    <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                        Layanan Kesehatan Masyarakat
                    </span>
                    <h1 className="mt-2.5 text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                        Data Kesehatan, Posyandu & Status Gizi Balita (2025)
                    </h1>
                    <p className="mt-1 text-sm text-[#436b57] dark:text-[#9cb9a9]">
                        Pemantauan kesehatan ibu hamil, balita, dan layanan Posyandu Desa Atu-Atu.
                    </p>
                </div>

                <div className="mt-6 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setActiveCat(cat)}
                            className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold capitalize transition ${
                                activeCat === cat
                                    ? 'bg-[#1b5e42] text-white shadow-sm dark:bg-[#257452]'
                                    : 'border border-[#d5ebde] bg-white text-[#23543e] hover:border-orange-300 dark:border-[#223a2e] dark:bg-[#12221a] dark:text-[#bdd9c9]'
                            }`}
                        >
                            {cat === 'semua' ? 'Semua Indikator' : cat.replaceAll('_', ' ')}
                        </button>
                    ))}
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {filtered.map((h) => (
                        <div
                            key={h.id}
                            className="rounded-2xl border border-[#d6ebde] bg-white p-5 shadow-sm transition hover:border-orange-300 dark:border-[#213a2d] dark:bg-[#112018]"
                        >
                            <span className="rounded-full bg-[#e8f6ed] px-2.5 py-0.5 text-[11px] font-bold uppercase text-[#1b5e42] dark:bg-[#193527] dark:text-emerald-300">
                                {h.category.replaceAll('_', ' ')}
                            </span>
                            <div className="mt-3 text-3xl font-extrabold tabular-nums text-[#14422e] dark:text-orange-300">
                                {h.value_number.toLocaleString('id-ID')}{' '}
                                <span className="text-sm font-medium text-[#547b67] dark:text-[#8eb19e]">{h.unit}</span>
                            </div>
                            <div className="mt-1 font-bold text-[#14422e] dark:text-[#ecf7f0]">{h.label}</div>
                            {h.notes && (
                                <p className="mt-2 text-xs leading-relaxed text-[#4f7763] dark:text-[#96b5a4]">
                                    {h.notes}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </VillageLayout>
    );
}
