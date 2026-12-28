import { Form, router } from '@inertiajs/react';
import { useState } from 'react';
import { formatRupiah } from '../../layouts/VillageLayout';
import type {
    ApbdesItem,
    ApbdesYear,
    DevelopmentProject,
    LegalProduct,
    SocialAssistanceRecipient,
} from '../../types/desa';
import ImageUploadField from './ImageUploadField';

interface Props {
    apbdesYears: ApbdesYear[];
    apbdesItems: ApbdesItem[];
    projects: DevelopmentProject[];
    legalProducts: LegalProduct[];
    bansos: SocialAssistanceRecipient[];
}

export default function TransparencyTab({ apbdesYears, apbdesItems, projects, legalProducts, bansos }: Props) {
    const [editingApbdes, setEditingApbdes] = useState<ApbdesItem | null>(null);
    const [editingProject, setEditingProject] = useState<DevelopmentProject | null>(null);
    const [editingLegal, setEditingLegal] = useState<LegalProduct | null>(null);
    const [editingBansos, setEditingBansos] = useState<SocialAssistanceRecipient | null>(null);

    const inputClass =
        'w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] focus:border-orange-500 focus:outline-none dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]';

    return (
        <div className="mt-6 space-y-6">
            {/* APBDes */}
            <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-5">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            {editingApbdes ? 'Edit Rincian APBDes' : 'Tambah Rincian APBDes'}
                        </h2>
                        {editingApbdes && (
                            <button
                                type="button"
                                onClick={() => setEditingApbdes(null)}
                                className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                    <Form
                        key={editingApbdes ? `apb-${editingApbdes.id}` : 'apb-new'}
                        action={editingApbdes ? `/admin/apbdes/${editingApbdes.id}` : '/admin/apbdes'}
                        method={editingApbdes ? 'patch' : 'post'}
                        onSuccess={() => setEditingApbdes(null)}
                        className="mt-4 space-y-3"
                    >
                        <select name="apbdes_year_id" defaultValue={apbdesYears[0]?.id} className={inputClass}>
                            {apbdesYears.map((y) => (
                                <option key={y.id} value={y.id}>
                                    Tahun Anggaran {y.year}
                                </option>
                            ))}
                        </select>
                        <div className="grid grid-cols-2 gap-2">
                            <select name="type" defaultValue={editingApbdes?.type ?? 'belanja'} className={inputClass}>
                                <option value="belanja">Belanja</option>
                                <option value="pendapatan">Pendapatan</option>
                            </select>
                            <input
                                type="text"
                                name="category"
                                defaultValue={editingApbdes?.category ?? ''}
                                placeholder="Bidang / Sumber"
                                required
                                className={inputClass}
                            />
                        </div>
                        <input
                            type="text"
                            name="name"
                            defaultValue={editingApbdes?.name ?? ''}
                            placeholder="Uraian Anggaran"
                            required
                            className={inputClass}
                        />
                        <div className="grid grid-cols-2 gap-2">
                            <input
                                type="number"
                                name="budget_amount"
                                defaultValue={editingApbdes?.budget_amount ?? ''}
                                placeholder="Pagu (Rp)"
                                min={0}
                                required
                                className={inputClass}
                            />
                            <input
                                type="number"
                                name="realized_amount"
                                placeholder="Realisasi (Rp)"
                                defaultValue={editingApbdes?.realized_amount ?? 0}
                                min={0}
                                required
                                className={inputClass}
                            />
                        </div>
                        <button
                            type="submit"
                            className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white hover:bg-orange-700"
                        >
                            {editingApbdes ? 'Simpan Perubahan' : 'Simpan Item APBDes'}
                        </button>
                    </Form>
                </div>
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-7">
                    <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Daftar Rincian APBDes</h2>
                    <div className="mt-4 max-h-64 space-y-2 overflow-y-auto">
                        {apbdesItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-2 rounded-xl border border-[#e3f2e9] p-3 dark:border-[#1e3529]"
                            >
                                <div>
                                    <div className="text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                        {item.name}
                                    </div>
                                    <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                        {item.type.toUpperCase()} • {item.category} • {formatRupiah(item.budget_amount)}
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setEditingApbdes(item)}
                                        className="rounded-lg bg-[#eef8f1] px-3 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/apbdes/${item.id}`)}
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

            {/* Pembangunan */}
            <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-5">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            {editingProject ? 'Edit Proyek Pembangunan' : 'Tambah Proyek Pembangunan'}
                        </h2>
                        {editingProject && (
                            <button
                                type="button"
                                onClick={() => setEditingProject(null)}
                                className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                    <Form
                        key={editingProject ? `prj-${editingProject.id}` : 'prj-new'}
                        action={editingProject ? `/admin/pembangunan/${editingProject.id}` : '/admin/pembangunan'}
                        method={editingProject ? 'put' : 'post'}
                        onSuccess={() => setEditingProject(null)}
                        className="mt-4 space-y-3"
                    >
                        <input
                            type="text"
                            name="title"
                            defaultValue={editingProject?.title ?? ''}
                            placeholder="Nama Kegiatan / Proyek"
                            required
                            className={inputClass}
                        />
                        <input
                            type="text"
                            name="location"
                            defaultValue={editingProject?.location ?? ''}
                            placeholder="Lokasi (cth: RT 003 RW 001)"
                            required
                            className={inputClass}
                        />
                        <div className="grid grid-cols-2 gap-2">
                            <input
                                type="number"
                                name="budget_amount"
                                defaultValue={editingProject?.budget_amount ?? ''}
                                placeholder="Anggaran (Rp)"
                                min={0}
                                required
                                className={inputClass}
                            />
                            <input
                                type="text"
                                name="funding_source"
                                placeholder="Sumber Dana (DD/ADD)"
                                defaultValue={editingProject?.funding_source ?? 'Dana Desa'}
                                required
                                className={inputClass}
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <input
                                type="number"
                                name="year"
                                defaultValue={editingProject?.year ?? 2025}
                                required
                                className={inputClass}
                            />
                            <input
                                type="number"
                                name="progress_pct"
                                defaultValue={editingProject?.progress_pct ?? 0}
                                min={0}
                                max={100}
                                required
                                className={inputClass}
                            />
                            <select
                                name="status"
                                defaultValue={editingProject?.status ?? 'rencana'}
                                className={inputClass}
                            >
                                <option value="rencana">Rencana</option>
                                <option value="berjalan">Berjalan</option>
                                <option value="selesai">Selesai</option>
                            </select>
                        </div>
                        <ImageUploadField
                            name="image"
                            label="Foto Dokumentasi Proyek (Opsional)"
                            currentUrl={editingProject?.image_url}
                            removeName={editingProject ? 'remove_image' : undefined}
                        />
                        <button
                            type="submit"
                            className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white hover:bg-orange-700"
                        >
                            {editingProject ? 'Simpan Perubahan' : 'Simpan Proyek'}
                        </button>
                    </Form>
                </div>
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-7">
                    <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Daftar Pembangunan Desa</h2>
                    <div className="mt-4 max-h-72 space-y-2 overflow-y-auto">
                        {projects.map((pr) => (
                            <div
                                key={pr.id}
                                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e3f2e9] p-3 dark:border-[#1e3529]"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    {pr.image_url && (
                                        <img
                                            src={pr.image_url}
                                            alt={pr.title}
                                            className="h-11 w-14 shrink-0 rounded-lg object-cover"
                                        />
                                    )}
                                    <div className="min-w-0">
                                        <div className="truncate text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                            {pr.title}
                                        </div>
                                        <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                            {pr.location} • {pr.progress_pct}% ({pr.status})
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setEditingProject(pr)}
                                        className="rounded-lg bg-[#eef8f1] px-2.5 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            router.patch(`/admin/pembangunan/${pr.id}`, {
                                                progress_pct: 100,
                                                status: 'selesai',
                                            })
                                        }
                                        className="rounded-lg bg-[#e6f5ec] px-2.5 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#193527] dark:text-emerald-300"
                                    >
                                        Tandai Selesai
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/pembangunan/${pr.id}`)}
                                        className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-600 dark:bg-rose-950/40 dark:text-rose-300"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Produk Hukum & Bansos */}
            <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            {editingLegal ? 'Edit Produk Hukum' : 'Produk Hukum Desa'}
                        </h2>
                        {editingLegal && (
                            <button
                                type="button"
                                onClick={() => setEditingLegal(null)}
                                className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                    <Form
                        key={editingLegal ? `leg-${editingLegal.id}` : 'leg-new'}
                        action={editingLegal ? `/admin/regulasi/${editingLegal.id}` : '/admin/regulasi'}
                        method={editingLegal ? 'patch' : 'post'}
                        onSuccess={() => setEditingLegal(null)}
                        className="mt-4 space-y-2"
                    >
                        <input
                            type="text"
                            name="title"
                            defaultValue={editingLegal?.title ?? ''}
                            placeholder="Judul Peraturan"
                            required
                            className={inputClass}
                        />
                        <div className="grid grid-cols-3 gap-2">
                            <input
                                type="text"
                                name="number"
                                defaultValue={editingLegal?.number ?? ''}
                                placeholder="Nomor"
                                required
                                className={inputClass}
                            />
                            <input
                                type="number"
                                name="year"
                                defaultValue={editingLegal?.year ?? 2025}
                                required
                                className={inputClass}
                            />
                            <select name="type" defaultValue={editingLegal?.type ?? 'perdes'} className={inputClass}>
                                <option value="perdes">Perdes</option>
                                <option value="perkades">Perkades</option>
                                <option value="sk">SK Kades</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            className="rounded-xl bg-orange-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-orange-700"
                        >
                            {editingLegal ? 'Simpan Perubahan' : 'Tambah Regulasi'}
                        </button>
                    </Form>
                    <div className="mt-4 max-h-48 space-y-2 overflow-y-auto">
                        {legalProducts.map((doc) => (
                            <div
                                key={doc.id}
                                className="flex items-center justify-between gap-2 rounded-xl border border-[#e3f2e9] p-2.5 dark:border-[#1e3529]"
                            >
                                <div className="text-xs font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                    {doc.type.toUpperCase()} No. {doc.number}/{doc.year} — {doc.title}
                                </div>
                                <div className="flex shrink-0 items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setEditingLegal(doc)}
                                        className="rounded-lg bg-[#eef8f1] px-2.5 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/regulasi/${doc.id}`)}
                                        className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-600 dark:bg-rose-950/40 dark:text-rose-300"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            {editingBansos ? 'Edit Penerima Bansos' : 'Penerima BLT-DD / Bansos'}
                        </h2>
                        {editingBansos && (
                            <button
                                type="button"
                                onClick={() => setEditingBansos(null)}
                                className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                    <Form
                        key={editingBansos ? `ban-${editingBansos.id}` : 'ban-new'}
                        action={editingBansos ? `/admin/bansos/${editingBansos.id}` : '/admin/bansos'}
                        method={editingBansos ? 'patch' : 'post'}
                        onSuccess={() => setEditingBansos(null)}
                        className="mt-4 space-y-2"
                    >
                        <div className="grid grid-cols-2 gap-2">
                            <input
                                type="text"
                                name="program_name"
                                placeholder="Program (BLT-DD)"
                                defaultValue={editingBansos?.program_name ?? 'BLT-DD'}
                                required
                                className={inputClass}
                            />
                            <input
                                type="text"
                                name="recipient_name"
                                defaultValue={editingBansos?.recipient_name ?? ''}
                                placeholder="Nama Penerima"
                                required
                                className={inputClass}
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <input
                                type="text"
                                name="masked_nik"
                                defaultValue={editingBansos?.masked_nik ?? ''}
                                placeholder="NIK (630106******1234)"
                                required
                                className={inputClass}
                            />
                            <input
                                type="text"
                                name="dusun_rt"
                                defaultValue={editingBansos?.dusun_rt ?? ''}
                                placeholder="RT 001 / Dusun I"
                                required
                                className={inputClass}
                            />
                            <input
                                type="number"
                                name="amount"
                                placeholder="Nominal"
                                defaultValue={editingBansos?.amount ?? 300000}
                                required
                                className={inputClass}
                            />
                        </div>
                        <input type="hidden" name="year" value={editingBansos?.year ?? 2025} />
                        <button
                            type="submit"
                            className="rounded-xl bg-orange-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-orange-700"
                        >
                            {editingBansos ? 'Simpan Perubahan' : 'Tambah Penerima'}
                        </button>
                    </Form>
                    <div className="mt-4 max-h-48 space-y-2 overflow-y-auto">
                        {bansos.map((b) => (
                            <div
                                key={b.id}
                                className="flex items-center justify-between gap-2 rounded-xl border border-[#e3f2e9] p-2.5 dark:border-[#1e3529]"
                            >
                                <div className="text-xs font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                    {b.recipient_name} ({b.program_name}) • {b.dusun_rt}
                                </div>
                                <div className="flex shrink-0 items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setEditingBansos(b)}
                                        className="rounded-lg bg-[#eef8f1] px-2.5 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/bansos/${b.id}`)}
                                        className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-600 dark:bg-rose-950/40 dark:text-rose-300"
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
