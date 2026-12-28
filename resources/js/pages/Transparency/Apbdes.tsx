import VillageLayout, { formatRupiah } from '../../layouts/VillageLayout';
import type { ApbdesYear } from '../../types/desa';

export default function Apbdes({ years }: { years: ApbdesYear[] }) {
    const active = years[0];
    const incomes = active?.items?.filter((i) => i.type === 'pendapatan') || [];
    const expenses = active?.items?.filter((i) => i.type === 'belanja') || [];

    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Transparansi APBDes Desa Atu-Atu Tahun {active?.year || 2025}
                </h1>
                {active?.notes && <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">{active.notes}</p>}

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-5 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-xs font-bold uppercase text-[#547b67] dark:text-[#8eb19e]">
                            Total Pendapatan
                        </div>
                        <div className="mt-1 text-2xl font-extrabold tabular-nums text-[#13422e] dark:text-[#ecf7f0]">
                            {formatRupiah(active?.total_income || 0)}
                        </div>
                    </div>
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-5 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-xs font-bold uppercase text-[#547b67] dark:text-[#8eb19e]">
                            Total Belanja
                        </div>
                        <div className="mt-1 text-2xl font-extrabold tabular-nums text-orange-600 dark:text-orange-400">
                            {formatRupiah(active?.total_expense || 0)}
                        </div>
                    </div>
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-5 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-xs font-bold uppercase text-[#547b67] dark:text-[#8eb19e]">
                            Realisasi PBB-P2
                        </div>
                        <div className="mt-1 text-2xl font-extrabold tabular-nums text-[#1f6a4a] dark:text-emerald-300">
                            {active?.pbb_realization_pct}%{' '}
                            <span className="text-xs font-medium text-[#547b67] dark:text-[#8eb19e]">
                                dari {formatRupiah(active?.pbb_target || 0)}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-2">
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            Rincian Pendapatan Desa
                        </h2>
                        <div className="mt-4 space-y-4">
                            {incomes.map((item) => (
                                <div key={item.id} className="border-b border-[#eaf5ee] pb-3 dark:border-[#1d3428]">
                                    <div className="flex justify-between gap-2 text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                        <span>{item.name}</span>
                                        <span className="shrink-0 tabular-nums text-[#1b5e42] dark:text-emerald-300">
                                            {formatRupiah(item.budget_amount)}
                                        </span>
                                    </div>
                                    <div className="mt-1 text-xs text-[#547b67] dark:text-[#8eb19e]">
                                        Kategori: {item.category} • Realisasi: {formatRupiah(item.realized_amount)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Rincian Belanja Desa</h2>
                        <div className="mt-4 space-y-4">
                            {expenses.map((item) => {
                                const pct = Math.round((item.realized_amount / (item.budget_amount || 1)) * 100);
                                return (
                                    <div key={item.id} className="border-b border-[#eaf5ee] pb-4 dark:border-[#1d3428]">
                                        <div className="flex justify-between gap-2 text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                            <span>{item.name}</span>
                                            <span className="shrink-0 tabular-nums text-orange-600 dark:text-orange-400">
                                                {formatRupiah(item.budget_amount)}
                                            </span>
                                        </div>
                                        <div className="mt-1 flex justify-between text-xs text-[#547b67] dark:text-[#8eb19e]">
                                            <span>Realisasi: {formatRupiah(item.realized_amount)}</span>
                                            <span>{pct}%</span>
                                        </div>
                                        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#e8f5ed] dark:bg-[#192f24]">
                                            <div
                                                className="h-full rounded-full bg-orange-500"
                                                style={{ width: `${pct}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </VillageLayout>
    );
}
