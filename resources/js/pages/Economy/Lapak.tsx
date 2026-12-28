import { Link } from '@inertiajs/react';
import { ShoppingBag } from 'lucide-react';
import VillageLayout, { formatRupiah } from '../../layouts/VillageLayout';
import type { LapakProduct } from '../../types/desa';

interface Props {
    products: LapakProduct[];
    category: string;
}

const CATS = [
    { key: '', label: 'Semua' },
    { key: 'umkm', label: 'UMKM & BUMDes' },
    { key: 'pertanian', label: 'Pertanian' },
    { key: 'peternakan', label: 'Peternakan' },
    { key: 'jasa', label: 'Pasarjasa' },
];

export default function Lapak({ products, category }: Props) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="rounded-3xl border border-[#d2eadc] bg-gradient-to-br from-[#eaf7ef] via-white to-[#fff5ed] p-6 shadow-sm dark:border-[#1f372b] dark:from-[#12241b] dark:via-[#101e17] dark:to-[#1c1a15]">
                    <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                        Ekonomi Kreatif & UMKM
                    </span>
                    <h1 className="mt-2.5 text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                        Lapak Desa, Pasarjasa & Marketplace Warga
                    </h1>
                    <p className="mt-1 text-sm text-[#436b57] dark:text-[#9cb9a9]">
                        Etalase produk UMKM, hasil pertanian, peternakan, dan jasa warga Desa Atu-Atu.
                    </p>
                </div>

                <div className="mt-6 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                    {CATS.map((c) => (
                        <Link
                            key={c.key}
                            href={c.key ? `/lapak?kategori=${c.key}` : '/lapak'}
                            className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition ${
                                category === c.key
                                    ? 'bg-[#1b5e42] text-white shadow-sm dark:bg-[#257452]'
                                    : 'border border-[#d5ebde] bg-white text-[#23543e] hover:border-orange-300 dark:border-[#223a2e] dark:bg-[#12221a] dark:text-[#bdd9c9]'
                            }`}
                        >
                            {c.label}
                        </Link>
                    ))}
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((p) => (
                        <div
                            key={p.id}
                            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d6ebde] bg-white shadow-sm transition hover:border-orange-300 hover:shadow-md dark:border-[#213a2d] dark:bg-[#112018]"
                        >
                            <div>
                                {p.image_url ? (
                                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#e8f5ed] dark:bg-[#162b20]">
                                        <img
                                            src={p.image_url}
                                            alt={p.name}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                ) : (
                                    <div className="flex aspect-[16/9] w-full items-center justify-center bg-gradient-to-br from-[#e7f6ec] via-[#f6fbf8] to-[#fff4eb] dark:from-[#152a1f] dark:via-[#12221a] dark:to-[#221c15]">
                                        <ShoppingBag className="h-10 w-10 text-[#2b6f50]/60 dark:text-emerald-400/50" />
                                    </div>
                                )}

                                <div className="p-6 pb-0">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                                            {p.is_bumdes ? 'BUMDes' : p.category}
                                        </span>
                                        <span className="text-base font-extrabold tabular-nums text-[#13422e] dark:text-[#ecf7f0]">
                                            {formatRupiah(p.price)}/{p.unit}
                                        </span>
                                    </div>
                                    <h2 className="mt-3 text-lg font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                        {p.name}
                                    </h2>
                                    {p.description && (
                                        <p className="mt-2 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                                            {p.description}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-[#eaf5ee] px-6 py-4 text-xs dark:border-[#1d3428]">
                                <span className="font-semibold text-[#3d6a53] dark:text-[#a8c6b5]">
                                    {p.seller_name}
                                </span>
                                <a
                                    href={`https://wa.me/${p.seller_phone}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-lg bg-[#1b5e42] px-3 py-1.5 font-bold text-white transition hover:bg-[#144732] dark:bg-[#257452] dark:hover:bg-[#2c8a62]"
                                >
                                    Hubungi WA
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </VillageLayout>
    );
}
