import VillageLayout from '../../layouts/VillageLayout';
import type { FacilityPotential, VillageProfile } from '../../types/desa';

interface Props {
    profile: VillageProfile;
    facilities: FacilityPotential[];
}

export default function Peta({ profile, facilities }: Props) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Peta Wilayah & Titik Lokasi Desa Atu-Atu
                </h1>
                <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                    Koordinat Pusat Kantor Desa: -3.7958638747448963, 114.7929226284864 • Luas {profile?.area_ha} Ha
                </p>

                <div className="mt-6 overflow-hidden rounded-2xl border border-[#d6ebde] bg-white shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                    <iframe
                        title="Peta Desa Atu-Atu OpenStreetMap"
                        className="h-[460px] w-full border-0"
                        src="https://www.openstreetmap.org/export/embed.html?bbox=114.775%2C-3.812%2C114.810%2C-3.780&layer=mapnik&marker=-3.7958638747448963%2C114.7929226284864"
                    />
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {facilities.map((f) => (
                        <div
                            key={f.id}
                            className="rounded-xl border border-[#d6ebde] bg-white p-4 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]"
                        >
                            <div className="text-xs font-bold uppercase text-orange-600 dark:text-orange-400">
                                {f.category}
                            </div>
                            <div className="mt-1 font-bold text-[#13422e] dark:text-[#ecf7f0]">{f.name}</div>
                            <div className="mt-1 text-xs text-[#547b67] dark:text-[#8eb19e]">
                                Lat: {f.latitude} • Lng: {f.longitude}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </VillageLayout>
    );
}
