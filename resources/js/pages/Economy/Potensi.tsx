import VillageLayout, { formatRupiah } from '../../layouts/VillageLayout';
import type { FacilityPotential } from '../../types/desa';

export default function Potensi({ potentials }: { potentials: FacilityPotential[] }) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Potensi Pertanian, Peternakan & Sumber Daya Desa
                </h1>
                <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                    Data komoditas unggulan Desa Atu-Atu: Durian, Pisang, Sapi, Ayam Broiler, dan Walet.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {potentials.map((p) => (
                        <div
                            key={p.id}
                            className="rounded-2xl border border-[#d6ebde] bg-white p-5 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]"
                        >
                            <span className="rounded-full bg-[#e8f5ed] px-2.5 py-0.5 text-xs font-bold uppercase text-[#1a553c] dark:bg-[#193527] dark:text-emerald-300">
                                {p.category.replace('_', ' ')}
                            </span>
                            <h2 className="mt-2 text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">{p.name}</h2>
                            <div className="mt-1 text-sm font-bold text-orange-600 dark:text-orange-400">
                                {p.quantity.toLocaleString('id-ID')} {p.unit}
                            </div>
                            {p.production_value > 10000 && (
                                <div className="mt-1 text-xs font-semibold text-[#1f6a4a] dark:text-emerald-300">
                                    Nilai Produksi: {formatRupiah(p.production_value)}
                                </div>
                            )}
                            {p.notes && <p className="mt-2 text-xs text-[#4b745f] dark:text-[#98b8a6]">{p.notes}</p>}
                        </div>
                    ))}
                </div>
            </div>
        </VillageLayout>
    );
}
