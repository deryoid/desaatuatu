import VillageLayout from '../../layouts/VillageLayout';
import type { LegalProduct } from '../../types/desa';

export default function Regulasi({ legals }: { legals: LegalProduct[] }) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Produk Hukum & Regulasi Desa Atu-Atu
                </h1>
                <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                    Daftar Peraturan Desa (Perdes), Peraturan Kepala Desa, dan SK Kepala Desa.
                </p>

                <div className="mt-8 space-y-4">
                    {legals.map((l) => (
                        <div
                            key={l.id}
                            className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]"
                        >
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-[#1b5e42] px-3 py-1 text-xs font-bold uppercase text-white dark:bg-[#257452]">
                                    {l.type.replace('_', ' ')}
                                </span>
                                <span className="text-xs font-bold text-orange-600 dark:text-orange-400">
                                    {l.number}
                                </span>
                            </div>
                            <h2 className="mt-2 text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">{l.title}</h2>
                            {l.summary && (
                                <p className="mt-2 text-sm text-[#4b745f] dark:text-[#98b8a6]">{l.summary}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </VillageLayout>
    );
}
