import { CloudSun, Droplets, Thermometer } from 'lucide-react';
import VillageLayout from '../../layouts/VillageLayout';
import type { VillageProfile } from '../../types/desa';

export default function Cuaca({ profile }: { profile: VillageProfile }) {
    const climate = JSON.parse(profile?.climate_json || '{}') as Record<string, string | number>;

    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Monitoring Cuaca & Lingkungan Desa Atu-Atu
                </h1>
                <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                    Kecamatan Pelaihari, Kabupaten Tanah Laut • Koordinat -3.7958, 114.7929
                </p>

                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <Thermometer className="h-7 w-7 text-orange-500" />
                        <div className="mt-3 text-3xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                            {climate.suhu_rata_c || 30}°C
                        </div>
                        <div className="mt-1 text-sm font-semibold text-[#4b745f] dark:text-[#98b8a6]">
                            Suhu Rata-rata Harian
                        </div>
                    </div>
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <Droplets className="h-7 w-7 text-[#2a7d58] dark:text-emerald-400" />
                        <div className="mt-3 text-3xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                            {climate.curah_hujan_mm || 16} mm
                        </div>
                        <div className="mt-1 text-sm font-semibold text-[#4b745f] dark:text-[#98b8a6]">
                            Curah Hujan ({climate.bulan_hujan || 6} Bulan Hujan/Tahun)
                        </div>
                    </div>
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <CloudSun className="h-7 w-7 text-orange-500" />
                        <div className="mt-3 text-xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                            {climate.topografi || 'Dataran Tinggi'}
                        </div>
                        <div className="mt-1 text-sm font-semibold text-[#4b745f] dark:text-[#98b8a6]">
                            Bebas Banjir • Kualitas Air Jernih
                        </div>
                    </div>
                </div>
            </div>
        </VillageLayout>
    );
}
