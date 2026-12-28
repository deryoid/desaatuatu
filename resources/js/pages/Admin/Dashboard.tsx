import { Form, router } from '@inertiajs/react';
import { useState } from 'react';
import ContentTab from '../../components/admin/ContentTab';
import GovernanceTab from '../../components/admin/GovernanceTab';
import ImageUploadField from '../../components/admin/ImageUploadField';
import TransparencyTab from '../../components/admin/TransparencyTab';
import VillageLayout, { formatRupiah } from '../../layouts/VillageLayout';
import type {
    ApbdesItem,
    ApbdesYear,
    Article,
    ChatbotFaq,
    CitizenRequest,
    Complaint,
    DevelopmentProject,
    Gallery,
    HealthStatistic,
    LapakProduct,
    LegalProduct,
    PageData,
    PopulationStatistic,
    SocialAssistanceRecipient,
    VillageOfficial,
} from '../../types/desa';

interface SettingItem {
    id: number;
    key: string;
    value: string;
    label: string;
}

interface AdminUser {
    id: number;
    name: string;
    email: string;
    created_at: string;
}

interface Props {
    stats: {
        articles: number;
        requests: number;
        complaints: number;
        lapak: number;
    };
    articles: Article[];
    requests: CitizenRequest[];
    complaints: Complaint[];
    products: LapakProduct[];
    settings: SettingItem[];
    pages: PageData[];
    galleries: Gallery[];
    faqs: ChatbotFaq[];
    officials: VillageOfficial[];
    populationStats: PopulationStatistic[];
    healthStats: HealthStatistic[];
    apbdesYears: ApbdesYear[];
    apbdesItems: ApbdesItem[];
    projects: DevelopmentProject[];
    legalProducts: LegalProduct[];
    bansos: SocialAssistanceRecipient[];
    users: AdminUser[];
    currentUser: AdminUser | null;
}

