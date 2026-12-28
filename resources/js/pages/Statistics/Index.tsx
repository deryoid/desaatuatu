import { useState } from 'react';
import VillageLayout from '../../layouts/VillageLayout';
import type { PopulationStatistic } from '../../types/desa';

interface Props {
    stats: PopulationStatistic[];
    activeTab: string;
}

const CATEGORIES = [
    { key: 'pendidikan_kk', label: 'Pendidikan dalam KK' },
    { key: 'pekerjaan', label: 'Pekerjaan Penduduk' },
    { key: 'agama', label: 'Agama' },
    { key: 'etnis', label: 'Etnis / Suku' },
    { key: 'rentang_umur', label: 'Rentang Umur' },
    { key: 'tenaga_kerja', label: 'Tenaga Kerja' },
    { key: 'calon_pemilih', label: 'Calon Pemilih (DPT)' },
    { key: 'jenis_kelamin', label: 'Jenis Kelamin' },
    { key: 'kewarganegaraan', label: 'Warga Negara' },
];

export default function StatisticsIndex({ stats, activeTab }: Props) {
    const [tab, setTab] = useState(activeTab || 'pendidikan_kk');

    const filtered = stats.filter((s) => s.category === tab);
    const totalMale = filtered.reduce((acc, s) => acc + s.male_count, 0);
    const totalFemale = filtered.reduce((acc, s) => acc + s.female_count, 0);
    const grandTotal = filtered.reduce((acc, s) => acc + s.total_count, 0) || 1;
    const maxVal = Math.max(...filtered.map((s) => s.total_count), 1);
    const topGroup = filtered.reduce<PopulationStatistic | null>(
        (best, item) => (!best || item.total_count > best.total_count ? item : best),
        null,
    );
    const maleShare = ((totalMale / grandTotal) * 100).toFixed(1);
    const femaleShare = ((totalFemale / grandTotal) * 100).toFixed(1);

    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
                <div className="rounded-3xl border border-[#d2eadc] bg-gradient-to-br from-[#eaf7ef] via-white to-[#fff5ed] p-5 shadow-sm dark:border-[#1f372b] dark:from-[#12241b] dark:via-[#101e17] dark:to-[#1c1a15] sm:p-7">
                    <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                        Profil Data Kependudukan
                    </span>
                    <h1 className="mt-2.5 text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                        Statistik Kependudukan Desa Atu-Atu (2025)
                    </h1>
                    <p className="mt-1 text-sm text-[#436b57] dark:text-[#9cb9a9]">
                        Data resmi Prodeskel Desa Atu-Atu (Total 3.549 jiwa • 1.047 Kepala Keluarga) terintegrasi secara
                        real-time.
                    </p>
                </div>

                {/* Responsive Summary KPI Cards */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#547b67] dark:text-[#8eb19e]">
                            Total Kategori Ini
                        </div>
                        <div className="mt-1 text-xl font-extrabold tabular-nums text-[#14422e] dark:text-[#ecf7f0] sm:text-2xl">
                            {filtered.reduce((acc, s) => acc + s.total_count, 0).toLocaleString('id-ID')}
                        </div>
                        <div className="mt-0.5 text-xs text-[#5c8470] dark:text-[#86a895]">
                            {filtered.length} kelompok terdata
                        </div>
                    </div>
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#547b67] dark:text-[#8eb19e]">
                            Laki-Laki
                        </div>
                        <div className="mt-1 text-xl font-extrabold tabular-nums text-[#1f6a4a] dark:text-emerald-300 sm:text-2xl">
                            {totalMale.toLocaleString('id-ID')}
                        </div>
                        <div className="mt-0.5 text-xs text-[#5c8470] dark:text-[#86a895]">{maleShare}% proporsi</div>
                    </div>
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#547b67] dark:text-[#8eb19e]">
                            Perempuan
                        </div>
                        <div className="mt-1 text-xl font-extrabold tabular-nums text-orange-600 dark:text-orange-400 sm:text-2xl">
                            {totalFemale.toLocaleString('id-ID')}
                        </div>
                        <div className="mt-0.5 text-xs text-[#5c8470] dark:text-[#86a895]">{femaleShare}% proporsi</div>
                    </div>
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#547b67] dark:text-[#8eb19e]">
                            Kelompok Terbanyak
                        </div>
                        <div className="mt-1 truncate text-base font-extrabold text-[#14422e] dark:text-[#ecf7f0] sm:text-lg">
                            {topGroup ? topGroup.label : '-'}
                        </div>
                        <div className="mt-0.5 text-xs text-[#5c8470] dark:text-[#86a895]">
                            {topGroup ? `${topGroup.total_count.toLocaleString('id-ID')} jiwa` : 'Tidak ada data'}
                        </div>
                    </div>
                </div>

                {/* Swipeable Category Tabs on Mobile, Wrapped on Tablet/Desktop */}
                <div className="mt-6 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
                    {CATEGORIES.map((c) => (
                        <button
                            key={c.key}
                            type="button"
                            onClick={() => setTab(c.key)}
                            className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition ${
                                tab === c.key
                                    ? 'bg-[#1b5e42] text-white shadow-sm dark:bg-[#257452]'
                                    : 'border border-[#d5ebde] bg-white text-[#23543e] hover:border-orange-300 hover:bg-[#f2faf5] dark:border-[#223a2e] dark:bg-[#12221a] dark:text-[#bdd9c9] dark:hover:bg-[#192f24]'
                            }`}
                        >
                            {c.label}
                        </button>
                    ))}
                </div>

                {/* Visual Chart + Responsive Data Table */}
                <div className="mt-6 grid gap-6 lg:grid-cols-12">
                    <div className="min-w-0 rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] sm:p-6 lg:col-span-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="text-base font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                Grafik Distribusi — {CATEGORIES.find((c) => c.key === tab)?.label}
                            </h2>
                            <div className="flex items-center gap-3 text-[11px] font-semibold">
                                <span className="inline-flex items-center gap-1 text-[#1f6a4a] dark:text-emerald-300">
                                    <span className="h-2.5 w-2.5 rounded-full bg-[#2a7d58]" />L
                                </span>
                                <span className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400">
                                    <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />P
                                </span>
                            </div>
                        </div>

                        <div className="mt-5 space-y-4">
                            {filtered.map((item) => {
                                const widthPct = Math.round((item.total_count / maxVal) * 100);
                                const sharePct = ((item.total_count / grandTotal) * 100).toFixed(1);
                                const maleBarPct =
                                    item.total_count > 0 ? Math.round((item.male_count / item.total_count) * 100) : 50;
                                return (
                                    <div key={item.id}>
                                        <div className="flex items-baseline justify-between gap-3 text-xs font-semibold">
                                            <span className="min-w-0 flex-1 break-words text-[#23503b] dark:text-[#d0e7da]">
                                                {item.label}
                                            </span>
                                            <span className="shrink-0 tabular-nums text-[#14422e] dark:text-[#ecf7f0]">
                                                {item.total_count.toLocaleString('id-ID')}{' '}
                                                <span className="text-[#59826d] dark:text-[#8fb19f]">
                                                    ({sharePct}%)
                                                </span>
                                            </span>
                                        </div>
                                        <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-[#e8f5ed] dark:bg-[#192f24]">
                                            <div
                                                className="flex h-full overflow-hidden rounded-full transition-all"
                                                style={{ width: `${Math.max(widthPct, 3)}%` }}
                                            >
                                                <div
                                                    className="h-full bg-[#2a7d58]"
                                                    style={{ width: `${maleBarPct}%` }}
                                                />
                                                <div
                                                    className="h-full bg-orange-500"
                                                    style={{ width: `${100 - maleBarPct}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="min-w-0 rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] sm:p-6 lg:col-span-6">
                        <h2 className="text-base font-bold text-[#13422e] dark:text-[#ecf7f0]">Tabel Rincian Data</h2>

                        {/* Mobile Stacked Cards */}
                        <div className="mt-4 space-y-2.5 sm:hidden">
                            {filtered.map((item) => (
                                <div
                                    key={item.id}
                                    className="rounded-xl border border-[#e0f1e7] bg-[#f7fcf9] p-3.5 dark:border-[#1e3529] dark:bg-[#15281f]"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                            {item.label}
                                        </div>
                                        <span className="shrink-0 rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-extrabold tabular-nums text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                                            {item.total_count.toLocaleString('id-ID')}
                                        </span>
                                    </div>
                                    <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                                        <div className="rounded-lg bg-white px-2.5 py-1.5 text-[#3b6852] dark:bg-[#101e17] dark:text-[#a8c8b7]">
                                            Laki-laki:{' '}
                                            <span className="font-bold tabular-nums text-[#14422e] dark:text-emerald-300">
                                                {item.male_count.toLocaleString('id-ID')}
                                            </span>
                                        </div>
                                        <div className="rounded-lg bg-white px-2.5 py-1.5 text-[#3b6852] dark:bg-[#101e17] dark:text-[#a8c8b7]">
                                            Perempuan:{' '}
                                            <span className="font-bold tabular-nums text-orange-600 dark:text-orange-400">
                                                {item.female_count.toLocaleString('id-ID')}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Tablet & Desktop Table */}
                        <div className="mt-4 hidden overflow-x-auto sm:block">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b border-[#d9ede1] text-xs uppercase text-[#547b67] dark:border-[#213a2d] dark:text-[#8eb19e]">
                                        <th className="py-2.5 pr-3">Kelompok</th>
                                        <th className="px-3 py-2.5 text-right">Laki-laki</th>
                                        <th className="px-3 py-2.5 text-right">Perempuan</th>
                                        <th className="py-2.5 pl-3 text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#eaf5ee] dark:divide-[#1b3025]">
                                    {filtered.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="transition hover:bg-[#f5fbf7] dark:hover:bg-[#162920]"
                                        >
                                            <td className="py-2.5 pr-3 font-medium text-[#16422f] dark:text-[#dff3e7]">
                                                {item.label}
                                            </td>
                                            <td className="px-3 py-2.5 text-right tabular-nums text-[#466f5a] dark:text-[#a3c2b1]">
                                                {item.male_count.toLocaleString('id-ID')}
                                            </td>
                                            <td className="px-3 py-2.5 text-right tabular-nums text-[#466f5a] dark:text-[#a3c2b1]">
                                                {item.female_count.toLocaleString('id-ID')}
                                            </td>
                                            <td className="py-2.5 pl-3 text-right font-bold tabular-nums text-[#13422e] dark:text-orange-300">
                                                {item.total_count.toLocaleString('id-ID')}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr className="border-t-2 border-[#cce5d6] bg-[#f4faf6] text-xs font-extrabold uppercase text-[#13422e] dark:border-[#284737] dark:bg-[#15281f] dark:text-[#ecf7f0]">
                                        <td className="py-2.5 pr-3">Jumlah Total</td>
                                        <td className="px-3 py-2.5 text-right tabular-nums">
                                            {totalMale.toLocaleString('id-ID')}
                                        </td>
                                        <td className="px-3 py-2.5 text-right tabular-nums">
                                            {totalFemale.toLocaleString('id-ID')}
                                        </td>
                                        <td className="py-2.5 pl-3 text-right tabular-nums text-orange-600 dark:text-orange-400">
                                            {filtered
                                                .reduce((acc, s) => acc + s.total_count, 0)
                                                .toLocaleString('id-ID')}
                                        </td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </VillageLayout>
    );
}
