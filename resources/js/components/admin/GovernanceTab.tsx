import { Form, router } from '@inertiajs/react';
import { useState } from 'react';
import type { HealthStatistic, PopulationStatistic, VillageOfficial } from '../../types/desa';
import ImageUploadField from './ImageUploadField';

interface Props {
    officials: VillageOfficial[];
    populationStats: PopulationStatistic[];
    healthStats: HealthStatistic[];
}

export default function GovernanceTab({ officials, populationStats, healthStats }: Props) {
    const [editingOfficial, setEditingOfficial] = useState<VillageOfficial | null>(null);
    const [editingPop, setEditingPop] = useState<PopulationStatistic | null>(null);
    const [editingHealth, setEditingHealth] = useState<HealthStatistic | null>(null);

    const inputClass =
        'w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] focus:border-orange-500 focus:outline-none dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]';

    return (
        <div className="mt-6 space-y-6">
            {/* Aparatur Desa */}
            <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-5">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            {editingOfficial ? 'Edit Aparatur Desa' : 'Tambah Aparatur Desa'}
                        </h2>
                        {editingOfficial && (
                            <button
                                type="button"
                                onClick={() => setEditingOfficial(null)}
                                className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                    <Form
                        key={editingOfficial ? `off-${editingOfficial.id}` : 'off-new'}
                        action={editingOfficial ? `/admin/aparatur/${editingOfficial.id}` : '/admin/aparatur'}
                        method={editingOfficial ? 'patch' : 'post'}
                        onSuccess={() => setEditingOfficial(null)}
                        className="mt-4 space-y-3"
                    >
                        <input
                            type="text"
                            name="name"
                            defaultValue={editingOfficial?.name ?? ''}
                            placeholder="Nama Lengkap"
                            required
                            className={inputClass}
                        />
                        <input
                            type="text"
                            name="position"
                            defaultValue={editingOfficial?.position ?? ''}
                            placeholder="Jabatan (cth: Kasi Pemerintahan)"
                            required
                            className={inputClass}
                        />
                        <div className="grid grid-cols-2 gap-2">
                            <select
                                name="unit_type"
                                defaultValue={editingOfficial?.unit_type ?? 'pemdes'}
                                className={inputClass}
                            >
                                <option value="pemdes">Perangkat Desa</option>
                                <option value="kadus">Kepala Dusun</option>
                                <option value="staf">Staf Desa</option>
                                <option value="bpd">BPD</option>
                            </select>
                            <input
                                type="text"
                                name="education"
                                defaultValue={editingOfficial?.education ?? ''}
                                placeholder="Pendidikan (S1/SMA)"
                                className={inputClass}
                            />
                        </div>
                        <ImageUploadField
                            name="photo"
                            label="Upload Foto Aparatur"
                            currentUrl={editingOfficial?.photo_url}
                            removeName={editingOfficial ? 'remove_photo' : undefined}
                        />
                        <input
                            type="text"
                            name="photo_url"
                            defaultValue={editingOfficial?.photo_url ?? ''}
                            placeholder="Atau URL Foto eksternal (opsional)"
                            className={inputClass}
                        />
                        <button
                            type="submit"
                            className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white hover:bg-orange-700"
                        >
                            {editingOfficial ? 'Simpan Perubahan' : 'Simpan Aparatur'}
                        </button>
                    </Form>
                </div>
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-7">
                    <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Daftar Aparatur Desa</h2>
                    <div className="mt-4 max-h-72 space-y-2 overflow-y-auto">
                        {officials.map((o) => (
                            <div
                                key={o.id}
                                className="flex items-center justify-between gap-2 rounded-xl border border-[#e3f2e9] p-3 dark:border-[#1e3529]"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    {o.photo_url && (
                                        <img
                                            src={o.photo_url}
                                            alt={o.name}
                                            className="h-10 w-10 shrink-0 rounded-full object-cover"
                                        />
                                    )}
                                    <div className="min-w-0">
                                        <div className="truncate text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                            {o.name}
                                        </div>
                                        <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                            {o.position} • {o.unit_type.toUpperCase()}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setEditingOfficial(o)}
                                        className="rounded-lg bg-[#eef8f1] px-3 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/aparatur/${o.id}`)}
                                        className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 dark:bg-rose-950/40 dark:text-rose-300"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Statistik Kependudukan */}
            <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-5">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            {editingPop ? 'Edit Statistik Penduduk' : 'Tambah Statistik Penduduk'}
                        </h2>
                        {editingPop && (
                            <button
                                type="button"
                                onClick={() => setEditingPop(null)}
                                className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                    <Form
                        key={editingPop ? `pop-${editingPop.id}` : 'pop-new'}
                        action={editingPop ? `/admin/statistik/penduduk/${editingPop.id}` : '/admin/statistik/penduduk'}
                        method={editingPop ? 'patch' : 'post'}
                        onSuccess={() => setEditingPop(null)}
                        className="mt-4 space-y-3"
                    >
                        <input
                            type="text"
                            name="category"
                            placeholder="Kategori (cth: pekerjaan / agama / pendidikan_kk)"
                            defaultValue={editingPop?.category ?? 'pekerjaan'}
                            required
                            className={inputClass}
                        />
                        <input
                            type="text"
                            name="label"
                            defaultValue={editingPop?.label ?? ''}
                            placeholder="Label (cth: Petani / Buruh)"
                            required
                            className={inputClass}
                        />
                        <div className="grid grid-cols-3 gap-2">
                            <input
                                type="number"
                                name="male_count"
                                placeholder="Laki-laki"
                                defaultValue={editingPop?.male_count ?? 0}
                                min={0}
                                required
                                className={inputClass}
                            />
                            <input
                                type="number"
                                name="female_count"
                                placeholder="Perempuan"
                                defaultValue={editingPop?.female_count ?? 0}
                                min={0}
                                required
                                className={inputClass}
                            />
                            <input
                                type="number"
                                name="year"
                                placeholder="Tahun"
                                defaultValue={editingPop?.year ?? 2025}
                                required
                                className={inputClass}
                            />
                        </div>
                        <button
                            type="submit"
                            className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white hover:bg-orange-700"
                        >
                            {editingPop ? 'Simpan Perubahan' : 'Simpan Statistik'}
                        </button>
                    </Form>
                </div>
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-7">
                    <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                        Data Statistik Kependudukan
                    </h2>
                    <div className="mt-4 max-h-64 space-y-2 overflow-y-auto">
                        {populationStats.map((s) => (
                            <div
                                key={s.id}
                                className="flex items-center justify-between gap-2 rounded-xl border border-[#e3f2e9] p-3 dark:border-[#1e3529]"
                            >
                                <div>
                                    <div className="text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                        {s.label}
                                    </div>
                                    <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                        {s.category} • L: {s.male_count} / P: {s.female_count} (Total: {s.total_count})
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setEditingPop(s)}
                                        className="rounded-lg bg-[#eef8f1] px-3 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/statistik/penduduk/${s.id}`)}
                                        className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 dark:bg-rose-950/40 dark:text-rose-300"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Statistik Kesehatan */}
            <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-5">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            {editingHealth ? 'Edit Statistik Kesehatan' : 'Tambah Statistik Kesehatan'}
                        </h2>
                        {editingHealth && (
                            <button
                                type="button"
                                onClick={() => setEditingHealth(null)}
                                className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                    <Form
                        key={editingHealth ? `hlth-${editingHealth.id}` : 'hlth-new'}
                        action={
                            editingHealth
                                ? `/admin/statistik/kesehatan/${editingHealth.id}`
                                : '/admin/statistik/kesehatan'
                        }
                        method={editingHealth ? 'patch' : 'post'}
                        onSuccess={() => setEditingHealth(null)}
                        className="mt-4 space-y-3"
                    >
                        <input
                            type="text"
                            name="category"
                            placeholder="Kategori (cth: posyandu / gizi)"
                            defaultValue={editingHealth?.category ?? 'posyandu'}
                            required
                            className={inputClass}
                        />
                        <input
                            type="text"
                            name="label"
                            defaultValue={editingHealth?.label ?? ''}
                            placeholder="Indikator (cth: Balita Terlayani)"
                            required
                            className={inputClass}
                        />
                        <div className="grid grid-cols-3 gap-2">
                            <input
                                type="number"
                                name="value_number"
                                placeholder="Jumlah"
                                defaultValue={editingHealth?.value_number ?? 0}
                                min={0}
                                required
                                className={inputClass}
                            />
                            <input
                                type="text"
                                name="unit"
                                placeholder="Satuan (anak/unit)"
                                defaultValue={editingHealth?.unit ?? 'orang'}
                                required
                                className={inputClass}
                            />
                            <input
                                type="number"
                                name="year"
                                placeholder="Tahun"
                                defaultValue={2025}
                                required
                                className={inputClass}
                            />
                        </div>
                        <button
                            type="submit"
                            className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white hover:bg-orange-700"
                        >
                            {editingHealth ? 'Simpan Perubahan' : 'Simpan Kesehatan'}
                        </button>
                    </Form>
                </div>
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-7">
                    <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Data Kesehatan & Posyandu</h2>
                    <div className="mt-4 max-h-64 space-y-2 overflow-y-auto">
                        {healthStats.map((h) => (
                            <div
                                key={h.id}
                                className="flex items-center justify-between gap-2 rounded-xl border border-[#e3f2e9] p-3 dark:border-[#1e3529]"
                            >
                                <div>
                                    <div className="text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                        {h.label}
                                    </div>
                                    <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                        {h.category} • {h.value_number} {h.unit}
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setEditingHealth(h)}
                                        className="rounded-lg bg-[#eef8f1] px-3 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/statistik/kesehatan/${h.id}`)}
                                        className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 dark:bg-rose-950/40 dark:text-rose-300"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
