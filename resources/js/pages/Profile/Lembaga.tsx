import VillageLayout from '../../layouts/VillageLayout';
import type { Institution } from '../../types/desa';

export default function Lembaga({ institutions }: { institutions: Institution[] }) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Lembaga Kemasyarakatan & Kelembagaan Desa
                </h1>
                <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                    BPD, PKK, Karang Taruna, Kelompok Tani, BUMDes, dan Satgas Linmas Desa Atu-Atu
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    {institutions.map((inst) => (
                        <div
                            key={inst.id}
                            className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-bold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                                        {inst.short_name}
                                    </span>
                                    <h2 className="mt-2 text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                        {inst.name}
                                    </h2>
                                </div>
                                <div className="text-right text-xs">
                                    <div className="font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                        {inst.member_count} Pengurus
                                    </div>
                                    <div className="text-[#547b67] dark:text-[#8eb19e]">{inst.unit_count} Unit</div>
                                </div>
                            </div>
                            {inst.description && (
                                <p className="mt-3 text-sm text-[#4b745f] dark:text-[#98b8a6]">{inst.description}</p>
                            )}
                            <div className="mt-4 space-y-1 border-t border-[#eaf5ee] pt-3 text-xs text-[#547b67] dark:border-[#1d3428] dark:text-[#8eb19e]">
                                {inst.address && <div>Alamat: {inst.address}</div>}
                                {inst.legal_basis && <div>Dasar Hukum: {inst.legal_basis}</div>}
                            </div>
                            {inst.members && inst.members.length > 0 && (
                                <div className="mt-4 border-t border-[#eaf5ee] pt-3 dark:border-[#1d3428]">
                                    <div className="text-xs font-bold text-[#2b5842] dark:text-[#cbe3d5]">
                                        Daftar Anggota Terdata:
                                    </div>
                                    <ul className="mt-1.5 space-y-1 text-xs text-[#4b745f] dark:text-[#98b8a6]">
                                        {inst.members.map((m) => (
                                            <li key={m.id}>
                                                • {m.name} ({m.role} - {m.education})
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </VillageLayout>
    );
}
