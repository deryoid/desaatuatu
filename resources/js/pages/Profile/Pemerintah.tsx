import OfficialPhotoCard from '../../components/OfficialPhotoCard';
import VillageLayout from '../../layouts/VillageLayout';
import type { VillageOfficial } from '../../types/desa';

interface Props {
    pemdes: VillageOfficial[];
    bpd: VillageOfficial[];
}

export default function Pemerintah({ pemdes, bpd }: Props) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Pemerintah Desa & Badan Permusyawaratan Desa (BPD)
                </h1>
                <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                    Struktur Organisasi dan Tata Kerja (SOTK) Pemerintah Desa Atu-Atu Tahun 2025
                </p>

                <h2 className="mt-8 text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Perangkat Pemerintah Desa</h2>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {pemdes.map((o) => (
                        <OfficialPhotoCard key={o.id} official={o} />
                    ))}
                </div>

                <h2 className="mt-12 text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                    Bagan Struktur Organisasi (SOTK)
                </h2>
                <div className="mt-4 overflow-hidden rounded-2xl border border-[#d6ebde] bg-white p-3 shadow-sm dark:border-[#21392d] dark:bg-[#112018] sm:p-5">
                    <a
                        href="/images/struktur-desa.jpg"
                        target="_blank"
                        rel="noreferrer"
                        className="group block overflow-hidden rounded-xl"
                        title="Klik untuk memperbesar bagan struktur organisasi"
                    >
                        <img
                            src="/images/struktur-desa.jpg"
                            alt="Struktur Organisasi Pemerintah Desa Atu-Atu"
                            loading="lazy"
                            className="h-auto w-full rounded-xl object-contain transition duration-300 group-hover:scale-[1.01]"
                        />
                    </a>
                    <p className="mt-3 text-center text-xs text-[#4b745f] dark:text-[#98b8a6]">
                        Klik gambar untuk membuka bagan struktur organisasi dalam ukuran penuh.
                    </p>
                </div>

                <h2 className="mt-12 text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                    Anggota BPD Desa Atu-Atu (7 Orang)
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {bpd.map((o) => (
                        <OfficialPhotoCard key={o.id} official={o} />
                    ))}
                </div>
            </div>
        </VillageLayout>
    );
}
