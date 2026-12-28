import { Form, Link } from '@inertiajs/react';
import { motion } from 'motion/react';

export default function Login() {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#eef8f1] via-[#f7fcf9] to-[#e1f2e7] px-4 py-12 dark:from-[#0a140f] dark:via-[#0f1d16] dark:to-[#09120d]">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full max-w-md"
            >
                <div className="mb-6 flex flex-col items-center text-center">
                    <img
                        src="/images/logo-desa-atuatu.png"
                        alt="Logo Desa Atu-Atu"
                        className="h-20 w-20 object-contain drop-shadow-md"
                    />
                    <h1 className="mt-3 text-xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                        Login Panel Perangkat Desa
                    </h1>
                    <p className="mt-1 text-xs text-[#547b67] dark:text-[#8eb19e]">
                        Pemerintah Desa Atu-Atu • Kecamatan Pelaihari
                    </p>
                </div>

                <div className="rounded-2xl border border-[#d6ebde] bg-white/95 p-8 shadow-xl backdrop-blur-md dark:border-[#213a2d] dark:bg-[#112018]/95">
                    <Form action="/login" method="post" className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                required
                                defaultValue="admin@desaatuatu.com"
                                className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2.5 text-sm text-[#13422e] focus:border-orange-500 focus:outline-none dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                required
                                className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2.5 text-sm text-[#13422e] focus:border-orange-500 focus:outline-none dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full rounded-xl bg-[#1b5e42] py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#144732] dark:bg-[#257452] dark:hover:bg-[#2c8a62]"
                        >
                            Masuk ke Dashboard
                        </button>
                    </Form>

                    <div className="mt-5 text-center">
                        <Link
                            href="/"
                            className="text-xs font-semibold text-[#4b745f] transition hover:text-orange-600 dark:text-[#8eb19e]"
                        >
                            &larr; Kembali ke Beranda Desa
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
