import VillageLayout from '../../layouts/VillageLayout';
import type { VillageProfile } from '../../types/desa';

export default function IDMSDGs({ profile }: { profile: VillageProfile }) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Status IDM & SDGs Desa Atu-Atu ({profile?.year || 2025})
                </h1>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-xs font-bold uppercase text-[#547b67] dark:text-[#8eb19e]">
                            Indeks Desa Membangun (IDM)
                        </div>
                        <div className="mt-2 text-4xl font-extrabold tabular-nums text-[#13422e] dark:text-[#ecf7f0]">
                            {profile?.idm_score?.toFixed(4)}
                        </div>
                        <span className="mt-3 inline-block rounded-full bg-[#e6f5ec] px-3 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#193527] dark:text-emerald-300">
                            Status: {profile?.idm_status}
                        </span>
                        <p className="mt-4 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                            Mencerminkan ketahanan sosial, ekonomi, dan ekologi Desa Atu-Atu Kecamatan Pelaihari.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-xs font-bold uppercase text-[#547b67] dark:text-[#8eb19e]">
                            Skor SDGs Desa
                        </div>
                        <div className="mt-2 text-4xl font-extrabold tabular-nums text-orange-600 dark:text-orange-400">
                            {profile?.sdgs_score}%
                        </div>
                        <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#e8f5ed] dark:bg-[#192f24]">
                            <div
                                className="h-full rounded-full bg-orange-500"
                                style={{ width: `${profile?.sdgs_score || 74.5}%` }}
                            />
                        </div>
                        <p className="mt-4 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                            Pencapaian pembangunan berkelanjutan desa mencakup layanan kesehatan Posyandu, pendidikan,
                            infrastruktur, dan ekonomi lokal.
                        </p>
                    </div>
                </div>
            </div>
        </VillageLayout>
    );
}
