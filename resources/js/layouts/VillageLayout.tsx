import { Link, usePage } from '@inertiajs/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
    Bot,
    ChevronDown,
    ExternalLink,
    FileText,
    Home as HomeIcon,
    Landmark,
    MapPin,
    Menu as MenuIcon,
    MessageSquareWarning,
    Moon,
    ShieldCheck,
    Sun,
    X,
} from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import InitialLoader from '../components/InitialLoader';
import type { MenuItem, SharedProps } from '../types/desa';

gsap.registerPlugin(ScrollTrigger);

interface VillageLayoutProps {
    children: ReactNode;
}

export function formatRupiah(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(amount);
}

export default function VillageLayout({ children }: VillageLayoutProps) {
    const page = usePage<SharedProps>();
    const { settings, menus, auth } = page.props;
    const flash = (page as unknown as { flash?: { toast?: string } }).flash;
    const toast = typeof flash?.toast === 'string' ? flash.toast : null;

    const [mobileOpen, setMobileOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<number | null>(null);
    const [mobileExpandedId, setMobileExpandedId] = useState<number | null>(null);
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const lenis = new Lenis({
            duration: 1.15,
            smoothWheel: true,
        });

        lenis.on('scroll', ScrollTrigger.update);

        const tick = (time: number) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const ctx = gsap.context(() => {
            const headings = document.querySelectorAll('main h1, main h2');
            headings.forEach((el) => {
                if (el.getAttribute('data-gsap-words') === '1') return;
                const text = el.textContent?.trim();
                if (!text || el.children.length > 0) return;

                el.setAttribute('data-gsap-words', '1');
                const words = text.split(/\s+/);
                el.innerHTML = words
                    .map(
                        (w) =>
                            `<span class="inline-block overflow-hidden align-top"><span class="gsap-word inline-block">${w}&nbsp;</span></span>`,
                    )
                    .join('');

                gsap.from(el.querySelectorAll('.gsap-word'), {
                    yPercent: 110,
                    opacity: 0,
                    duration: 0.65,
                    stagger: 0.05,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 88%',
                        once: true,
                    },
                });
            });
        });

        return () => {
            ctx.revert();
            gsap.ticker.remove(tick);
            lenis.destroy();
        };
    }, []);

    useEffect(() => {
        setIsDark(document.documentElement.classList.contains('dark'));
    }, []);

    const toggleTheme = () => {
        const nextDark = !isDark;
        setIsDark(nextDark);
        document.documentElement.classList.toggle('dark', nextDark);
        document.documentElement.style.colorScheme = nextDark ? 'dark' : 'light';
        try {
            localStorage.setItem('desa-theme', nextDark ? 'dark' : 'light');
        } catch {
            // ignore storage errors
        }
    };

    const villageName = settings.village_name || 'Desa Atu-Atu';
    const districtName = settings.district_name || 'Kecamatan Pelaihari';
    const regencyName = settings.regency_name || 'Kabupaten Tanah Laut';

    const renderNavLink = (item: MenuItem, isChild = false) => {
        if (item.is_external) {
            if (item.url === '/layanan-mandiri') {
                return (
                    <span
                        key={item.id}
                        aria-disabled="true"
                        className={
                            isChild
                                ? 'block cursor-not-allowed rounded-lg px-3 py-2 text-sm text-slate-400 dark:text-emerald-200/40'
                                : 'cursor-not-allowed text-sm font-semibold text-slate-400 dark:text-emerald-200/40'
                        }
                    >
                        {item.title}
                    </span>
                );
            }

            return (
                <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className={
                        isChild
                            ? 'flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#1e4a36] transition hover:bg-[#ebf7ef] hover:text-orange-700 dark:text-emerald-100 dark:hover:bg-[#193024] dark:hover:text-orange-300'
                            : 'text-sm font-semibold text-[#1e4a36] transition hover:text-orange-600 dark:text-emerald-100 dark:hover:text-orange-300'
                    }
                >
                    <span>{item.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#5d8772] dark:text-emerald-400/70" />
                </a>
            );
        }

        if (item.url === '/layanan-mandiri') {
            return (
                <span
                    key={item.id}
                    aria-disabled="true"
                    className={
                        isChild
                            ? 'block cursor-not-allowed rounded-lg px-3 py-2 text-sm text-slate-400 dark:text-emerald-200/40'
                            : 'cursor-not-allowed text-sm font-semibold text-slate-400 dark:text-emerald-200/40'
                    }
                >
                    {item.title}
                </span>
            );
        }

        return (
            <Link
                key={item.id}
                href={item.url}
                onClick={() => {
                    setOpenDropdown(null);
                    setMobileOpen(false);
                }}
                className={
                    isChild
                        ? 'block rounded-lg px-3 py-2 text-sm text-[#1e4a36] transition hover:bg-[#ebf7ef] hover:text-orange-700 dark:text-emerald-100 dark:hover:bg-[#193024] dark:hover:text-orange-300'
                        : 'text-sm font-semibold text-[#1e4a36] transition hover:text-orange-600 dark:text-emerald-100 dark:hover:text-orange-300'
                }
            >
                {item.title}
            </Link>
        );
    };

    return (
        <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#f4faf6] text-[#143d2b] transition-colors duration-200 dark:bg-[#0b1510] dark:text-[#eaf5ee]">
            <InitialLoader />

            {/* Top Info Bar */}
            <div className="border-b border-[#d7ecdf] bg-[#e6f4eb] text-xs text-[#23523c] dark:border-[#1c3226] dark:bg-[#0e1c15] dark:text-[#b2d0bf]">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
                    <div className="flex min-w-0 items-center gap-3">
                        <span className="inline-flex min-w-0 items-center gap-1.5 truncate font-semibold text-orange-700 dark:text-orange-300">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                            <span className="truncate">
                                {districtName}, {regencyName}
                            </span>
                        </span>
                        <span className="hidden text-[#90bda4] dark:text-[#3e6450] sm:inline">•</span>
                        <span className="hidden text-[#396751] dark:text-[#98bcae] sm:inline">
                            Kode Kemendagri: {settings.village_code || '6301060014'}
                        </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                        <Link
                            href="/ppid"
                            className="hidden font-medium transition hover:text-orange-600 dark:hover:text-orange-300 sm:inline"
                        >
                            PPID Desa
                        </Link>
                        {auth?.user ? (
                            <Link
                                href="/admin"
                                className="inline-flex items-center gap-1 rounded-full bg-orange-600 px-3 py-0.5 font-semibold text-white transition hover:bg-orange-700"
                            >
                                <ShieldCheck className="h-3.5 w-3.5" />
                                Panel Admin
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-1 font-semibold text-[#1e523a] transition hover:text-orange-600 dark:text-[#b8d8c6] dark:hover:text-orange-300"
                            >
                                <ShieldCheck className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline">Login Perangkat</span>
                                <span className="sm:hidden">Admin</span>
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Floating Sticky Main Navbar */}
            <div className="sticky top-3 z-40 mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
                <header className="rounded-2xl border border-[#d8ece0]/90 bg-white/90 shadow-lg shadow-[#13422e]/5 backdrop-blur-xl transition-all dark:border-[#1e3428]/90 dark:bg-[#101e17]/90">
                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
                    <Link href="/" className="flex min-w-0 items-center gap-3">
                        <img
                            src="/images/logo-desa-atuatu.png"
                            alt={`Logo ${villageName}`}
                            className="h-11 w-11 shrink-0 object-contain drop-shadow-sm"
                        />
                        <div className="min-w-0">
                            <div className="truncate text-base font-extrabold tracking-tight text-[#144530] dark:text-[#ecf7f0]">
                                {villageName}
                            </div>
                            <div className="truncate text-[11px] font-medium text-[#527a66] dark:text-[#90b5a1]">
                                {districtName} • {regencyName}
                            </div>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden items-center gap-1 lg:flex">
                        {menus.map((menu) => {
                            const hasChildren = menu.children && menu.children.length > 0;
                            if (!hasChildren) {
                                return (
                                    <div key={menu.id} className="px-3 py-2">
                                        {renderNavLink(menu)}
                                    </div>
                                );
                            }

                            const isOpen = openDropdown === menu.id;
                            return (
                                <div
                                    key={menu.id}
                                    className="relative"
                                    onMouseEnter={() => setOpenDropdown(menu.id)}
                                    onMouseLeave={() => setOpenDropdown(null)}
                                >
                                    <button
                                        type="button"
                                        onClick={() => setOpenDropdown(isOpen ? null : menu.id)}
                                        className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-[#1e4a36] transition hover:bg-[#ecf7f0] hover:text-orange-600 dark:text-emerald-100 dark:hover:bg-[#192f24] dark:hover:text-orange-300"
                                    >
                                        <span>{menu.title}</span>
                                        <ChevronDown className="h-3.5 w-3.5 text-[#5f8974] dark:text-emerald-400/70" />
                                    </button>
                                    {isOpen && (
                                        <div className="absolute left-0 top-full w-64 rounded-xl border border-[#d4e9dc] bg-white p-2 shadow-xl dark:border-[#243d30] dark:bg-[#13241b]">
                                            <div className="max-h-[70vh] overflow-y-auto">
                                                {menu.children?.map((child) => renderNavLink(child, true))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={isDark ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}
                            title={isDark ? 'Mode Terang' : 'Mode Gelap'}
                            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#d2e8da] bg-[#f2faf5] text-[#1f5c41] transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 dark:border-[#274435] dark:bg-[#172c21] dark:text-orange-300 dark:hover:border-orange-500/50 dark:hover:bg-[#1f392b]"
                        >
                            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                        </button>

                        <span
                            aria-disabled="true"
                            className="ml-2 cursor-not-allowed rounded-xl bg-orange-500/55 px-4 py-2 text-sm font-semibold text-white/90"
                        >
                            Layanan Mandiri
                        </span>
                    </nav>

                    {/* Mobile Theme Toggle & Hamburger */}
                    <div className="flex items-center gap-2 lg:hidden">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={isDark ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d2e8da] bg-[#f2faf5] text-[#1f5c41] transition hover:text-orange-600 dark:border-[#274435] dark:bg-[#172c21] dark:text-orange-300"
                        >
                            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                        </button>
                        <button
                            type="button"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="rounded-xl p-2 text-[#1b4a35] hover:bg-[#eaf6ee] dark:text-emerald-100 dark:hover:bg-[#1a3025]"
                            aria-label="Buka Menu"
                        >
                            {mobileOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Drawer (Accordion) */}
                {mobileOpen && (
                    <div className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-[#d8ece0] bg-white px-4 py-4 shadow-lg dark:border-[#1e3428] dark:bg-[#101e17] lg:hidden">
                        <div className="space-y-1">
                            {menus.map((menu) => {
                                const hasChildren = Boolean(menu.children && menu.children.length > 0);
                                const isExpanded = mobileExpandedId === menu.id;

                                if (!hasChildren) {
                                    return (
                                        <div
                                            key={menu.id}
                                            className="border-b border-[#ebf5ee] py-1 dark:border-[#1c3126]"
                                        >
                                            {renderNavLink(menu, true)}
                                        </div>
                                    );
                                }

                                return (
                                    <div key={menu.id} className="border-b border-[#ebf5ee] py-1 dark:border-[#1c3126]">
                                        <button
                                            type="button"
                                            onClick={() => setMobileExpandedId(isExpanded ? null : menu.id)}
                                            className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-bold text-[#144530] transition hover:bg-[#f2faf5] dark:text-[#e3f3e9] dark:hover:bg-[#172b20]"
                                        >
                                            <span>{menu.title}</span>
                                            <ChevronDown
                                                className={`h-4 w-4 text-[#638c77] transition-transform dark:text-emerald-400/70 ${
                                                    isExpanded ? 'rotate-180 text-orange-500' : ''
                                                }`}
                                            />
                                        </button>
                                        {isExpanded && (
                                            <div className="mb-2 mt-1 space-y-1 border-l-2 border-orange-300 pl-3 dark:border-orange-500/50">
                                                {menu.children?.map((child) => renderNavLink(child, true))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                            <div className="pt-3">
                                <span
                                    aria-disabled="true"
                                    className="flex min-h-[44px] w-full cursor-not-allowed items-center justify-center rounded-xl bg-orange-500/55 py-2.5 text-sm font-semibold text-white/90"
                                >
                                    Layanan Mandiri Warga
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </header>
            </div>

            {toast && (
                <div className="mx-auto mt-4 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 shadow-sm dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-200">
                        {toast}
                    </div>
                </div>
            )}

            <main className="grow">{children}</main>

            {/* Footer */}
            <footer className="mt-16 border-t border-[#cce4d6] bg-[#e6f4eb] pb-20 text-[#2b5842] dark:border-[#1d3428] dark:bg-[#0e1c15] dark:text-[#a8c6b5] sm:pb-0">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-3">
                            <img
                                src="/images/logo-desa-atuatu.png"
                                alt={`Logo ${villageName}`}
                                className="h-12 w-12 shrink-0 object-contain drop-shadow-sm"
                            />
                            <div>
                                <div className="text-lg font-bold text-[#14422e] dark:text-[#ecf7f0]">
                                    Pemerintah {villageName}
                                </div>
                                <div className="text-xs text-[#4b7760] dark:text-[#89ab98]">
                                    {districtName}, {regencyName}, Kalimantan Selatan
                                </div>
                            </div>
                        </div>
                        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#38664f] dark:text-[#a3c1b0]">
                            {settings.office_address ||
                                'Jl. Kolonel Soepirman RT 003 RW 001, Desa Atu-Atu, Kec. Pelaihari, Kab. Tanah Laut'}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3 text-xs">
                            <a
                                href={settings.instagram || 'https://instagram.com/pemdesatuatu'}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg border border-[#c6e2d1] bg-white px-3 py-1.5 font-medium text-[#1e533c] transition hover:border-orange-400 hover:bg-orange-500 hover:text-white dark:border-[#244132] dark:bg-[#15281e] dark:text-[#cce5d7] dark:hover:bg-orange-600"
                            >
                                IG: @pemdesatuatu
                            </a>
                            <a
                                href={settings.facebook || 'https://facebook.com/desaatuatu'}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg border border-[#c6e2d1] bg-white px-3 py-1.5 font-medium text-[#1e533c] transition hover:border-orange-400 hover:bg-orange-500 hover:text-white dark:border-[#244132] dark:bg-[#15281e] dark:text-[#cce5d7] dark:hover:bg-orange-600"
                            >
                                FB: desaatuatu
                            </a>
                            <a
                                href={settings.tiktok || 'https://tiktok.com/@desa.atuatu'}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg border border-[#c6e2d1] bg-white px-3 py-1.5 font-medium text-[#1e533c] transition hover:border-orange-400 hover:bg-orange-500 hover:text-white dark:border-[#244132] dark:bg-[#15281e] dark:text-[#cce5d7] dark:hover:bg-orange-600"
                            >
                                TikTok: @desa.atuatu
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#14422e] dark:text-[#ecf7f0]">
                            Akses Cepat
                        </h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li>
                                <Link href="/statistik" className="hover:text-orange-600 dark:hover:text-orange-300">
                                    Statistik Kependudukan
                                </Link>
                            </li>
                            <li>
                                <Link href="/apbdes" className="hover:text-orange-600 dark:hover:text-orange-300">
                                    Transparansi APBDes 2025
                                </Link>
                            </li>
                            <li>
                                <span
                                    aria-disabled="true"
                                    className="cursor-not-allowed text-[#7aa38e] dark:text-[#557966]"
                                >
                                    Layanan Mandiri Surat
                                </span>
                            </li>
                            <li>
                                <Link href="/pengaduan" className="hover:text-orange-600 dark:hover:text-orange-300">
                                    Ruang Lapor Warga
                                </Link>
                            </li>
                            <li>
                                <Link href="/lapak" className="hover:text-orange-600 dark:hover:text-orange-300">
                                    Lapak Desa & UMKM
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#14422e] dark:text-[#ecf7f0]">
                            Tautan Pemerintah
                        </h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li>
                                <a
                                    href="https://tanahlautkab.go.id"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-orange-600 dark:hover:text-orange-300"
                                >
                                    Pemkab Tanah Laut
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://kalselprov.go.id"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-orange-600 dark:hover:text-orange-300"
                                >
                                    Pemprov Kalimantan Selatan
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.kemendesa.go.id"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-orange-600 dark:hover:text-orange-300"
                                >
                                    Kementerian Desa PDTT
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://cekbansos.kemensos.go.id"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-orange-600 dark:hover:text-orange-300"
                                >
                                    Cek Bansos Kemensos
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-[#cbe4d5] py-4 text-center text-xs text-[#4b7760] dark:border-[#1d3428] dark:text-[#84a694]">
                    © {new Date().getFullYear()} Pemerintah {villageName} • Sistem Informasi Desa Digital Terpadu
                </div>
            </footer>

            {/* Floating Chatbot Button (Desktop & Tablet) */}
            <Link
                href="/chatbot"
                className="fixed bottom-5 right-5 z-30 hidden items-center gap-2 rounded-full bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-orange-700 sm:flex"
            >
                <Bot className="h-5 w-5" />
                <span>Tanya Desa Atu-Atu</span>
            </Link>

            {/* Mobile Quick-Access Bottom Bar */}
            <nav
                aria-label="Navigasi cepat mobile"
                className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-[#d6ebde] bg-white/95 backdrop-blur-md dark:border-[#1e3428] dark:bg-[#101e17]/95 sm:hidden"
            >
                <Link
                    href="/"
                    className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-[#3f6a54] hover:text-orange-600 dark:text-[#9fc1af] dark:hover:text-orange-300"
                >
                    <HomeIcon className="h-5 w-5" />
                    <span>Beranda</span>
                </Link>
                <span
                    aria-disabled="true"
                    className="flex min-h-[56px] cursor-not-allowed flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-slate-300 dark:text-emerald-900"
                >
                    <FileText className="h-5 w-5" />
                    <span>Layanan</span>
                </span>
                <Link
                    href="/pengaduan"
                    className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-[#3f6a54] hover:text-orange-600 dark:text-[#9fc1af] dark:hover:text-orange-300"
                >
                    <MessageSquareWarning className="h-5 w-5" />
                    <span>Lapor</span>
                </Link>
                <Link
                    href="/apbdes"
                    className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-[#3f6a54] hover:text-orange-600 dark:text-[#9fc1af] dark:hover:text-orange-300"
                >
                    <Landmark className="h-5 w-5" />
                    <span>APBDes</span>
                </Link>
                <Link
                    href="/chatbot"
                    className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-orange-600 dark:text-orange-400"
                >
                    <Bot className="h-5 w-5" />
                    <span>Tanya</span>
                </Link>
            </nav>
        </div>
    );
}
