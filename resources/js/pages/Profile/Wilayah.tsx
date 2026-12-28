import VillageLayout from '../../layouts/VillageLayout';
import type { FacilityPotential, VillageProfile } from '../../types/desa';

interface Props {
    profile: VillageProfile;
    facilities: FacilityPotential[];
}

export default function Wilayah({ profile, facilities }: Props) {
    const boundaries = JSON.parse(profile?.boundaries_json || '{}') as Record<string, string>;
    const landUse = JSON.parse(profile?.land_use_json || '{}') as Record<string, number>;
    const climate = JSON.parse(profile?.climate_json || '{}') as Record<string, string | number>;
    const orbitasi = JSON.parse(profile?.orbitasi_json || '{}') as Record<string, number>;

    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Wilayah Administratif & Profil Geografis
                </h1>
                <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                    Kode Desa {profile?.code_kemendagri} • Luas Total {profile?.area_ha} Ha
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Batas Wilayah Desa</h2>
                        <dl className="mt-4 space-y-3 text-sm">
                            {Object.entries(boundaries).map(([dir, val]) => (
                                <div
                                    key={dir}
                                    className="flex justify-between gap-2 border-b border-[#eaf5ee] pb-2 dark:border-[#1d3428]"
                                >
                                    <dt className="font-semibold capitalize text-[#547b67] dark:text-[#8eb19e]">
                                        Sebelah {dir}
                                    </dt>
                                    <dd className="text-right font-bold text-[#13422e] dark:text-[#ecf7f0]">{val}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            Penggunaan Lahan (136,50 Ha)
                        </h2>
                        <dl className="mt-4 space-y-3 text-sm">
                            {Object.entries(landUse).map(([k, v]) => (
                                <div
                                    key={k}
                                    className="flex justify-between gap-2 border-b border-[#eaf5ee] pb-2 dark:border-[#1d3428]"
                                >
                                    <dt className="capitalize text-[#4b745f] dark:text-[#98b8a6]">
                                        {k.replaceAll('_', ' ')}
                                    </dt>
                                    <dd className="font-bold tabular-nums text-[#1b5e42] dark:text-emerald-300">
                                        {v} Ha
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Iklim & Topografi</h2>
                        <dl className="mt-4 space-y-3 text-sm">
                            <div className="flex justify-between gap-2 border-b border-[#eaf5ee] pb-2 dark:border-[#1d3428]">
                                <dt className="text-[#4b745f] dark:text-[#98b8a6]">Topografi</dt>
                                <dd className="font-bold">{climate.topografi}</dd>
                            </div>
                            <div className="flex justify-between gap-2 border-b border-[#eaf5ee] pb-2 dark:border-[#1d3428]">
                                <dt className="text-[#4b745f] dark:text-[#98b8a6]">Suhu Rata-rata Harian</dt>
                                <dd className="font-bold">{climate.suhu_rata_c} °C</dd>
                            </div>
                            <div className="flex justify-between gap-2 border-b border-[#eaf5ee] pb-2 dark:border-[#1d3428]">
                                <dt className="text-[#4b745f] dark:text-[#98b8a6]">Curah Hujan</dt>
                                <dd className="font-bold">
                                    {climate.curah_hujan_mm} mm ({climate.bulan_hujan} bulan)
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <div className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                        <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                            Orbitasi (Jarak Tempuh)
                        </h2>
                        <dl className="mt-4 space-y-3 text-sm">
                            <div className="flex justify-between gap-2 border-b border-[#eaf5ee] pb-2 dark:border-[#1d3428]">
                                <dt className="text-[#4b745f] dark:text-[#98b8a6]">
                                    Ke Ibu Kota Kecamatan (Pelaihari)
                                </dt>
                                <dd className="shrink-0 font-bold">
                                    {orbitasi.jarak_kecamatan_km} Km ({orbitasi.waktu_kecamatan_jam} Jam)
                                </dd>
                            </div>
                            <div className="flex justify-between gap-2 border-b border-[#eaf5ee] pb-2 dark:border-[#1d3428]">
                                <dt className="text-[#4b745f] dark:text-[#98b8a6]">
                                    Ke Ibu Kota Kabupaten (Tanah Laut)
                                </dt>
                                <dd className="shrink-0 font-bold">
                                    {orbitasi.jarak_kabupaten_km} Km ({orbitasi.waktu_kabupaten_jam} Jam)
                                </dd>
                            </div>
                            <div className="flex justify-between gap-2 border-b border-[#eaf5ee] pb-2 dark:border-[#1d3428]">
                                <dt className="text-[#4b745f] dark:text-[#98b8a6]">
                                    Ke Ibu Kota Provinsi (Banjarbaru/Banjarmasin)
                                </dt>
                                <dd className="shrink-0 font-bold">
                                    {orbitasi.jarak_provinsi_km} Km ({orbitasi.waktu_provinsi_jam} Jam)
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>

                <div className="mt-8 rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                    <h2 className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">Prasarana & Fasilitas Umum</h2>
                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-[#d9ede1] text-xs uppercase text-[#547b67] dark:border-[#213a2d] dark:text-[#8eb19e]">
                                    <th className="py-2 pr-3">Kategori</th>
                                    <th className="px-3 py-2">Nama Fasilitas / Potensi</th>
                                    <th className="px-3 py-2">Jumlah</th>
                                    <th className="px-3 py-2">Kondisi</th>
                                    <th className="py-2 pl-3">Keterangan</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#eaf5ee] dark:divide-[#1d3428]">
                                {facilities.map((f) => (
                                    <tr key={f.id}>
                                        <td className="py-2.5 pr-3 capitalize text-[#547b67] dark:text-[#8eb19e]">
                                            {f.category.replace('_', ' ')}
                                        </td>
                                        <td className="px-3 py-2.5 font-semibold text-[#13422e] dark:text-[#ecf7f0]">
                                            {f.name}
                                        </td>
                                        <td className="px-3 py-2.5">
                                            {f.quantity} {f.unit}
                                        </td>
                                        <td className="px-3 py-2.5">
                                            <span className="rounded-full bg-[#e6f5ec] px-2.5 py-0.5 text-xs font-semibold text-[#1b5e42] dark:bg-[#193527] dark:text-emerald-300">
                                                {f.condition}
                                            </span>
                                        </td>
                                        <td className="py-2.5 pl-3 text-[#4b745f] dark:text-[#98b8a6]">{f.notes}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </VillageLayout>
    );
}
