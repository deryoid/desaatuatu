import { Link } from '@inertiajs/react';
import VillageLayout from '../../layouts/VillageLayout';
import type { Article } from '../../types/desa';

interface Props {
    article: Article;
    recent: Article[];
}

export default function ArticleShow({ article, recent }: Props) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-12">
                    <article className="overflow-hidden rounded-2xl border border-[#d6ebde] bg-white shadow-sm dark:border-[#213a2d] dark:bg-[#112018] lg:col-span-8">
                        {article.image_url && (
                            <div className="aspect-[16/9] w-full overflow-hidden bg-[#e8f5ed] dark:bg-[#162b20]">
                                <img
                                    src={article.image_url}
                                    alt={article.title}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        )}
                        <div className="p-6 sm:p-8">
                            <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                                {article.category.replace('-', ' ')}
                            </span>
                            <h1 className="mt-3 text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                                {article.title}
                            </h1>
                            <div className="mt-2 text-xs text-[#547b67] dark:text-[#8eb19e]">
                                Oleh{' '}
                                <span className="font-semibold text-[#1e4a36] dark:text-[#cbe3d5]">
                                    {article.author_name}
                                </span>{' '}
                                • {article.views}x dibaca
                            </div>
                            <div className="mt-6 whitespace-pre-line text-sm leading-relaxed text-[#2d5843] dark:text-[#bdd9c9] sm:text-base">
                                {article.content}
                            </div>
                        </div>
                    </article>

                    <aside className="lg:col-span-4">
                        <div className="rounded-2xl border border-[#d6ebde] bg-white p-5 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-[#13422e] dark:text-[#ecf7f0]">
                                Berita Lainnya
                            </h2>
                            <div className="mt-3 space-y-3">
                                {recent.map((r) => (
                                    <Link
                                        key={r.id}
                                        href={`/artikel/${r.slug}`}
                                        className="block rounded-xl border border-[#e3f2e9] p-3 transition hover:border-orange-300 hover:bg-[#f4faf6] dark:border-[#1e3529] dark:hover:bg-[#172b20]"
                                    >
                                        <div className="text-sm font-bold text-[#13422e] dark:text-[#ecf7f0]">
                                            {r.title}
                                        </div>
                                        <div className="mt-1 text-xs text-[#547b67] dark:text-[#8eb19e]">
                                            {r.author_name}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </VillageLayout>
    );
}
