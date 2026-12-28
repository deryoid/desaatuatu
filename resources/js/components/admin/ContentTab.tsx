import { Form, router } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { ChatbotFaq, Gallery, PageData } from '../../types/desa';
import ImageUploadField from './ImageUploadField';

interface Props {
    pages: PageData[];
    galleries: Gallery[];
    faqs: ChatbotFaq[];
}

export default function ContentTab({ pages, galleries, faqs }: Props) {
    const [editingPage, setEditingPage] = useState<PageData | null>(null);
    const [editingGallery, setEditingGallery] = useState<Gallery | null>(null);
    const [editingFaq, setEditingFaq] = useState<ChatbotFaq | null>(null);

    const inputClass =
        'w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] focus:border-orange-500 focus:outline-none dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]';

    return (
        <div className="mt-6 space-y-6">
            {/* Halaman & PPID */}
            <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-5">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            {editingPage ? 'Edit Halaman / PPID' : 'Tambah Halaman / Dokumen PPID'}
                        </h2>
                        {editingPage && (
                            <button
                                type="button"
                                onClick={() => setEditingPage(null)}
                                className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                    <Form
                        key={editingPage ? `page-${editingPage.id}` : 'page-new'}
                        action={editingPage ? `/admin/halaman/${editingPage.id}` : '/admin/halaman'}
                        method={editingPage ? 'patch' : 'post'}
                        onSuccess={() => setEditingPage(null)}
                        className="mt-4 space-y-3"
                    >
                        <input
                            type="text"
                            name="title"
                            defaultValue={editingPage?.title ?? ''}
                            placeholder="Judul Halaman"
                            required
                            className={inputClass}
                        />
                        <select name="category" defaultValue={editingPage?.category ?? 'ppid'} className={inputClass}>
                            <option value="ppid">Dokumen PPID</option>
                            <option value="profil">Halaman Profil</option>
                        </select>
                        <input
                            type="text"
                            name="summary"
                            defaultValue={editingPage?.summary ?? ''}
                            placeholder="Ringkasan singkat (opsional)"
                            className={inputClass}
                        />
                        <textarea
                            name="content"
                            rows={3}
                            defaultValue={editingPage?.content ?? ''}
                            placeholder="Isi konten lengkap..."
                            required
                            className={inputClass}
                        />
                        <button
                            type="submit"
                            className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white hover:bg-orange-700"
                        >
                            {editingPage ? 'Simpan Perubahan' : 'Simpan Halaman'}
                        </button>
                    </Form>
                </div>
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-7">
                    <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Daftar Halaman & PPID</h2>
                    <div className="mt-4 max-h-72 space-y-2 overflow-y-auto">
                        {pages.map((p) => (
                            <div
                                key={p.id}
                                className="flex items-center justify-between gap-2 rounded-xl border border-[#e3f2e9] p-3 dark:border-[#1e3529]"
                            >
                                <div>
                                    <div className="text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                        {p.title}
                                    </div>
                                    <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                        {p.category.toUpperCase()} • /halaman/{p.slug}
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setEditingPage(p)}
                                        className="rounded-lg bg-[#eef8f1] px-3 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/halaman/${p.id}`)}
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

            {/* Galeri Kegiatan */}
            <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-5">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            {editingGallery ? 'Edit Album Galeri' : 'Tambah Album Galeri'}
                        </h2>
                        {editingGallery && (
                            <button
                                type="button"
                                onClick={() => setEditingGallery(null)}
                                className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                    <Form
                        key={editingGallery ? `gal-${editingGallery.id}` : 'gal-new'}
                        action={editingGallery ? `/admin/galeri/${editingGallery.id}` : '/admin/galeri'}
                        method={editingGallery ? 'patch' : 'post'}
                        onSuccess={() => setEditingGallery(null)}
                        className="mt-4 space-y-3"
                    >
                        <input
                            type="text"
                            name="title"
                            defaultValue={editingGallery?.title ?? ''}
                            placeholder="Judul Album Kegiatan"
                            required
                            className={inputClass}
                        />
                        <div className="grid grid-cols-2 gap-2">
                            <input
                                type="text"
                                name="category"
                                placeholder="Kategori (Kegiatan/Pembangunan)"
                                defaultValue={editingGallery?.category ?? 'kegiatan'}
                                required
                                className={inputClass}
                            />
                            <input
                                type="number"
                                name="image_count"
                                placeholder="Jumlah Foto"
                                defaultValue={editingGallery?.image_count ?? 1}
                                min={1}
                                className={inputClass}
                            />
                        </div>
                        <input
                            type="text"
                            name="event_date"
                            defaultValue={editingGallery?.event_date ?? ''}
                            placeholder="Tanggal Kegiatan (cth: 12 Mei 2025)"
                            className={inputClass}
                        />
                        <textarea
                            name="description"
                            rows={2}
                            defaultValue={editingGallery?.description ?? ''}
                            placeholder="Deskripsi singkat..."
                            className={inputClass}
                        />

                        <ImageUploadField
                            name="cover"
                            label="Foto Sampul Album"
                            currentUrl={editingGallery?.cover_url}
                            removeName={editingGallery ? 'remove_cover' : undefined}
                        />

                        <ImageUploadField
                            name="photos[]"
                            label={
                                editingGallery
                                    ? 'Tambah Foto ke Album (Multi-Upload)'
                                    : 'Upload Foto Galeri (Bisa Banyak)'
                            }
                            multiple
                            hint="Pilih hingga 20 foto sekaligus"
                        />

                        {editingGallery?.photos && editingGallery.photos.length > 0 && (
                            <div className="rounded-xl border border-[#d6ebde] bg-[#f7fcf9] p-3 dark:border-[#213a2d] dark:bg-[#15281e]">
                                <div className="text-xs font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                    Foto di Album Ini ({editingGallery.photos.length})
                                </div>
                                <div className="mt-2 grid grid-cols-3 gap-2">
                                    {editingGallery.photos.map((ph) => (
                                        <div key={ph.id} className="group relative overflow-hidden rounded-lg">
                                            <img
                                                src={ph.image_url}
                                                alt={editingGallery.title}
                                                className="h-16 w-full object-cover"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => router.delete(`/admin/galeri/foto/${ph.id}`)}
                                                title="Hapus foto ini"
                                                className="absolute right-1 top-1 rounded-md bg-rose-600/90 p-1 text-white opacity-90 hover:bg-rose-700"
                                            >
                                                <Trash2 className="h-3 w-3" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white hover:bg-orange-700"
                        >
                            {editingGallery ? 'Simpan Perubahan' : 'Simpan Album'}
                        </button>
                    </Form>
                </div>
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-7">
                    <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Daftar Galeri Kegiatan</h2>
                    <div className="mt-4 max-h-96 space-y-2 overflow-y-auto">
                        {galleries.map((g) => (
                            <div
                                key={g.id}
                                className="flex items-center justify-between gap-3 rounded-xl border border-[#e3f2e9] p-3 dark:border-[#1e3529]"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    {(g.cover_url || g.photos?.[0]?.image_url) && (
                                        <img
                                            src={g.cover_url || g.photos?.[0]?.image_url}
                                            alt={g.title}
                                            className="h-11 w-14 shrink-0 rounded-lg object-cover"
                                        />
                                    )}
                                    <div className="min-w-0">
                                        <div className="truncate text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                            {g.title}
                                        </div>
                                        <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                            {g.category} •{' '}
                                            {g.photos?.length
                                                ? `${g.photos.length} terunggah`
                                                : `${g.image_count} foto`}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setEditingGallery(g)}
                                        className="rounded-lg bg-[#eef8f1] px-3 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/galeri/${g.id}`)}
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

            {/* FAQ Chatbot */}
            <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-5">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            {editingFaq ? 'Edit FAQ Chatbot' : 'Tambah FAQ Chatbot'}
                        </h2>
                        {editingFaq && (
                            <button
                                type="button"
                                onClick={() => setEditingFaq(null)}
                                className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                            >
                                Batal
                            </button>
                        )}
                    </div>
                    <Form
                        key={editingFaq ? `faq-${editingFaq.id}` : 'faq-new'}
                        action={editingFaq ? `/admin/faq/${editingFaq.id}` : '/admin/faq'}
                        method={editingFaq ? 'patch' : 'post'}
                        onSuccess={() => setEditingFaq(null)}
                        className="mt-4 space-y-3"
                    >
                        <input
                            type="text"
                            name="question"
                            defaultValue={editingFaq?.question ?? ''}
                            placeholder="Pertanyaan"
                            required
                            className={inputClass}
                        />
                        <input
                            type="text"
                            name="keywords"
                            defaultValue={editingFaq?.keywords ?? ''}
                            placeholder="Kata kunci (pisahkan koma)"
                            required
                            className={inputClass}
                        />
                        <input
                            type="text"
                            name="category"
                            placeholder="Kategori (layanan/profil/umum)"
                            defaultValue={editingFaq?.category ?? 'layanan'}
                            required
                            className={inputClass}
                        />
                        <textarea
                            name="answer"
                            rows={2}
                            defaultValue={editingFaq?.answer ?? ''}
                            placeholder="Jawaban asisten..."
                            required
                            className={inputClass}
                        />
                        <button
                            type="submit"
                            className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white hover:bg-orange-700"
                        >
                            {editingFaq ? 'Simpan Perubahan' : 'Simpan FAQ'}
                        </button>
                    </Form>
                </div>
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-7">
                    <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Basis Pengetahuan Chatbot</h2>
                    <div className="mt-4 max-h-64 space-y-2 overflow-y-auto">
                        {faqs.map((f) => (
                            <div
                                key={f.id}
                                className="flex items-center justify-between gap-3 rounded-xl border border-[#e3f2e9] p-3 dark:border-[#1e3529]"
                            >
                                <div>
                                    <div className="text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                        {f.question}
                                    </div>
                                    <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                        Kata kunci: {f.keywords}
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setEditingFaq(f)}
                                        className="rounded-lg bg-[#eef8f1] px-3 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => router.delete(`/admin/faq/${f.id}`)}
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
