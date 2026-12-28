import { Form } from '@inertiajs/react';
import { ExternalLink, FileCheck2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import VillageLayout from '../../layouts/VillageLayout';
import type { CitizenRequest } from '../../types/desa';

const SERVICE_CATALOG = [
    {
        id: 'Surat Keterangan Domisili',
        title: 'Surat Keterangan Domisili',
        desc: 'Pengurusan keterangan tempat tinggal warga Desa Atu-Atu.',
    },
    {
        id: 'Surat Keterangan Usaha (SKU)',
        title: 'Surat Keterangan Usaha (SKU)',
        desc: 'Keterangan legalitas usaha mikro/UMKM warga untuk perbankan & perizinan.',
    },
    {
        id: 'Surat Keterangan Tidak Mampu (SKTM)',
        title: 'Surat Keterangan Tidak Mampu (SKTM)',
        desc: 'Rekomendasi layanan pendidikan, kesehatan, dan bantuan sosial.',
    },
    {
        id: 'Surat Pengantar KTP / KK',
        title: 'Surat Pengantar KTP / KK',
        desc: 'Pengantar administrasi kependudukan ke Disdukcapil Tanah Laut.',
    },
    {
        id: 'Surat Keterangan Kelahiran / Kematian',
        title: 'Kelahiran / Kematian',
        desc: 'Pencatatan peristiwa kependudukan & pengantar akta.',
    },
];

interface Props {
    tracked: CitizenRequest | null;
    ticketQuery: string;
    totalCount: number;
}

export default function LayananMandiri({ tracked, ticketQuery, totalCount }: Props) {
    const [selectedService, setSelectedService] = useState<string>(SERVICE_CATALOG[0].id);

    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                            Layanan Mandiri Warga Desa Atu-Atu
                        </h1>
                        <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                            Menu layanan digital akan dihubungkan ke link aplikasi layanan resmi ({totalCount}{' '}
                            permohonan tercatat).
                        </p>
                    </div>
                </div>

                {/* Service Catalog */}
                <div className="mt-6 rounded-2xl border border-[#d6ebde] bg-[#eef8f1] p-5 shadow-sm dark:border-[#213a2d] dark:bg-[#13241b]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            <Sparkles className="h-4 w-4 text-orange-500" />
                            Daftar Layanan Administrasi Surat
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#547b67] dark:text-[#8eb19e]">
                            <ExternalLink className="h-3.5 w-3.5" />
                            Menunggu Tautan Aplikasi Layanan
                        </span>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        {SERVICE_CATALOG.map((svc) => (
                            <div
                                key={svc.id}
                                aria-disabled="true"
                                className="flex cursor-not-allowed flex-col justify-between rounded-xl border border-[#d6ebde] bg-white/80 p-3.5 text-left opacity-70 dark:border-[#213a2d] dark:bg-[#112018]/70"
                            >
                                <div>
                                    <FileCheck2 className="h-4 w-4 text-[#638c77]" />
                                    <div className="mt-2 text-xs font-bold text-[#1f4d38] dark:text-[#cbe3d5]">
                                        {svc.title}
                                    </div>
                                    <p className="mt-1 line-clamp-2 text-[11px] text-[#547b67] dark:text-[#8eb19e]">
                                        {svc.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-12">
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-7">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            Form Pengajuan Surat Baru
                        </h2>
                        <Form action="/layanan-mandiri" method="post" className="mt-5 space-y-4">
                            <div>
                                <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                    Jenis Surat
                                </label>
                                <select
                                    name="letter_type"
                                    value={selectedService}
                                    onChange={(e) => setSelectedService(e.target.value)}
                                    required
                                    className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2.5 text-sm text-[#13422e] focus:border-orange-500 focus:outline-none dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                >
                                    <option value="Surat Keterangan Domisili">Surat Keterangan Domisili</option>
                                    <option value="Surat Keterangan Usaha (SKU)">Surat Keterangan Usaha (SKU)</option>
                                    <option value="Surat Keterangan Tidak Mampu (SKTM)">
                                        Surat Keterangan Tidak Mampu (SKTM)
                                    </option>
                                    <option value="Surat Pengantar KTP / KK">Surat Pengantar KTP / KK</option>
                                    <option value="Surat Keterangan Kelahiran / Kematian">
                                        Surat Keterangan Kelahiran / Kematian
                                    </option>
                                </select>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                        Nama Lengkap Pemohon
                                    </label>
                                    <input
                                        type="text"
                                        name="applicant_name"
                                        required
                                        className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                        4 Digit Terakhir NIK
                                    </label>
                                    <input
                                        type="text"
                                        name="nik_last4"
                                        maxLength={4}
                                        required
                                        placeholder="contoh: 0012"
                                        className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                    />
                                </div>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                        No. WhatsApp / HP
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        required
                                        placeholder="08xxxxxxxxxx"
                                        className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                        Alamat (Dusun / RT / RW)
                                    </label>
                                    <input
                                        type="text"
                                        name="address"
                                        required
                                        placeholder="RT 003 RW 001 Desa Atu-Atu"
                                        className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                    Keperluan
                                </label>
                                <textarea
                                    name="purpose"
                                    rows={3}
                                    required
                                    className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                />
                            </div>
                            <button
                                type="submit"
                                className="rounded-xl bg-orange-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700"
                            >
                                Kirim Permohonan Surat
                            </button>
                        </Form>
                    </div>

                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-5">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            Lacak Status Tiket Surat
                        </h2>
                        <Form action="/layanan-mandiri" method="get" className="mt-4 flex gap-2">
                            <input
                                type="text"
                                name="tiket"
                                defaultValue={ticketQuery}
                                placeholder="Masukkan kode tiket (SRT-xxxxxx)"
                                className="w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                            />
                            <button
                                type="submit"
                                className="rounded-xl bg-[#1b5e42] px-4 py-2 text-sm font-bold text-white dark:bg-[#257452]"
                            >
                                Cek
                            </button>
                        </Form>

                        {tracked ? (
                            <div className="mt-5 rounded-xl border border-[#bfe3cd] bg-[#eef8f1] p-4 text-sm dark:border-[#244533] dark:bg-[#162b20]">
                                <div className="font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                    Tiket: {tracked.ticket_code}
                                </div>
                                <div className="mt-1 text-[#2b5842] dark:text-[#cbe3d5]">{tracked.letter_type}</div>
                                <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                    Pemohon: {tracked.applicant_name}
                                </div>
                                <div className="mt-3">
                                    Status:{' '}
                                    <span className="rounded-full bg-[#1b5e42] px-2.5 py-0.5 text-xs font-bold uppercase text-white dark:bg-[#257452]">
                                        {tracked.status}
                                    </span>
                                </div>
                                {tracked.admin_notes && (
                                    <div className="mt-2 text-xs text-[#2b5842] dark:text-[#cbe3d5]">
                                        Catatan Petugas: {tracked.admin_notes}
                                    </div>
                                )}
                            </div>
                        ) : (
                            ticketQuery && (
                                <div className="mt-4 rounded-xl bg-rose-50 p-3 text-xs text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                                    Kode tiket "{ticketQuery}" tidak ditemukan.
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>
        </VillageLayout>
    );
}
