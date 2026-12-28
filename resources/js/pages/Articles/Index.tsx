import { Link } from '@inertiajs/react';
import VillageLayout from '../../layouts/VillageLayout';
import type { Article } from '../../types/desa';

interface Props {
    articles: Article[];
    category: string;
}

const CATS = [
    { key: '', label: 'Semua' },
    { key: 'berita-desa', label: 'Berita Desa' },
    { key: 'berita-daerah', label: 'Berita Daerah' },
    { key: 'berita-perempuan', label: 'Perempuan & PKK' },
    { key: 'berita-pemuda', label: 'Pemuda & Karang Taruna' },
];

export default function ArticlesIndex({ articles, category }: Props) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Berita, Artikel & Mimbar Warga
                </h1>
                <div className="mt-5 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                    {CATS.map((c) => (
                        <Link
                            key={c.key}
                            href={c.key ? `/artikel?kategori=${c.key}` : '/artikel'}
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

                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {articles.map((a) => (
                        <Link
                            key={a.id}
                            href={`/artikel/${a.slug}`}
                            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d6ebde] bg-white transition hover:border-orange-300 hover:shadow-md dark:border-[#213a2d] dark:bg-[#112018]"
                        >
                            <div>
                                {a.image_url && (
                                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#e8f5ed] dark:bg-[#162b20]">
                                        <img
                                            src={a.image_url}
                                            alt={a.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                )}
                                <div className="p-6 pb-0">
                                    <span className="rounded-full bg-[#e8f5ed] px-3 py-1 text-xs font-bold uppercase text-[#1a553c] dark:bg-[#193527] dark:text-emerald-300">
                                        {a.category.replace('-', ' ')}
                                    </span>
                                    <h2 className="mt-3 text-lg font-bold text-[#13422e] group-hover:text-orange-600 dark:text-[#ecf7f0] dark:group-hover:text-orange-300">
                                        {a.title}
                                    </h2>
                                    <p className="mt-2 line-clamp-3 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                                        {a.excerpt}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4 flex justify-between border-t border-[#eaf5ee] px-6 py-3.5 text-xs text-[#5b836e] dark:border-[#1d3428] dark:text-[#86a895]">
                                <span>{a.author_name}</span>
                                <span>{a.views}x dibaca</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </VillageLayout>
    );
}
