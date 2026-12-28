import { Link } from '@inertiajs/react';
import { FileCheck2 } from 'lucide-react';
import VillageLayout from '../../layouts/VillageLayout';
import type { PageData } from '../../types/desa';

export default function PPID({ pages }: { pages: PageData[] }) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="rounded-3xl border border-[#cde6d7] bg-gradient-to-r from-[#e7f6ec] via-white to-[#fff4eb] p-8 shadow-sm dark:border-[#213a2d] dark:from-[#12241b] dark:via-[#101e17] dark:to-[#1c1914]">
                    <div className="flex items-center gap-3">
                        <FileCheck2 className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                        <div>
                            <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                                PPID Desa Atu-Atu
                            </h1>
                            <p className="mt-1 text-sm text-[#436b57] dark:text-[#9cb9a9]">
                                Pejabat Pengelola Informasi dan Dokumentasi Pemerintah Desa Atu-Atu
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {pages.map((p) => (
                        <Link
                            key={p.id}
                            href={`/halaman/${p.slug}`}
                            className="rounded-2xl border border-[#d6ebde] bg-white p-6 transition hover:border-orange-300 hover:shadow-md dark:border-[#213a2d] dark:bg-[#112018]"
                        >
                            <h2 className="font-bold text-[#13422e] dark:text-[#ecf7f0]">{p.title}</h2>
                            {p.summary && (
                                <p className="mt-2 text-sm text-[#4b745f] dark:text-[#98b8a6]">{p.summary}</p>
                            )}
                            <span className="mt-4 inline-block text-xs font-bold text-orange-600 dark:text-orange-400">
                                Baca Selengkapnya →
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </VillageLayout>
    );
}