export default function AdminDashboard({
    stats,
    articles,
    requests,
    complaints,
    products,
    settings,
    pages,
    galleries,
    faqs,
    officials,
    populationStats,
    healthStats,
    apbdesYears,
    apbdesItems,
    projects,
    legalProducts,
    bansos,
    users,
    currentUser,
}: Props) {
    const [editingArticle, setEditingArticle] = useState<Article | null>(null);
    const [editingProduct, setEditingProduct] = useState<LapakProduct | null>(null);
    const [tab, setTab] = useState<
        | 'layanan'
        | 'pengaduan'
        | 'artikel'
        | 'lapak'
        | 'konten'
        | 'pemerintahan'
        | 'transparansi'
        | 'pengaturan'
        | 'users'
    >('layanan');

    const isSuperAdmin = currentUser?.name === 'admin';
    const sidebarItems: [typeof tab, string][] = [
        ['layanan', 'Layanan Surat'],
        ['pengaduan', 'Ruang Lapor'],
        ['artikel', 'Berita & Artikel'],
        ['lapak', 'Lapak UMKM'],
        ['konten', 'Halaman, Galeri & FAQ'],
        ['pemerintahan', 'Aparatur & Statistik'],
        ['transparansi', 'APBDes, Proyek & Bansos'],
        ['pengaturan', 'Identitas Desa'],
        ...(isSuperAdmin ? ([['users', 'Manajemen User']] as [typeof tab, string][]) : []),
    ];

    const inputClass =
        'w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] focus:border-orange-500 focus:outline-none dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]';

    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                            Panel Admin Pemerintah Desa Atu-Atu
                        </h1>
                        <p className="text-sm text-[#4b745f] dark:text-[#98b8a6]">
                            Kelola seluruh konten, layanan warga, transparansi, dan data resmi desa secara terpadu.
                        </p>
                    </div>
                    <Form action="/logout" method="post">
                        <button
                            type="submit"
                            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-800/50 dark:bg-rose-950/40 dark:text-rose-300"
                        >
                            Logout
                        </button>
                    </Form>
                </div>

                {/* Summary Cards */}
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-xs font-bold text-[#547b67] dark:text-[#8eb19e]">Permohonan Surat</div>
                        <div className="mt-1 text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                            {stats.requests}
                        </div>
                    </div>
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-xs font-bold text-[#547b67] dark:text-[#8eb19e]">Pengaduan Warga</div>
                        <div className="mt-1 text-2xl font-extrabold text-orange-600 dark:text-orange-400">
                            {stats.complaints}
                        </div>
                    </div>
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-xs font-bold text-[#547b67] dark:text-[#8eb19e]">Artikel & Berita</div>
                        <div className="mt-1 text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                            {stats.articles}
                        </div>
                    </div>
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <div className="text-xs font-bold text-[#547b67] dark:text-[#8eb19e]">Produk Lapak Desa</div>
                        <div className="mt-1 text-2xl font-extrabold text-[#1f6a4a] dark:text-emerald-300">
                            {stats.lapak}
                        </div>
                    </div>
                </div>

                {/* Sidebar + Main Content */}
                <div className="mt-8 grid gap-6 lg:grid-cols-12">
                    <aside className="lg:col-span-3">
                        <div className="sticky top-24 flex gap-2 overflow-x-auto rounded-2xl border border-[#d6ebde] bg-white p-3 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:flex-col lg:overflow-visible">
                            {sidebarItems.map(([key, label]) => (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => setTab(key)}
                                    className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 text-left text-xs font-bold transition ${
                                        tab === key
                                            ? 'bg-[#1b5e42] text-white shadow-sm dark:bg-[#257452]'
                                            : 'text-[#23543e] hover:bg-[#f1f9f4] dark:text-[#bdd9c9] dark:hover:bg-[#172c21]'
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </aside>
                    <div className="min-w-0 lg:col-span-9">

                {tab === 'layanan' && (
                    <div className="mt-6 rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            Daftar Permohonan Surat Warga
                        </h2>
                        <div className="mt-4 space-y-3">
                            {requests.length === 0 ? (
                                <p className="text-sm text-[#547b67] dark:text-[#8eb19e]">
                                    Belum ada permohonan surat masuk.
                                </p>
                            ) : (
                                requests.map((req) => (
                                    <div
                                        key={req.id}
                                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e3f2e9] p-4 dark:border-[#1e3529]"
                                    >
                                        <div>
                                            <div className="font-mono text-xs font-bold text-orange-600 dark:text-orange-400">
                                                {req.ticket_code}
                                            </div>
                                            <div className="font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                                {req.letter_type} — {req.applicant_name}
                                            </div>
                                            <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                                {req.address} • {req.purpose}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {['diproses', 'selesai', 'ditolak'].map((st) => (
                                                <button
                                                    key={st}
                                                    type="button"
                                                    onClick={() =>
                                                        router.patch(`/admin/layanan/${req.id}`, { status: st })
                                                    }
                                                    className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize ${
                                                        req.status === st
                                                            ? 'bg-[#1b5e42] text-white dark:bg-[#257452]'
                                                            : 'bg-[#eef8f1] text-[#23543e] hover:bg-[#ddf0e4] dark:bg-[#182e22] dark:text-[#bdd9c9]'
                                                    }`}
                                                >
                                                    {st}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}

                {tab === 'pengaduan' && (
                    <div className="mt-6 rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Daftar Pengaduan Warga</h2>
                        <div className="mt-4 space-y-3">
                            {complaints.length === 0 ? (
                                <p className="text-sm text-[#547b67] dark:text-[#8eb19e]">Belum ada pengaduan.</p>
                            ) : (
                                complaints.map((c) => (
                                    <div
                                        key={c.id}
                                        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e3f2e9] p-4 dark:border-[#1e3529]"
                                    >
                                        <div>
                                            <div className="font-mono text-xs font-bold text-orange-600 dark:text-orange-400">
                                                {c.ticket_code}
                                            </div>
                                            <div className="font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                                {c.title}
                                            </div>
                                            <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                                {c.reporter_name} • {c.description}
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            {['ditindaklanjuti', 'selesai'].map((st) => (
                                                <button
                                                    key={st}
                                                    type="button"
                                                    onClick={() =>
                                                        router.patch(`/admin/pengaduan/${c.id}`, { status: st })
                                                    }
                                                    className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize ${
                                                        c.status === st
                                                            ? 'bg-[#1b5e42] text-white dark:bg-[#257452]'
                                                            : 'bg-[#eef8f1] text-[#23543e] dark:bg-[#182e22] dark:text-[#bdd9c9]'
                                                    }`}
                                                >
                                                    {st}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}

                {tab === 'artikel' && (
                    <div className="mt-6 grid gap-6 lg:grid-cols-12">
                        <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-5">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                    {editingArticle ? 'Edit Berita' : 'Tambah Berita Baru'}
                                </h2>
                                {editingArticle && (
                                    <button
                                        type="button"
                                        onClick={() => setEditingArticle(null)}
                                        className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                                    >
                                        Batal
                                    </button>
                                )}
                            </div>
                            <Form
                                key={editingArticle ? `art-${editingArticle.id}` : 'art-new'}
                                action={editingArticle ? `/admin/artikel/${editingArticle.id}` : '/admin/artikel'}
                                method={editingArticle ? 'patch' : 'post'}
                                onSuccess={() => setEditingArticle(null)}
                                className="mt-4 space-y-3"
                            >
                                <input
                                    type="text"
                                    name="title"
                                    defaultValue={editingArticle?.title ?? ''}
                                    placeholder="Judul Berita"
                                    required
                                    className={inputClass}
                                />
                                <select
                                    name="category"
                                    defaultValue={editingArticle?.category ?? 'berita-desa'}
                                    className={inputClass}
                                >
                                    <option value="berita-desa">Berita Desa</option>
                                    <option value="berita-daerah">Berita Daerah</option>
                                    <option value="berita-perempuan">Berita Perempuan</option>
                                    <option value="berita-pemuda">Berita Pemuda</option>
                                    <option value="mimbar-warga">Mimbar Warga</option>
                                </select>
                                <textarea
                                    name="excerpt"
                                    rows={2}
                                    defaultValue={editingArticle?.excerpt ?? ''}
                                    placeholder="Ringkasan singkat..."
                                    required
                                    className={inputClass}
                                />
                                <textarea
                                    name="content"
                                    rows={4}
                                    defaultValue={editingArticle?.content ?? ''}
                                    placeholder="Isi berita lengkap..."
                                    required
                                    className={inputClass}
                                />
                                <ImageUploadField
                                    name="image"
                                    label="Foto Utama Berita (Opsional)"
                                    currentUrl={editingArticle?.image_url}
                                    removeName={editingArticle ? 'remove_image' : undefined}
                                />
                                <button
                                    type="submit"
                                    className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white hover:bg-orange-700"
                                >
                                    {editingArticle ? 'Simpan Perubahan' : 'Publikasikan'}
                                </button>
                            </Form>
                        </div>
                        <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-7">
                            <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Daftar Artikel</h2>
                            <div className="mt-4 space-y-3">
                                {articles.map((a) => (
                                    <div
                                        key={a.id}
                                        className="flex items-center justify-between gap-3 rounded-xl border border-[#e3f2e9] p-3 dark:border-[#1e3529]"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            {a.image_url && (
                                                <img
                                                    src={a.image_url}
                                                    alt={a.title}
                                                    className="h-11 w-14 shrink-0 rounded-lg object-cover"
                                                />
                                            )}
                                            <div className="min-w-0">
                                                <div className="truncate text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                                    {a.title}
                                                </div>
                                                <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                                    {a.category}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setEditingArticle(a)}
                                                className="rounded-lg bg-[#eef8f1] px-3 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => router.delete(`/admin/artikel/${a.id}`)}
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
                )}

                {tab === 'lapak' && (
                    <div className="mt-6 grid gap-6 lg:grid-cols-12">
                        <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-5">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                    {editingProduct ? 'Edit Produk Lapak' : 'Tambah Produk Lapak Desa'}
                                </h2>
                                {editingProduct && (
                                    <button
                                        type="button"
                                        onClick={() => setEditingProduct(null)}
                                        className="text-xs font-bold text-[#547b67] hover:text-[#13422e] dark:text-[#8eb19e]"
                                    >
                                        Batal
                                    </button>
                                )}
                            </div>
                            <Form
                                key={editingProduct ? `lapak-${editingProduct.id}` : 'lapak-new'}
                                action={editingProduct ? `/admin/lapak/${editingProduct.id}` : '/admin/lapak'}
                                method={editingProduct ? 'patch' : 'post'}
                                onSuccess={() => setEditingProduct(null)}
                                className="mt-4 space-y-3"
                            >
                                <input
                                    type="text"
                                    name="name"
                                    defaultValue={editingProduct?.name ?? ''}
                                    placeholder="Nama Produk / Jasa"
                                    required
                                    className={inputClass}
                                />
                                <select
                                    name="category"
                                    defaultValue={editingProduct?.category ?? 'umkm'}
                                    className={inputClass}
                                >
                                    <option value="umkm">UMKM</option>
                                    <option value="pertanian">Pertanian</option>
                                    <option value="peternakan">Peternakan</option>
                                    <option value="jasa">Pasarjasa</option>
                                </select>
                                <input
                                    type="text"
                                    name="seller_name"
                                    defaultValue={editingProduct?.seller_name ?? ''}
                                    placeholder="Nama Penjual / Kelompok"
                                    required
                                    className={inputClass}
                                />
                                <input
                                    type="text"
                                    name="seller_phone"
                                    defaultValue={editingProduct?.seller_phone ?? ''}
                                    placeholder="No WA (62812...)"
                                    required
                                    className={inputClass}
                                />
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="number"
                                        name="price"
                                        defaultValue={editingProduct?.price ?? ''}
                                        placeholder="Harga (Rp)"
                                        required
                                        className={inputClass}
                                    />
                                    <input
                                        type="text"
                                        name="unit"
                                        placeholder="Satuan (pcs/kg)"
                                        defaultValue={editingProduct?.unit ?? 'pcs'}
                                        required
                                        className={inputClass}
                                    />
                                </div>
                                <textarea
                                    name="description"
                                    rows={2}
                                    defaultValue={editingProduct?.description ?? ''}
                                    placeholder="Deskripsi..."
                                    className={inputClass}
                                />
                                <ImageUploadField
                                    name="image"
                                    label="Foto Produk Lapak UMKM"
                                    currentUrl={editingProduct?.image_url}
                                    removeName={editingProduct ? 'remove_image' : undefined}
                                />
                                <label className="flex items-center gap-2 text-xs font-semibold text-[#2b5842] dark:text-[#cbe3d5]">
                                    <input
                                        type="checkbox"
                                        name="is_bumdes"
                                        value="1"
                                        defaultChecked={editingProduct?.is_bumdes ?? false}
                                        className="rounded border-[#9fc4ae] text-[#1b5e42]"
                                    />
                                    <span>Produk Unit Usaha BUMDes</span>
                                </label>
                                <button
                                    type="submit"
                                    className="rounded-xl bg-orange-600 px-5 py-2 text-sm font-bold text-white hover:bg-orange-700"
                                >
                                    {editingProduct ? 'Simpan Perubahan' : 'Simpan Produk'}
                                </button>
                            </Form>
                        </div>
                        <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-7">
                            <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                Daftar Produk Aktif
                            </h2>
                            <div className="mt-4 space-y-3">
                                {products.map((p) => (
                                    <div
                                        key={p.id}
                                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e3f2e9] p-3 dark:border-[#1e3529]"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            {p.image_url && (
                                                <img
                                                    src={p.image_url}
                                                    alt={p.name}
                                                    className="h-11 w-14 shrink-0 rounded-lg object-cover"
                                                />
                                            )}
                                            <div className="min-w-0">
                                                <div className="truncate text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                                    {p.name}
                                                </div>
                                                <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">
                                                    {p.seller_name} • {formatRupiah(p.price)}/{p.unit}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setEditingProduct(p)}
                                                className="rounded-lg bg-[#eef8f1] px-2.5 py-1 text-xs font-bold text-[#1b5e42] dark:bg-[#182e22] dark:text-emerald-300"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => router.patch(`/admin/lapak/${p.id}/toggle`)}
                                                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                                                    p.is_active !== false
                                                        ? 'bg-[#e6f5ec] text-[#1b5e42] dark:bg-[#193527] dark:text-emerald-300'
                                                        : 'bg-slate-100 text-slate-600 dark:bg-[#1a2b22] dark:text-slate-400'
                                                }`}
                                            >
                                                {p.is_active !== false ? 'Aktif' : 'Nonaktif'}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => router.delete(`/admin/lapak/${p.id}`)}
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
                )}

                {tab === 'konten' && <ContentTab pages={pages} galleries={galleries} faqs={faqs} />}

                {tab === 'pemerintahan' && (
                    <GovernanceTab officials={officials} populationStats={populationStats} healthStats={healthStats} />
                )}

                {tab === 'transparansi' && (
                    <TransparencyTab
                        apbdesYears={apbdesYears}
                        apbdesItems={apbdesItems}
                        projects={projects}
                        legalProducts={legalProducts}
                        bansos={bansos}
                    />
                )}

                {tab === 'pengaturan' && (
                    <div className="mt-6 rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            Pengaturan Identitas & Profil Desa
                        </h2>
                        <div className="mt-4 space-y-3">
                            {settings.map((s) => (
                                <Form
                                    key={s.id}
                                    action="/admin/pengaturan"
                                    method="patch"
                                    className="flex flex-wrap items-center gap-3 border-b border-[#eaf5ee] pb-3 dark:border-[#1d3428]"
                                >
                                    <input type="hidden" name="key" value={s.key} />
                                    <div className="w-48 text-xs font-bold text-[#3d6a53] dark:text-[#9fc1af]">
                                        {s.label}
                                    </div>
                                    <input
                                        type="text"
                                        name="value"
                                        defaultValue={s.value}
                                        className="min-w-[260px] grow rounded-xl border border-[#cbe3d4] bg-white px-3 py-1.5 text-sm text-[#13422e] dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                                    />
                                    <button
                                        type="submit"
                                        className="rounded-xl bg-[#1b5e42] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#144732] dark:bg-[#257452]"
                                    >
                                        Simpan
                                    </button>
                                </Form>
                            ))}
                        </div>
                    </div>
                )}
                {tab === 'users' && isSuperAdmin && (
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                            <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                Tambah Akun Admin Baru
                            </h2>
                            <Form action="/admin/users" method="post" className="mt-4 grid gap-3 sm:grid-cols-3">
                                <input type="text" name="name" placeholder="Username / Nama" required className={inputClass} />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email (cth: user@desaatuatu.com)"
                                    required
                                    className={inputClass}
                                />
                                <input type="password" name="password" placeholder="Password (min. 6 karakter)" required className={inputClass} />
                                <div className="sm:col-span-3">
                                    <button
                                        type="submit"
                                        className="rounded-xl bg-[#1b5e42] px-5 py-2 text-xs font-bold text-white hover:bg-[#144732] dark:bg-[#257452]"
                                    >
                                        Tambah Admin
                                    </button>
                                </div>
                            </Form>
                        </div>

                        <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                            <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                Daftar Akun Admin ({users.length})
                            </h2>
                            <div className="mt-4 space-y-3">
                                {users.map((u) => {
                                    const isProtected = u.name === 'admin' || u.email === 'admin@desaatuatu.com';
                                    return (
                                        <div
                                            key={u.id}
                                            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e3f2e9] bg-[#f7fcf9] p-4 dark:border-[#1e3529] dark:bg-[#15281e]"
                                        >
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                                        {u.name}
                                                    </span>
                                                    {isProtected && (
                                                        <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[10px] font-bold text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
                                                            Super Admin (Tidak dapat dihapus)
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="text-xs text-[#547b67] dark:text-[#8eb19e]">{u.email}</div>
                                            </div>
                                            {!isProtected && (
                                                <button
                                                    type="button"
                                                    onClick={() => router.delete(`/admin/users/${u.id}`)}
                                                    className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-800/50 dark:bg-rose-950/40 dark:text-rose-300"
                                                >
                                                    Hapus
                                                </button>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}
                    </div>
                </div>
            </div>
        </VillageLayout>
    );
}
