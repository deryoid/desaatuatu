import { Form } from '@inertiajs/react';
import VillageLayout from '../../layouts/VillageLayout';

export default function Login() {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-md px-4 py-16">
                <div className="rounded-2xl border border-[#d6ebde] bg-white p-8 shadow-lg dark:border-[#213a2d] dark:bg-[#112018]">
                    <h1 className="text-xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                        Login Panel Perangkat Desa
                    </h1>
                    <p className="mt-1 text-xs text-[#547b67] dark:text-[#8eb19e]">
                        Masuk untuk mengelola berita, layanan surat, pengaduan, lapak UMKM, dan pengaturan Desa Atu-Atu.
                    </p>

                    <Form action="/login" method="post" className="mt-6 space-y-4">
                        <div>
                            <label className="block text-xs font-bold uppercase text-[#3d6a53] dark:text-[#9fc1af]">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                required
                                defaultValue="admin@desaatuatu.desa.id"
                                className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] focus:border-orange-500 focus:outline-none dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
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
                                className="mt-1 w-full rounded-xl border border-[#cbe3d4] bg-white px-3 py-2 text-sm text-[#13422e] focus:border-orange-500 focus:outline-none dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full rounded-xl bg-[#1b5e42] py-2.5 text-sm font-bold text-white transition hover:bg-[#144732] dark:bg-[#257452] dark:hover:bg-[#2c8a62]"
                        >
                            Masuk ke Dashboard
                        </button>
                    </Form>
                </div>
            </div>
        </VillageLayout>
    );
}
