import VillageLayout, { formatRupiah } from '../../layouts/VillageLayout';
import type { DevelopmentProject } from '../../types/desa';

export default function Pembangunan({ projects }: { projects: DevelopmentProject[] }) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Pembangunan & Kegiatan Desa Atu-Atu
                </h1>
                <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                    Pemantauan realisasi fisik dan anggaran kegiatan pembangunan desa.
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    {projects.map((p) => (
                        <div
                            key={p.id}
                            className="overflow-hidden rounded-2xl border border-[#d6ebde] bg-white shadow-sm dark:border-[#213a2d] dark:bg-[#112018]"
                        >
                            {p.image_url && (
                                <div className="aspect-[16/9] w-full overflow-hidden bg-[#e8f5ed] dark:bg-[#162b20]">
                                    <img
                                        src={p.image_url}
                                        alt={p.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            )}
                            <div className="p-6">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <span className="rounded-full bg-[#e8f5ed] px-3 py-1 text-xs font-bold text-[#1a553c] dark:bg-[#193527] dark:text-emerald-300">
                                        {p.funding_source} • {p.year}
                                    </span>
                                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                                        {p.status} ({p.progress_pct}%)
                                    </span>
                                </div>
                                <h2 className="mt-3 text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">{p.title}</h2>
                                <div className="mt-1 text-xs font-medium text-[#547b67] dark:text-[#8eb19e]">
                                    Lokasi: {p.location}
                                </div>
                                {p.description && (
                                    <p className="mt-3 text-sm text-[#4b745f] dark:text-[#98b8a6]">{p.description}</p>
                                )}
                                <div className="mt-4 flex items-center justify-between border-t border-[#eaf5ee] pt-3 text-sm dark:border-[#1d3428]">
                                    <span className="text-[#547b67] dark:text-[#8eb19e]">Anggaran</span>
                                    <span className="font-extrabold tabular-nums text-[#13422e] dark:text-[#ecf7f0]">
                                        {formatRupiah(p.budget_amount)}
                                    </span>
                                </div>
                                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#e8f5ed] dark:bg-[#192f24]">
                                    <div
                                        className="h-full rounded-full bg-[#2a7d58]"
                                        style={{ width: `${p.progress_pct}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </VillageLayout>
    );
}
