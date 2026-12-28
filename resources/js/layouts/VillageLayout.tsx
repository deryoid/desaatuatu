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

            {/* Floating Liquid Glass Pill-Shaped Main Navbar (Desktop Only) */}
            <div className="pointer-events-none fixed inset-x-0 top-3 z-40 mx-auto hidden w-full max-w-7xl px-3 sm:px-6 lg:block lg:px-8">
                <header className="pointer-events-auto rounded-full border border-white/70 bg-white/80 shadow-[0_8px_32px_rgba(19,66,46,0.12)] backdrop-blur-2xl ring-1 ring-[#cce4d6]/60 transition-all dark:border-white/10 dark:bg-[#101e17]/80 dark:ring-white/10">
                    <div className="flex items-center justify-between gap-3 px-4 py-2 sm:px-6">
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

            <main className="grow overflow-x-hidden">{children}</main>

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

            {/* Mobile Sidebar Drawer (from Bottom Bar Menu) */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 flex lg:hidden">
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-xs"
                        onClick={() => setMobileOpen(false)}
                    />
                    <aside className="relative z-10 flex h-full w-72 max-w-[82vw] flex-col overflow-y-auto border-r border-[#d6ebde] bg-white p-5 shadow-2xl dark:border-[#1e3428] dark:bg-[#101e17]">
                        <div className="flex items-center justify-between border-b border-[#e4f2e9] pb-4 dark:border-[#1e3428]">
                            <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5">
                                <img
                                    src="/images/logo-desa-atuatu.png"
                                    alt={`Logo ${villageName}`}
                                    className="h-10 w-10 object-contain"
                                />
                                <div>
                                    <div className="text-sm font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                                        {villageName}
                                    </div>
                                    <div className="text-[11px] text-[#527a66] dark:text-[#90b5a1]">{districtName}</div>
                                </div>
                            </Link>
                            <button
                                type="button"
                                onClick={() => setMobileOpen(false)}
                                aria-label="Tutup menu"
                                className="rounded-lg p-1.5 text-[#3f6a54] hover:bg-[#edf7f1] dark:text-[#9fc1af] dark:hover:bg-[#182c21]"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="mt-4 flex-1 space-y-1.5">
                            {menus.map((item) => (
                                <div key={item.title} className="space-y-1">
                                    <Link
                                        href={item.url}
                                        onClick={() => setMobileOpen(false)}
                                        className="block rounded-xl px-3 py-2 text-sm font-bold text-[#14422e] hover:bg-[#eef8f2] dark:text-[#ecf7f0] dark:hover:bg-[#172c21]"
                                    >
                                        {item.title}
                                    </Link>
                                    {item.children && item.children.length > 0 && (
                                        <div className="ml-3 space-y-1 border-l-2 border-[#d6ebde] pl-3 dark:border-[#213a2d]">
                                            {item.children.map((sub) => (
                                                <Link
                                                    key={sub.url}
                                                    href={sub.url}
                                                    onClick={() => setMobileOpen(false)}
                                                    className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#426f58] hover:text-orange-600 dark:text-[#9ec1ae] dark:hover:text-orange-300"
                                                >
                                                    {sub.title}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 space-y-2 border-t border-[#e4f2e9] pt-4 dark:border-[#1e3428]">
                            <button
                                type="button"
                                onClick={toggleTheme}
                                className="flex w-full items-center justify-between rounded-xl border border-[#d6ebde] px-3 py-2 text-xs font-semibold text-[#13422e] dark:border-[#213a2d] dark:text-[#ecf7f0]"
                            >
                                <span>{isDark ? 'Mode Terang' : 'Mode Gelap'}</span>
                                {isDark ? <Sun className="h-4 w-4 text-orange-400" /> : <Moon className="h-4 w-4" />}
                            </button>
                            <Link
                                href={auth?.user ? '/admin' : '/login'}
                                onClick={() => setMobileOpen(false)}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1b5e42] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#144732] dark:bg-[#257452]"
                            >
                                <ShieldCheck className="h-4 w-4" />
                                <span>{auth?.user ? 'Panel Admin' : 'Login Perangkat'}</span>
                            </Link>
                        </div>
                    </aside>
                </div>
            )}

            {/* Mobile Floating Liquid-Glass Bottom Bar */}
            <nav
                aria-label="Navigasi cepat mobile"
                className="fixed inset-x-3 bottom-3 z-30 grid grid-cols-5 rounded-full border border-white/70 bg-white/85 px-2 shadow-[0_8px_32px_rgba(19,66,46,0.16)] backdrop-blur-2xl ring-1 ring-[#cce4d6]/60 dark:border-white/10 dark:bg-[#101e17]/85 dark:ring-white/10 lg:hidden"
            >
                <Link
                    href="/"
                    className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-[#3f6a54] hover:text-orange-600 dark:text-[#9fc1af] dark:hover:text-orange-300"
                >
                    <HomeIcon className="h-5 w-5" />
                    <span>Beranda</span>
                </Link>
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
                <button
                    type="button"
                    onClick={() => setMobileOpen(true)}
                    className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-[#13422e] hover:text-orange-600 dark:text-[#ecf7f0] dark:hover:text-orange-300"
                >
                    <MenuIcon className="h-5 w-5" />
                    <span>Menu</span>
                </button>
            </nav>
        </div>
    );
}
