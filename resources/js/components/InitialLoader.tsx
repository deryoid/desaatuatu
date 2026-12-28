import { useEffect, useState } from 'react';

const SESSION_KEY = 'desa_atuatu_visited';

export default function InitialLoader() {
    const [visible, setVisible] = useState(false);
    const [fading, setFading] = useState(false);

    useEffect(() => {
        try {
            if (sessionStorage.getItem(SESSION_KEY) === '1') {
                return;
            }
            sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
            return;
        }

        setVisible(true);

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const fadeTimer = window.setTimeout(() => setFading(true), reduceMotion ? 200 : 850);
        const hideTimer = window.setTimeout(() => setVisible(false), reduceMotion ? 350 : 1300);

        return () => {
            window.clearTimeout(fadeTimer);
            window.clearTimeout(hideTimer);
        };
    }, []);

    if (!visible) {
        return null;
    }

    return (
        <div
            role="status"
            aria-label="Memuat Portal Resmi Desa Atu-Atu"
            className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#eef8f1] px-6 text-[#14422e] transition-opacity duration-500 dark:bg-[#0b1510] dark:text-[#ecf7f0] ${
                fading ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
        >
            <div className="relative flex items-center justify-center">
                <div className="absolute h-28 w-28 animate-ping rounded-full bg-orange-500/20" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl bg-white/95 p-2 shadow-xl ring-2 ring-orange-400/80 dark:bg-[#13261c] dark:ring-orange-400/60">
                    <img
                        src="/images/logo-desa-atuatu.png"
                        alt="Logo Desa Atu-Atu"
                        className="h-full w-full object-contain"
                    />
                </div>
            </div>

            <div className="mt-6 text-center">
                <h1 className="text-xl font-extrabold tracking-tight text-[#14422e] dark:text-[#ecf7f0] sm:text-2xl">
                    Pemerintah Desa Atu-Atu
                </h1>
                <p className="mt-1 text-xs font-semibold text-orange-600 dark:text-orange-400 sm:text-sm">
                    Kecamatan Pelaihari • Kabupaten Tanah Laut
                </p>
            </div>

            <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-[#d3ebdc] dark:bg-[#1e3528]">
                <div className="h-full w-full origin-left animate-[loader-bar_0.9s_ease-out_forwards] rounded-full bg-gradient-to-r from-[#22704e] to-orange-500" />
            </div>
        </div>
    );
}
