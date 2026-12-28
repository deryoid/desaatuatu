import { Link, usePage } from '@inertiajs/react';
import { motion } from 'motion/react';
import {
    ArrowRight,
    BarChart3,
    Bot,
    Building2,
    Camera,
    FileText,
    HandHeart,
    MapPin,
    MessageSquareWarning,
    Newspaper,
    Scale,
    ShoppingBag,
    Users,
    Wallet,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import OfficialPhotoCard from '../components/OfficialPhotoCard';
import VillageLayout, { formatRupiah } from '../layouts/VillageLayout';
import type {
    ApbdesYear,
    Article,
    DevelopmentProject,
    Gallery,
    LapakProduct,
    SharedProps,
    VillageOfficial,
    VillageProfile,
} from '../types/desa';

interface HomeProps {
    articles: Article[];
    officials: VillageOfficial[];
    apbdes: ApbdesYear;
    products: LapakProduct[];
    galleries: Gallery[];
    projects: DevelopmentProject[];
    profile: VillageProfile;
}

export default function Home({ articles, officials, apbdes, products, galleries, projects, profile }: HomeProps) {
    const { settings } = usePage<SharedProps>().props;
    const [menuCategory, setMenuCategory] = useState<'semua' | 'layanan' | 'transparansi' | 'ekonomi'>('semua');

    const quickServices = [
        {
            title: 'Layanan Mandiri Surat',
            desc: 'Pengajuan surat keterangan domisili, SKU & SKTM (segera terhubung ke aplikasi layanan)',
            href: '/layanan-mandiri',
            icon: FileText,
            color: 'bg-[#e7f5ec] text-[#1c5e41] dark:bg-[#193527] dark:text-emerald-300',
            category: 'layanan' as const,
            disabled: true,
        },
        {
            title: 'Ruang Lapor Warga',
            desc: 'Sampaikan aspirasi & pengaduan langsung ke Pemdes',
            href: '/pengaduan',
            icon: MessageSquareWarning,
            color: 'bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300',
            category: 'layanan' as const,
            disabled: false,
        },
        {
            title: 'Asisten Desa (Chatbot)',
            desc: 'Tanya jawab cepat seputar informasi & profil Desa Atu-Atu',
            href: '/chatbot',
            icon: Bot,
            color: 'bg-[#e7f5ec] text-[#1c5e41] dark:bg-[#193527] dark:text-emerald-300',
            category: 'layanan' as const,
            disabled: false,
        },
        {
            title: 'Statistik Desa',
            desc: 'Data demografi, pendidikan, pekerjaan & kesehatan warga',
            href: '/statistik',
            icon: BarChart3,
            color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
            category: 'transparansi' as const,
            disabled: false,
        },
        {
            title: 'Transparansi APBDes',
            desc: 'Rincian pendapatan & realisasi belanja desa 2025',
            href: '/apbdes',
            icon: Wallet,
            color: 'bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300',
            category: 'transparansi' as const,
            disabled: false,
        },
        {
            title: 'Cek Bansos & BLT-DD',
            desc: 'Daftar penerima bantuan sosial & transparansi penyaluran',
            href: '/bansos',
            icon: HandHeart,
            color: 'bg-[#e7f5ec] text-[#1c5e41] dark:bg-[#193527] dark:text-emerald-300',
            category: 'transparansi' as const,
            disabled: false,
        },
        {
            title: 'Produk Hukum & PPID',
            desc: 'Perdes, Perkades & keterbukaan informasi publik desa',
            href: '/regulasi',
            icon: Scale,
            color: 'bg-[#ebf6ef] text-[#245940] dark:bg-[#193527] dark:text-emerald-300',
            category: 'transparansi' as const,
            disabled: false,
        },
        {
            title: 'Lapak & UMKM',
            desc: 'Produk lokal warga, peternakan & BUMDes Atu-Atu',
            href: '/lapak',
            icon: ShoppingBag,
            color: 'bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300',
            category: 'ekonomi' as const,
            disabled: false,
        },
        {
            title: 'Peta & Wilayah',
            desc: 'Peta interaktif, batas wilayah & fasilitas umum',
            href: '/peta',
            icon: MapPin,
            color: 'bg-[#e7f5ec] text-[#1c5e41] dark:bg-[#193527] dark:text-emerald-300',
            category: 'ekonomi' as const,
            disabled: false,
        },
    ];

    const filteredServices =
        menuCategory === 'semua' ? quickServices : quickServices.filter((s) => s.category === menuCategory);

    const incomeItems = apbdes?.items?.filter((i) => i.type === 'pendapatan') || [];
    const expenseItems = apbdes?.items?.filter((i) => i.type === 'belanja') || [];

    const homePhotos = useMemo(() => {
        const list: { id: string; url: string; title: string; category: string }[] = [];
        for (const g of galleries) {
            const seen = new Set<string>();
            g.photos?.forEach((p) => {
                if (!seen.has(p.image_url)) {
                    seen.add(p.image_url);
                    list.push({ id: `p-${p.id}`, url: p.image_url, title: g.title, category: g.category });
                }
            });
            if (g.cover_url && !seen.has(g.cover_url)) {
                list.push({ id: `c-${g.id}`, url: g.cover_url, title: g.title, category: g.category });
            }
        }
        return list.slice(0, 6);
    }, [galleries]);

    return (
        <VillageLayout>
            {/* Hero Section — Animated Rural Village Landscape */}
            <section className="relative overflow-hidden border-b border-[#d5ecde] bg-gradient-to-b from-[#dcf2e4] via-[#f2faf5] to-[#fff4eb] pb-24 pt-8 text-[#13422e] dark:border-[#1e3428] dark:from-[#0c1d14] dark:via-[#102118] dark:to-[#191612] dark:text-[#ecf7f0] lg:pt-28">
                <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl dark:bg-orange-500/10" />
                <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-emerald-300/25 blur-3xl dark:bg-emerald-500/10" />

                {/* Animated Sun & Drifting Clouds */}
                <motion.div
                    animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute right-12 top-8 h-24 w-24 rounded-full bg-gradient-to-br from-amber-300/50 to-orange-400/30 blur-xl dark:from-amber-400/20 dark:to-orange-500/10"
                />
                <motion.div
                    animate={{ x: ['-10%', '110%'] }}
                    transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                    className="pointer-events-none absolute left-0 top-10 opacity-40 dark:opacity-15"
                >
                    <svg width="180" height="56" viewBox="0 0 180 56" fill="none">
                        <path
                            d="M36 44h108c13.255 0 24-9.85 24-22s-10.745-22-24-22c-2.6 0-5.1.38-7.45 1.09C131.6 8.3 122.1 2 111 2c-12.5 0-22.9 8.9-25.3 20.7C82.4 20.9 78.6 20 74.5 20c-10.2 0-18.8 6.9-21.3 16.2C48.3 34.8 42.4 34 36 34c-9.941 0-18 4.477-18 10s8.059 0 18 0z"
                            fill="white"
                        />
                    </svg>
                </motion.div>
                <motion.div
                    animate={{ x: ['110%', '-15%'] }}
                    transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
                    className="pointer-events-none absolute left-0 top-24 opacity-30 dark:opacity-10"
                >
                    <svg width="140" height="44" viewBox="0 0 180 56" fill="none">
                        <path
                            d="M36 44h108c13.255 0 24-9.85 24-22s-10.745-22-24-22c-2.6 0-5.1.38-7.45 1.09C131.6 8.3 122.1 2 111 2c-12.5 0-22.9 8.9-25.3 20.7C82.4 20.9 78.6 20 74.5 20c-10.2 0-18.8 6.9-21.3 16.2C48.3 34.8 42.4 34 36 34c-9.941 0-18 4.477-18 10s8.059 0 18 0z"
                            fill="white"
                        />
                    </svg>
                </motion.div>

                {/* Layered Rolling Village Hills */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none">
                    <motion.svg
                        animate={{ x: [0, -18, 0] }}
                        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                        viewBox="0 0 1440 160"
                        className="h-28 w-[104%] -ml-[2%] text-[#bfe5cd]/60 dark:text-[#153324]/60 sm:h-36"
                        preserveAspectRatio="none"
                    >
                        <path
                            fill="currentColor"
                            d="M0,96L80,85.3C160,75,320,53,480,64C640,75,800,117,960,122.7C1120,128,1280,96,1360,80L1440,64L1440,160L0,160Z"
                        />
                    </motion.svg>
                    <motion.svg
                        animate={{ x: [0, 14, 0] }}
                        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                        viewBox="0 0 1440 140"
                        className="-mt-20 h-24 w-[104%] -ml-[2%] text-[#a2d8b7]/55 dark:text-[#10291c]/70 sm:h-28"
                        preserveAspectRatio="none"
                    >
                        <path
                            fill="currentColor"
                            d="M0,64L90,74.7C180,85,360,107,540,101.3C720,96,900,64,1080,58.7C1260,53,1350,75,1395,85.3L1440,96L1440,140L0,140Z"
                        />
                    </motion.svg>
                </div>

                <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#c7e4d2] bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-orange-700 shadow-xs backdrop-blur-sm dark:border-[#274435] dark:bg-[#162a20] dark:text-orange-300">
                            <span>Portal Resmi Pemerintah Desa • Tahun 2025</span>
                        </div>
                        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#123d2a] dark:text-[#ecf7f0] sm:text-5xl">
                            Selamat Datang di{' '}
                            <span className="text-orange-600 dark:text-orange-400">
                                {settings.village_name || 'Desa Atu-Atu'}
                            </span>
                        </h1>
                        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#38664f] dark:text-[#a6c4b4] sm:text-lg">
                            {settings.hero_description ||
                                'Portal resmi Pemerintah Desa Atu-Atu, Kecamatan Pelaihari, Kabupaten Tanah Laut. Pusat informasi publik, transparansi APBDes, statistik kependudukan, dan layanan mandiri warga.'}
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <span
                                aria-disabled="true"
                                className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-orange-500/60 px-5 py-3 text-sm font-bold text-white/95 shadow-sm"
                            >
                                Ajukan Layanan Surat
                                <ArrowRight className="h-4 w-4" />
                            </span>
                            <Link
                                href="/apbdes"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#1b5e42] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#144732] dark:bg-[#247452] dark:hover:bg-[#2c8a62]"
                            >
                                Lihat APBDes 2025
                            </Link>
                            <Link
                                href="/pengaduan"
                                className="inline-flex items-center gap-2 rounded-xl border border-[#c4e2d0] bg-white px-5 py-3 text-sm font-semibold text-[#194c35] transition hover:border-orange-300 hover:text-orange-600 dark:border-[#284536] dark:bg-[#15281f] dark:text-[#d5ede0] dark:hover:border-orange-500/50"
                            >
                                Ruang Lapor
                            </Link>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:col-span-5"
                    >
                        <div className="relative overflow-hidden rounded-2xl border border-[#cde6d7] bg-white/95 p-6 shadow-xl backdrop-blur-md dark:border-[#243f31] dark:bg-[#14251c]/95">
                            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-orange-400/15 blur-2xl" />
                            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-center sm:text-left">
                                <motion.div
                                    whileHover={{ scale: 1.05, rotate: 1 }}
                                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                                    className="relative h-44 w-44 shrink-0 sm:h-52 sm:w-52"
                                >
                                    <img
                                        src="/images/aparatur/muhammad-rabbani-assegaf.png"
                                        alt={`Kepala Desa ${settings.head_name || 'Muhammad Rabbani Assegaf'}`}
                                        className="h-full w-full object-contain object-bottom drop-shadow-2xl"
                                    />
                                </motion.div>
                                <div className="min-w-0">
                                    <div className="inline-flex items-center rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
                                        Identitas & Status Desa
                                    </div>
                                    <div className="mt-2 text-xs font-semibold uppercase tracking-wide text-[#4f7863] dark:text-[#90b5a2]">
                                        Kepala Desa Atu-Atu
                                    </div>
                                    <div className="mt-0.5 text-xl font-extrabold leading-tight text-[#13422e] dark:text-[#ecf7f0] sm:text-2xl">
                                        {settings.head_name || 'Muhammad Rabbani Assegaf'}
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                                <div className="rounded-xl border border-[#dfefe5] bg-[#f4faf6] p-3 dark:border-[#223b2e] dark:bg-[#192e23]">
                                    <div className="text-xs text-[#4f7863] dark:text-[#90b5a2]">Status IDM</div>
                                    <div className="mt-0.5 text-base font-bold text-[#14422e] dark:text-[#ecf7f0] sm:text-lg">
                                        {profile?.idm_status || 'Mandiri'} ({profile?.idm_score?.toFixed(4)})
                                    </div>
                                </div>
                                <div className="rounded-xl border border-orange-100 bg-orange-50/70 p-3 dark:border-orange-500/20 dark:bg-orange-500/10">
                                    <div className="text-xs text-[#695645] dark:text-orange-200/80">Skor SDGs Desa</div>
                                    <div className="mt-0.5 text-base font-bold text-orange-600 dark:text-orange-300 sm:text-lg">
                                        {profile?.sdgs_score || 74.5}%
                                    </div>
                                </div>
                                <div className="rounded-xl border border-[#dfefe5] bg-[#f4faf6] p-3 dark:border-[#223b2e] dark:bg-[#192e23]">
                                    <div className="text-xs text-[#4f7863] dark:text-[#90b5a2]">Jumlah Dusun / RT</div>
                                    <div className="mt-0.5 font-bold text-[#14422e] dark:text-[#ecf7f0]">
                                        2 Dusun • 10 RT
                                    </div>
                                </div>
                                <div className="rounded-xl border border-[#dfefe5] bg-[#f4faf6] p-3 dark:border-[#223b2e] dark:bg-[#192e23]">
                                    <div className="text-xs text-[#4f7863] dark:text-[#90b5a2]">Jarak ke Kab/Kec</div>
                                    <div className="mt-0.5 font-bold text-[#14422e] dark:text-[#ecf7f0]">
                                        1,00 Km (Pelaihari)
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Floating Key Stats Bar */}
            <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#d4e9dc] bg-white p-5 shadow-xl dark:border-[#213a2d] dark:bg-[#112018] sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
                    <div className="border-b border-[#eaf5ee] pb-3 dark:border-[#1e3429] sm:border-r sm:border-b-0 sm:pb-0 sm:pr-4">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#547b67] dark:text-[#8eb19e]">
                            Total Penduduk
                        </div>
                        <div className="mt-1 text-2xl font-extrabold tabular-nums text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                            {Number(settings.population_total || 3549).toLocaleString('id-ID')}
                        </div>
                        <div className="mt-0.5 text-xs text-[#547b67] dark:text-[#8eb19e]">
                            1.788 Laki-laki • 1.761 Perempuan
                        </div>
                    </div>
                    <div className="border-b border-[#eaf5ee] pb-3 dark:border-[#1e3429] lg:border-r lg:border-b-0 lg:pb-0 lg:pr-4">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#547b67] dark:text-[#8eb19e]">
                            Kepala Keluarga
                        </div>
                        <div className="mt-1 text-2xl font-extrabold tabular-nums text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                            {Number(settings.household_total || 1047).toLocaleString('id-ID')} KK
                        </div>
                        <div className="mt-0.5 text-xs text-[#547b67] dark:text-[#8eb19e]">Kepadatan 1.183/km²</div>
                    </div>
                    <div className="border-b border-[#eaf5ee] pb-3 dark:border-[#1e3429] sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#547b67] dark:text-[#8eb19e]">
                            Luas Wilayah
                        </div>
                        <div className="mt-1 text-2xl font-extrabold tabular-nums text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                            {settings.area_total_ha || '136,50'} Ha
                        </div>
                        <div className="mt-0.5 text-xs text-[#547b67] dark:text-[#8eb19e]">
                            Pemukiman, Ladang & Sawah
                        </div>
                    </div>
                    <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#547b67] dark:text-[#8eb19e]">
                            APBDes {apbdes?.year || 2025}
                        </div>
                        <div className="mt-1 text-2xl font-extrabold tabular-nums text-orange-600 dark:text-orange-400 sm:text-3xl">
                            Rp 2,34 M
                        </div>
                        <div className="mt-0.5 text-xs tabular-nums text-[#547b67] dark:text-[#8eb19e]">
                            {formatRupiah(apbdes?.total_income || 2347514023)}
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Services (Interactive) */}
            <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                            Layanan & Menu Utama
                        </h2>
                        <p className="mt-1 text-sm text-[#4c7460] dark:text-[#96b6a5]">
                            Jelajahi menu interaktif portal resmi Pemerintah Desa Atu-Atu.
                        </p>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                        {(
                            [
                                ['semua', 'Semua Menu'],
                                ['layanan', 'Layanan Warga'],
                                ['transparansi', 'Data & Transparansi'],
                                ['ekonomi', 'Ekonomi & Peta'],
                            ] as const
                        ).map(([key, label]) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => setMenuCategory(key)}
                                className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                                    menuCategory === key
                                        ? 'bg-[#1b5e42] text-white shadow-sm dark:bg-[#257452]'
                                        : 'border border-[#d5ebde] bg-white text-[#23543e] hover:border-orange-300 hover:text-orange-600 dark:border-[#223a2e] dark:bg-[#12221a] dark:text-[#bdd9c9]'
                                }`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="mt-6 grid grid-cols-4 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                    {filteredServices.map((svc) => {
                        const Icon = svc.icon;
                        if (svc.disabled) {
                            return (
                                <div
                                    key={svc.href}
                                    aria-disabled="true"
                                    title={svc.title}
                                    aria-label={svc.title}
                                    className="relative flex cursor-not-allowed flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-[#dceee3] bg-white/60 p-3 opacity-70 dark:border-[#1f3429] dark:bg-[#112018]/60 sm:flex-row sm:items-start sm:justify-start sm:gap-4 sm:p-5"
                                >
                                    <div className={`shrink-0 rounded-xl p-3 ${svc.color}`}>
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <div className="hidden min-w-0 flex-1 sm:block">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <h3 className="font-bold text-[#2b5842] dark:text-[#bdd9c9]">
                                                {svc.title}
                                            </h3>
                                        </div>
                                        <p className="mt-1.5 text-sm leading-relaxed text-[#587e6a] dark:text-[#86a895]">
                                            {svc.desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={svc.href}
                                href={svc.href}
                                title={svc.title}
                                aria-label={svc.title}
                                className="group relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-[#d6ebde] bg-white p-3 transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg dark:border-[#213a2d] dark:bg-[#112018] dark:hover:border-orange-500/60 sm:flex-row sm:items-start sm:justify-start sm:gap-4 sm:p-5"
                            >
                                <div
                                    className={`shrink-0 rounded-xl p-3 transition duration-300 group-hover:scale-110 group-hover:rotate-3 ${svc.color}`}
                                >
                                    <Icon className="h-6 w-6" />
                                </div>
                                <div className="hidden min-w-0 flex-1 sm:block">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="font-bold text-[#13422e] group-hover:text-orange-600 dark:text-[#ecf7f0] dark:group-hover:text-orange-300">
                                            {svc.title}
                                        </h3>
                                        <ArrowRight className="h-4 w-4 text-[#93bca5] transition group-hover:translate-x-1 group-hover:text-orange-500" />
                                    </div>
                                    <p className="mt-1.5 text-sm leading-relaxed text-[#4b745f] dark:text-[#98b8a6]">
                                        {svc.desc}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Berita Terkini */}
            <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <Newspaper className="h-6 w-6 text-orange-500" />
                        <h2 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                            Berita & Kabar Desa
                        </h2>
                    </div>
                    <Link
                        href="/artikel"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-orange-600 hover:text-orange-700 dark:text-orange-400"
                    >
                        Semua Berita <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article) => (
                        <Link
                            key={article.id}
                            href={`/artikel/${article.slug}`}
                            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d6ebde] bg-white transition hover:border-orange-300 hover:shadow-lg dark:border-[#213a2d] dark:bg-[#112018] dark:hover:border-orange-500/60"
                        >
                            <div>
                                {article.image_url && (
                                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#e8f5ed] dark:bg-[#162b20]">
                                        <img
                                            src={article.image_url}
                                            alt={article.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                )}
                                <div className="p-6 pb-0">
                                    <span className="inline-block rounded-full bg-[#e8f5ed] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#1a553c] dark:bg-[#193527] dark:text-emerald-300">
                                        {article.category.replace('-', ' ')}
                                    </span>
                                    <h3 className="mt-3 text-lg font-bold leading-snug text-[#13422e] group-hover:text-orange-600 dark:text-[#ecf7f0] dark:group-hover:text-orange-300">
                                        {article.title}
                                    </h3>
                                    <p className="mt-2 line-clamp-3 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                                        {article.excerpt}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-5 flex items-center justify-between border-t border-[#eaf5ee] px-6 py-3.5 text-xs text-[#5b836e] dark:border-[#1d3428] dark:text-[#86a895]">
                                <span>{article.author_name}</span>
                                <span>{article.views}x dibaca</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Transparansi APBDes & Pembangunan */}
            <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                    <div className="min-w-0 rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] sm:p-6 lg:col-span-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="text-xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                                Transparansi APBDes {apbdes?.year || 2025}
                            </h2>
                            <Link
                                href="/apbdes"
                                className="text-xs font-bold text-orange-600 hover:underline dark:text-orange-400"
                            >
                                Detail Lengkap →
                            </Link>
                        </div>
                        <div className="mt-5 space-y-4">
                            <div>
                                <div className="text-xs font-bold uppercase tracking-wider text-[#547b67] dark:text-[#8eb19e]">
                                    Sumber Pendapatan Desa
                                </div>
                                <div className="mt-2 space-y-2.5">
                                    {incomeItems.slice(0, 4).map((item) => {
                                        const pct = Math.round(
                                            (item.budget_amount / (apbdes?.total_income || 1)) * 100,
                                        );
                                        return (
                                            <div key={item.id}>
                                                <div className="flex flex-col gap-0.5 text-xs font-semibold sm:flex-row sm:items-center sm:justify-between">
                                                    <span className="min-w-0 truncate text-[#2b5842] dark:text-[#cbe3d5] sm:pr-2">
                                                        {item.name}
                                                    </span>
                                                    <span className="shrink-0 tabular-nums text-[#13422e] dark:text-[#ecf7f0]">
                                                        {formatRupiah(item.budget_amount)}
                                                    </span>
                                                </div>
                                                <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#e8f5ed] dark:bg-[#192f24]">
                                                    <div
                                                        className="h-full rounded-full bg-[#2a7d58]"
                                                        style={{ width: `${Math.max(pct, 4)}%` }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="border-t border-[#eaf5ee] pt-4 dark:border-[#1e3429]">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#547b67] dark:text-[#8eb19e]">
                                    Alokasi Belanja Desa
                                </div>
                                <div className="mt-2 space-y-2.5">
                                    {expenseItems.map((item) => {
                                        const pct = Math.round(
                                            (item.budget_amount / (apbdes?.total_expense || 1)) * 100,
                                        );
                                        return (
                                            <div key={item.id}>
                                                <div className="flex justify-between text-xs font-semibold">
                                                    <span className="truncate pr-2 text-[#2b5842] dark:text-[#cbe3d5]">
                                                        {item.name}
                                                    </span>
                                                    <span className="shrink-0 tabular-nums text-orange-600 dark:text-orange-400">
                                                        {formatRupiah(item.budget_amount)} ({pct}%)
                                                    </span>
                                                </div>
                                                <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#e8f5ed] dark:bg-[#192f24]">
                                                    <div
                                                        className="h-full rounded-full bg-orange-500"
                                                        style={{ width: `${pct}%` }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="min-w-0 rounded-2xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] sm:p-6 lg:col-span-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="text-xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                                Progres Pembangunan 2025
                            </h2>
                            <Link
                                href="/pembangunan"
                                className="text-xs font-bold text-orange-600 hover:underline dark:text-orange-400"
                            >
                                Semua Kegiatan →
                            </Link>
                        </div>
                        <div className="mt-5 space-y-4">
                            {projects.map((proj) => (
                                <div
                                    key={proj.id}
                                    className="flex items-center gap-3 rounded-xl border border-[#e3f2e9] bg-[#f7fcf9] p-4 dark:border-[#1e3529] dark:bg-[#15281f]"
                                >
                                    {proj.image_url && (
                                        <img
                                            src={proj.image_url}
                                            alt={proj.title}
                                            loading="lazy"
                                            className="h-14 w-14 shrink-0 rounded-xl object-cover"
                                        />
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="min-w-0">
                                                <h3 className="truncate text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                                    {proj.title}
                                                </h3>
                                                <div className="mt-0.5 truncate text-xs text-[#547b67] dark:text-[#8eb19e]">
                                                    {proj.location} • {proj.funding_source}
                                                </div>
                                            </div>
                                            <span className="shrink-0 rounded-full bg-[#e3f4ea] px-2.5 py-0.5 text-xs font-bold text-[#1b5e42] dark:bg-[#1a3829] dark:text-emerald-300">
                                                {proj.progress_pct}%
                                            </span>
                                        </div>
                                        <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-[#dceddf] dark:bg-[#1f3b2d]">
                                            <div
                                                className="h-full rounded-full bg-[#2a7d58]"
                                                style={{ width: `${proj.progress_pct}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Perangkat Desa */}
            <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <Users className="h-6 w-6 text-orange-500" />
                        <h2 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                            Pemerintah Desa Atu-Atu
                        </h2>
                    </div>
                    <Link
                        href="/pemerintah"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-orange-600 hover:text-orange-700 dark:text-orange-400"
                    >
                        Struktur Lengkap <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
                <div className="mt-6 overflow-hidden pb-4 pt-2">
                    <motion.div
                        animate={{ x: ['0%', '-50%'] }}
                        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
                        className="flex w-max gap-5"
                    >
                        {[...officials, ...officials].map((off, idx) => (
                            <div key={`${off.id}-${idx}`} className="w-52 shrink-0 sm:w-64">
                                <OfficialPhotoCard official={off} />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Galeri Foto Grid Preview (shown when photos uploaded) */}
            {homePhotos.length > 0 && (
                <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <Camera className="h-6 w-6 text-orange-500" />
                            <h2 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                                Galeri Dokumentasi Desa
                            </h2>
                        </div>
                        <Link
                            href="/galeri"
                            className="inline-flex items-center gap-1 text-sm font-semibold text-orange-600 hover:text-orange-700 dark:text-orange-400"
                        >
                            Lihat Foto Grid <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                    <div className="mt-6 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-4">
                        {homePhotos.map((photo, idx) => (
                            <Link
                                key={photo.id}
                                href="/galeri"
                                className={`group relative overflow-hidden rounded-2xl border border-[#d4e9dc] dark:border-[#213a2d] ${
                                    idx === 0 && homePhotos.length >= 3 ? 'col-span-2 row-span-2' : ''
                                }`}
                            >
                                <img
                                    src={photo.url}
                                    alt={photo.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0d291c]/85 via-transparent to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 p-3">
                                    <span className="rounded-full bg-orange-600/90 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                                        {photo.category}
                                    </span>
                                    <div className="mt-1 truncate text-xs font-bold text-white sm:text-sm">
                                        {photo.title}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Lapak Desa & Peta Lokasi */}
            <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Building2 className="h-5 w-5 text-orange-500" />
                                <h2 className="text-xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                                    Lapak Desa & BUMDes
                                </h2>
                            </div>
                            <Link
                                href="/lapak"
                                className="text-xs font-bold text-orange-600 hover:underline dark:text-orange-400"
                            >
                                Lihat Semua Produk →
                            </Link>
                        </div>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            {products.map((p) => (
                                <div
                                    key={p.id}
                                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d6ebde] bg-white shadow-sm dark:border-[#213a2d] dark:bg-[#112018]"
                                >
                                    <div>
                                        {p.image_url && (
                                            <div className="aspect-[16/10] w-full overflow-hidden bg-[#e8f5ed] dark:bg-[#162b20]">
                                                <img
                                                    src={p.image_url}
                                                    alt={p.name}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        )}
                                        <div className="p-5 pb-0">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold uppercase text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                                                    {p.is_bumdes ? 'BUMDes' : p.category}
                                                </span>
                                                <span className="text-sm font-extrabold tabular-nums text-[#13422e] dark:text-[#ecf7f0]">
                                                    {formatRupiah(p.price)}/{p.unit}
                                                </span>
                                            </div>
                                            <h3 className="mt-2.5 font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                                {p.name}
                                            </h3>
                                            <p className="mt-1 line-clamp-2 text-xs text-[#4b745f] dark:text-[#98b8a6]">
                                                {p.description}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between border-t border-[#eaf5ee] px-5 py-3.5 text-xs dark:border-[#1d3428]">
                                        <span className="text-[#547b67] dark:text-[#8eb19e]">{p.seller_name}</span>
                                        <a
                                            href={`https://wa.me/${p.seller_phone}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="font-bold text-[#1d6b4a] hover:underline dark:text-emerald-300"
                                        >
                                            Pesan WA
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                                Peta Lokasi Desa Atu-Atu
                            </h2>
                            <Link
                                href="/peta"
                                className="text-xs font-bold text-orange-600 hover:underline dark:text-orange-400"
                            >
                                Peta Interaktif →
                            </Link>
                        </div>
                        <div className="mt-4 overflow-hidden rounded-2xl border border-[#d6ebde] bg-white shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                            <iframe
                                title="Peta Desa Atu-Atu"
                                className="h-64 w-full border-0"
                                src="https://www.openstreetmap.org/export/embed.html?bbox=114.7829%2C-3.8058%2C114.8029%2C-3.7858&layer=mapnik&marker=-3.7958638747448963%2C114.7929226284864"
                            />
                            <div className="p-4 text-xs text-[#4b745f] dark:text-[#98b8a6]">
                                <div className="font-bold text-[#13422e] dark:text-[#ecf7f0]">Kantor Desa Atu-Atu</div>
                                <div>
                                    Koordinat: -3.795863, 114.792922 • Galeri kegiatan terbaru:{' '}
                                    {galleries[0]?.title || 'Musrenbangdes 2025'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </VillageLayout>
    );
}
