import { Link } from '@inertiajs/react';
import VillageLayout from '../../layouts/VillageLayout';
import type { PageData } from '../../types/desa';

interface Props {
    page: PageData;
    related: PageData[];
}

export default function PageShow({ page, related }: Props) {
    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-12">
                    <article className="rounded-2xl border border-[#d6ebde] bg-white p-6 shadow-sm dark:border-[#213a2d] dark:bg-[#112018] sm:p-8 lg:col-span-8">
                        <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-bold uppercase text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                            {page.category}
                        </span>
                        <h1 className="mt-3 text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                            {page.title}
                        </h1>
                        {page.summary && (
                            <p className="mt-3 border-l-4 border-orange-500 pl-4 text-sm italic text-[#4b745f] dark:text-[#98b8a6]">
                                {page.summary}
                            </p>
                        )}
                        <div className="mt-6 whitespace-pre-line text-sm leading-relaxed text-[#2d5843] dark:text-[#bdd9c9] sm:text-base">
                            {page.content}
                        </div>
                    </article>

                    <aside className="lg:col-span-4">
                        <div className="rounded-2xl border border-[#d6ebde] bg-white p-5 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                            <h2 className="text-sm font-bold uppercase tracking-wider text-[#13422e] dark:text-[#ecf7f0]">
                                Halaman Terkait
                            </h2>
                            <ul className="mt-3 space-y-2">
                                {related.map((item) => (
                                    <li key={item.id}>
                                        <Link
                                            href={`/halaman/${item.slug}`}
                                            className={`block rounded-lg px-3 py-2 text-sm transition ${
                                                item.slug === page.slug
                                                    ? 'bg-[#1b5e42] font-semibold text-white dark:bg-[#257452]'
                                                    : 'text-[#2b5842] hover:bg-[#eef8f1] dark:text-[#bdd9c9] dark:hover:bg-[#182e22]'
                                            }`}
                                        >
                                            {item.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>
            </div>
        </VillageLayout>
    );
}
