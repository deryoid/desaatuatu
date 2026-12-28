import { Form } from '@inertiajs/react';
import VillageLayout from '../../layouts/VillageLayout';
import type { Complaint } from '../../types/desa';

export default function Pengaduan({ complaints }: { complaints: Complaint[] }) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Ruang Lapor & Aspirasi Warga
                </h1>
                <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                    Sampaikan keluhan, usulan pembangunan, atau informasi gangguan lingkungan di Desa Atu-Atu.
                </p>

                <div className="mt-8 grid gap-8 lg:grid-cols-12">
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-6">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Buat Laporan Baru</h2>
                        <Form action="/pengaduan" method="post" className="mt-5 space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                        Nama Pelapor
                                    </label>
                                    <input
                                        type="text"
                                        name="reporter_name"
                                        required
                                        className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                        No. HP / WhatsApp
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        required
                                        className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                    />
                                </div>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                        Kategori
                                    </label>
                                    <select
                                        name="category"
                                        required
                                        className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                    >
                                        <option value="Infrastruktur">Infrastruktur & Jalan</option>
                                        <option value="Pelayanan">Pelayanan Publik</option>
                                        <option value="Keamanan">Keamanan & Linmas</option>
                                        <option value="Kesehatan">Kesehatan & Kebersihan</option>
                                        <option value="Lainnya">Lainnya</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                        Lokasi Kejadian (RT/Dusun)
                                    </label>
                                    <input
                                        type="text"
                                        name="location"
                                        placeholder="RT 003 / Dusun I"
                                        className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                    Judul Laporan
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    required
                                    className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                    Uraian Lengkap
                                </label>
                                <textarea
                                    name="description"
                                    rows={4}
                                    required
                                    className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                />
                            </div>
                            <button
                                type="submit"
                                className="rounded-xl bg-orange-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-orange-700"
                            >
                                Kirim Laporan
                            </button>
                        </Form>
                    </div>

                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-6">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            Riwayat Laporan Terbaru
                        </h2>
                        <div className="mt-4 space-y-3">
                            {complaints.length === 0 ? (
                                <p className="text-sm text-[#547b67] dark:text-[#8eb19e]">
                                    Belum ada pengaduan warga yang masuk.
                                </p>
                            ) : (
                                complaints.map((c) => (
                                    <div
                                        key={c.id}
                                        className="rounded-xl border border-[#e3f2e9] bg-[#f7fcf9] p-4 dark:border-[#1e3529] dark:bg-[#15281f]"
                                    >
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="font-mono font-bold text-orange-600 dark:text-orange-400">
                                                {c.ticket_code}
                                            </span>
                                            <span className="rounded-full bg-[#1b5e42] px-2.5 py-0.5 font-bold uppercase text-white dark:bg-[#257452]">
                                                {c.status}
                                            </span>
                                        </div>
                                        <div className="mt-1.5 font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                            {c.title}
                                        </div>
                                        <p className="mt-1 text-xs text-[#4b745f] dark:text-[#98b8a6]">
                                            {c.description}
                                        </p>
                                        {c.response_notes && (
                                            <div className="mt-2 rounded-lg bg-[#e6f5ec] p-2 text-xs text-[#194d36] dark:bg-[#193527] dark:text-emerald-200">
                                                Tindak Lanjut: {c.response_notes}
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </VillageLayout>
    );
}
