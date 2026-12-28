import { Form } from '@inertiajs/react';
import VillageLayout, { formatRupiah } from '../../layouts/VillageLayout';
import type { SocialAssistanceRecipient } from '../../types/desa';

interface Props {
    recipients: SocialAssistanceRecipient[];
    search: string;
}

export default function Bansos({ recipients, search }: Props) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Daftar Penerima Bantuan Sosial & BLT-DD (2025)
                </h1>
                <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                    Transparansi penyaluran BLT Dana Desa dan bantuan sosial warga Desa Atu-Atu.
                </p>

                <Form action="/bansos" method="get" className="mt-6 flex max-w-md gap-2">
                    <input
                        type="text"
                        name="q"
                        defaultValue={search}
                        placeholder="Cari nama penerima..."
                        className="w-full rounded-xl border border-[#cbe3d4] bg-white px-4 py-2 text-sm text-[#13422e] focus:border-orange-500 focus:outline-none dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                    />
                    <button
                        type="submit"
                        className="rounded-xl bg-[#1b5e42] px-5 py-2 text-sm font-bold text-white hover:bg-[#144732] dark:bg-[#257452]"
                    >
                        Cari
                    </button>
                </Form>

                <div className="mt-6 overflow-x-auto rounded-2xl border border-[#d6ebde] bg-white shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-[#eef8f1] text-xs uppercase text-[#547b67] dark:bg-[#16291f] dark:text-[#8eb19e]">
                            <tr>
                                <th className="px-5 py-3">Program</th>
                                <th className="px-5 py-3">Nama Penerima</th>
                                <th className="px-5 py-3">NIK (Terlindungi)</th>
                                <th className="px-5 py-3">Dusun / RT</th>
                                <th className="px-5 py-3">Nominal</th>
                                <th className="px-5 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#eaf5ee] dark:divide-[#1d3428]">
                            {recipients.map((r) => (
                                <tr key={r.id}>
                                    <td className="px-5 py-3 font-bold text-[#1b5e42] dark:text-emerald-300">
                                        {r.program_name}
                                    </td>
                                    <td className="px-5 py-3 font-semibold text-[#13422e] dark:text-[#ecf7f0]">
                                        {r.recipient_name}
                                    </td>
                                    <td className="px-5 py-3 font-mono text-xs text-[#547b67] dark:text-[#8eb19e]">
                                        {r.masked_nik}
                                    </td>
                                    <td className="px-5 py-3 text-[#4b745f] dark:text-[#98b8a6]">{r.dusun_rt}</td>
                                    <td className="px-5 py-3 font-semibold tabular-nums">{formatRupiah(r.amount)}</td>
                                    <td className="px-5 py-3">
                                        <span className="rounded-full bg-[#e6f5ec] px-2.5 py-0.5 text-xs font-bold text-[#1b5e42] dark:bg-[#193527] dark:text-emerald-300">
                                            {r.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </VillageLayout>
    );
}
