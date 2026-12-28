import VillageLayout, { formatRupiah } from '../../layouts/VillageLayout';
import type { Institution, LapakProduct } from '../../types/desa';

interface Props {
    bumdes: Institution;
    products: LapakProduct[];
}

export default function Bumdes({ bumdes, products }: Props) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="rounded-3xl border border-[#cde6d7] bg-gradient-to-br from-[#e7f6ec] via-white to-[#fff4eb] p-8 shadow-sm dark:border-[#213a2d] dark:from-[#12241b] dark:via-[#101e17] dark:to-[#1c1914]">
                    <span className="rounded-full bg-orange-600 px-3 py-1 text-xs font-bold uppercase text-white">
                        Badan Usaha Milik Desa
                    </span>
                    <h1 className="mt-3 text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                        {bumdes?.name}
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm text-[#436b57] dark:text-[#9cb9a9]">{bumdes?.description}</p>
                    <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-[#547b67] dark:text-[#8eb19e]">
                        <span>Alamat: {bumdes?.address}</span>
                        <span>• Pengurus: {bumdes?.member_count} Orang</span>
                        <span>• Dasar Hukum: {bumdes?.legal_basis}</span>
                    </div>
                </div>

                <h2 className="mt-10 text-xl font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                    Unit Usaha & Produk BUMDes
                </h2>
                <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((p) => (
                        <div
                            key={p.id}
                            className="overflow-hidden rounded-2xl border border-[#d6ebde] bg-white shadow-sm dark:border-[#213a2d] dark:bg-[#112018]"
                        >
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
                            <div className="p-6">
                                <div className="text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">{p.name}</div>
                                <div className="mt-1 text-sm font-bold text-orange-600 dark:text-orange-400">
                                    {formatRupiah(p.price)}/{p.unit}
                                </div>
                                <p className="mt-2 text-sm text-[#4b745f] dark:text-[#98b8a6]">{p.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </VillageLayout>
    );
}
