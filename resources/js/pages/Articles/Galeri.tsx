import { Calendar, Camera, ChevronLeft, ChevronRight, Grid3X3, Images, Maximize2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import VillageLayout from '../../layouts/VillageLayout';
import type { Gallery } from '../../types/desa';

interface PhotoGridItem {
    id: string;
    url: string;
    title: string;
    caption: string | null;
    category: string;
    eventDate: string | null;
    albumId: number;
}

export default function Galeri({ galleries }: { galleries: Gallery[] }) {
    const [activeCategory, setActiveCategory] = useState<string>('semua');
    const [viewMode, setViewMode] = useState<'grid' | 'album'>('grid');
    const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

    const categories = useMemo(() => {
        const set = new Set<string>();
        for (const g of galleries) {
            if (g.category) set.add(g.category);
        }
        return ['semua', ...Array.from(set)];
    }, [galleries]);

    const filteredGalleries = useMemo(() => {
        if (activeCategory === 'semua') return galleries;
        return galleries.filter((g) => g.category === activeCategory);
    }, [galleries, activeCategory]);

    const photoItems = useMemo<PhotoGridItem[]>(() => {
        const items: PhotoGridItem[] = [];
        for (const g of filteredGalleries) {
            const seenUrls = new Set<string>();
            if (g.photos && g.photos.length > 0) {
                for (const p of g.photos) {
                    if (seenUrls.has(p.image_url)) continue;
                    seenUrls.add(p.image_url);
                    items.push({
                        id: `photo-${p.id}`,
                        url: p.image_url,
                        title: g.title,
                        caption: p.caption || g.description,
                        category: g.category,
                        eventDate: g.event_date,
                        albumId: g.id,
                    });
                }
            }
            if (g.cover_url && !seenUrls.has(g.cover_url)) {
                items.push({
                    id: `cover-${g.id}`,
                    url: g.cover_url,
                    title: g.title,
                    caption: g.description,
                    category: g.category,
                    eventDate: g.event_date,
                    albumId: g.id,
                });
            }
        }
        return items;
    }, [filteredGalleries]);

    const totalUploadedPhotos = useMemo(() => {
        let count = 0;
        for (const g of galleries) {
            const urls = new Set<string>();
            g.photos?.forEach((p) => urls.add(p.image_url));
            if (g.cover_url) urls.add(g.cover_url);
            count += urls.size;
        }
        return count;
    }, [galleries]);

    useEffect(() => {
        if (lightboxIdx === null) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setLightboxIdx(null);
            } else if (e.key === 'ArrowRight') {
                setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % photoItems.length));
            } else if (e.key === 'ArrowLeft') {
                setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + photoItems.length) % photoItems.length));
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [lightboxIdx, photoItems.length]);

    const getBentoTileClass = (index: number, total: number) => {
        if (total <= 2) {
            return 'col-span-1 md:col-span-2 row-span-2 min-h-[240px] sm:min-h-[300px]';
        }
        const cycle = index % 7;
        if (cycle === 0) {
            return 'col-span-2 row-span-2 min-h-[260px] sm:min-h-[360px]';
        }
        if (cycle === 3 || cycle === 6) {
            return 'col-span-2 md:col-span-2 row-span-1 min-h-[190px] sm:min-h-[210px]';
        }
        return 'col-span-1 row-span-1 min-h-[170px] sm:min-h-[210px]';
    };

    const openAlbumLightbox = (albumId: number) => {
        const idx = photoItems.findIndex((item) => item.albumId === albumId);
        if (idx >= 0) {
            setLightboxIdx(idx);
        }
    };

    const activeLightbox = lightboxIdx !== null ? photoItems[lightboxIdx] : null;

    return (
        <VillageLayout>
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                {/* Header Banner */}
                <div className="relative overflow-hidden rounded-3xl border border-[#d1eadb] bg-gradient-to-br from-[#eaf7ef] via-white to-[#fff5ed] p-6 shadow-sm dark:border-[#1f372b] dark:from-[#12241b] dark:via-[#101e17] dark:to-[#1d1b16] sm:p-8">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/15 dark:text-orange-300">
                                <Camera className="h-3.5 w-3.5" />
                                Dokumentasi Visual Desa
                            </span>
                            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                                Galeri Foto Kegiatan Desa Atu-Atu
                            </h1>
                            <p className="mt-1.5 max-w-2xl text-sm text-[#426b56] dark:text-[#9cb9a9]">
                                Kumpulan dokumentasi kegiatan pemerintahan, posyandu, gotong royong, pembangunan, dan
                                aktivitas masyarakat Desa Atu-Atu.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <div className="rounded-2xl border border-[#cde6d7] bg-white/90 px-4 py-2.5 text-center dark:border-[#244032] dark:bg-[#15281e]">
                                <div className="text-lg font-extrabold text-[#164a35] dark:text-[#dff3e7]">
                                    {galleries.length}
                                </div>
                                <div className="text-[11px] font-semibold text-[#557c67] dark:text-[#8fb09e]">
                                    Album Kegiatan
                                </div>
                            </div>
                            <div className="rounded-2xl border border-orange-200 bg-white/90 px-4 py-2.5 text-center dark:border-orange-500/30 dark:bg-[#15281e]">
                                <div className="text-lg font-extrabold text-orange-600 dark:text-orange-400">
                                    {totalUploadedPhotos}
                                </div>
                                <div className="text-[11px] font-semibold text-[#557c67] dark:text-[#8fb09e]">
                                    Foto Terunggah
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filter & View Mode Toolbar */}
                <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setActiveCategory(cat)}
                                className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold capitalize transition ${
                                    activeCategory === cat
                                        ? 'bg-[#1b5e42] text-white shadow-sm dark:bg-[#257452]'
                                        : 'border border-[#d5ebde] bg-white text-[#23543e] hover:border-orange-300 hover:text-orange-600 dark:border-[#223a2e] dark:bg-[#12221a] dark:text-[#bdd9c9]'
                                }`}
                            >
                                {cat === 'semua' ? 'Semua Kategori' : cat}
                            </button>
                        ))}
                    </div>

                    <div className="inline-flex shrink-0 self-start rounded-xl border border-[#d5ebde] bg-white p-1 dark:border-[#223a2e] dark:bg-[#12221a]">
                        <button
                            type="button"
                            onClick={() => setViewMode('grid')}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                                viewMode === 'grid'
                                    ? 'bg-orange-600 text-white shadow-sm'
                                    : 'text-[#396751] hover:text-[#14422e] dark:text-[#9cb9a9] dark:hover:text-white'
                            }`}
                        >
                            <Grid3X3 className="h-3.5 w-3.5" />
                            Foto Grid
                        </button>
                        <button
                            type="button"
                            onClick={() => setViewMode('album')}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                                viewMode === 'album'
                                    ? 'bg-orange-600 text-white shadow-sm'
                                    : 'text-[#396751] hover:text-[#14422e] dark:text-[#9cb9a9] dark:hover:text-white'
                            }`}
                        >
                            <Images className="h-3.5 w-3.5" />
                            Per Album
                        </button>
                    </div>
                </div>

                {/* Bento Photo Grid */}
                {viewMode === 'grid' && (
                    <div className="mt-6">
                        {photoItems.length > 0 ? (
                            <div className="grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[210px] sm:gap-4 md:grid-cols-4">
                                {photoItems.map((item, idx) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setLightboxIdx(idx)}
                                        className={`group relative overflow-hidden rounded-2xl border border-[#d4e9dc] bg-[#e6f4eb] text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-xl dark:border-[#223b2e] dark:bg-[#13241b] ${getBentoTileClass(
                                            idx,
                                            photoItems.length,
                                        )}`}
                                    >
                                        <img
                                            src={item.url}
                                            alt={item.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d291c]/90 via-[#0d291c]/20 to-transparent opacity-80 transition group-hover:opacity-95" />
                                        <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#14422e] opacity-0 shadow-sm transition group-hover:opacity-100">
                                            <Maximize2 className="h-4 w-4" />
                                        </div>
                                        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                                            <span className="inline-block rounded-full bg-orange-600/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                                                {item.category}
                                            </span>
                                            <h2 className="mt-1.5 line-clamp-1 text-sm font-bold text-white sm:text-base">
                                                {item.title}
                                            </h2>
                                            {item.caption && (
                                                <p className="mt-0.5 line-clamp-1 text-xs text-emerald-100/85">
                                                    {item.caption}
                                                </p>
                                            )}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-dashed border-[#c5e2d0] bg-white p-10 text-center dark:border-[#244032] dark:bg-[#112018]">
                                <Camera className="mx-auto h-10 w-10 text-orange-500/80" />
                                <p className="mt-3 text-sm font-semibold text-[#184833] dark:text-[#dff3e7]">
                                    Belum ada foto yang diunggah pada kategori ini.
                                </p>
                                <p className="mt-1 text-xs text-[#547b67] dark:text-[#8cb09c]">
                                    Silakan unggah foto kegiatan melalui Panel Admin pada menu Halaman, Galeri & FAQ,
                                    atau beralih ke tampilan Per Album di bawah.
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {/* Album Grid Section (always visible in Album mode, or shown as Album Summary below Foto Grid) */}
                <div className={viewMode === 'grid' ? 'mt-12' : 'mt-6'}>
                    {viewMode === 'grid' && filteredGalleries.length > 0 && (
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-extrabold text-[#13422e] dark:text-[#ecf7f0]">
                                Daftar Album Dokumentasi
                            </h2>
                            <span className="text-xs font-semibold text-[#547b67] dark:text-[#8eb19e]">
                                {filteredGalleries.length} Album
                            </span>
                        </div>
                    )}

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredGalleries.map((g) => {
                            const albumPhotos: string[] = [];
                            if (g.cover_url) albumPhotos.push(g.cover_url);
                            g.photos?.forEach((p) => {
                                if (!albumPhotos.includes(p.image_url)) albumPhotos.push(p.image_url);
                            });

                            return (
                                <div
                                    key={g.id}
                                    onClick={() => openAlbumLightbox(g.id)}
                                    className={`group overflow-hidden rounded-2xl border border-[#d4e9dc] bg-white shadow-sm transition hover:border-orange-300 hover:shadow-md dark:border-[#213a2d] dark:bg-[#112018] ${
                                        albumPhotos.length > 0 ? 'cursor-pointer' : ''
                                    }`}
                                >
                                    {albumPhotos.length >= 3 ? (
                                        <div className="grid h-48 grid-cols-3 gap-1 bg-[#e8f6ed] p-1 dark:bg-[#16291f]">
                                            <img
                                                src={albumPhotos[0]}
                                                alt={g.title}
                                                loading="lazy"
                                                className="col-span-2 h-full w-full rounded-l-xl object-cover transition duration-300 group-hover:scale-[1.02]"
                                            />
                                            <div className="grid grid-rows-2 gap-1">
                                                <img
                                                    src={albumPhotos[1]}
                                                    alt={g.title}
                                                    loading="lazy"
                                                    className="h-full w-full rounded-tr-xl object-cover"
                                                />
                                                <div className="relative h-full w-full overflow-hidden rounded-br-xl">
                                                    <img
                                                        src={albumPhotos[2]}
                                                        alt={g.title}
                                                        loading="lazy"
                                                        className="h-full w-full object-cover"
                                                    />
                                                    {albumPhotos.length > 3 && (
                                                        <div className="absolute inset-0 flex items-center justify-center bg-black/55 text-xs font-extrabold text-white">
                                                            +{albumPhotos.length - 3}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ) : albumPhotos.length > 0 ? (
                                        <div className="h-48 overflow-hidden bg-[#e8f6ed] dark:bg-[#16291f]">
                                            <img
                                                src={albumPhotos[0]}
                                                alt={g.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />
                                        </div>
                                    ) : (
                                        <div className="flex h-44 flex-col items-center justify-center bg-gradient-to-br from-[#e4f4ea] via-[#f4faf6] to-[#fff4ea] text-[#286349] dark:from-[#14291e] dark:via-[#112018] dark:to-[#221c15] dark:text-[#98bca9]">
                                            <Camera className="h-10 w-10 text-orange-500/80" />
                                            <span className="mt-2 text-[11px] font-semibold">
                                                Belum ada foto unggahan
                                            </span>
                                        </div>
                                    )}

                                    <div className="p-5">
                                        <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-bold uppercase text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                                            {g.category}
                                        </span>
                                        <h3 className="mt-2 font-bold text-[#13422e] group-hover:text-orange-600 dark:text-[#ecf7f0] dark:group-hover:text-orange-300">
                                            {g.title}
                                        </h3>
                                        {g.description && (
                                            <p className="mt-1 line-clamp-2 text-xs text-[#4b735e] dark:text-[#9ab7a7]">
                                                {g.description}
                                            </p>
                                        )}
                                        <div className="mt-3 flex items-center gap-2 text-xs text-[#5d8570] dark:text-[#84a693]">
                                            <Calendar className="h-3.5 w-3.5 text-orange-500" />
                                            <span>{g.event_date || '2025'}</span>
                                            <span>•</span>
                                            <span>
                                                {albumPhotos.length > 0 ? albumPhotos.length : g.image_count} Foto
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Full-screen Lightbox Modal */}
            {activeLightbox && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={activeLightbox.title}
                    onClick={() => setLightboxIdx(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#06100b]/92 p-4 backdrop-blur-sm"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0f1e16] shadow-2xl"
                    >
                        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className="rounded-full bg-orange-600 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                                        {activeLightbox.category}
                                    </span>
                                    <span className="text-xs text-emerald-200/75">
                                        {(lightboxIdx ?? 0) + 1} / {photoItems.length}
                                    </span>
                                </div>
                                <div className="mt-1 truncate text-sm font-bold sm:text-base">
                                    {activeLightbox.title}
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setLightboxIdx(null)}
                                aria-label="Tutup pratinjau"
                                className="rounded-full bg-white/10 p-2 text-white transition hover:bg-orange-600"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black/40 p-2 sm:p-4">
                            <img
                                src={activeLightbox.url}
                                alt={activeLightbox.title}
                                className="max-h-[68vh] w-auto rounded-xl object-contain"
                            />

                            {photoItems.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setLightboxIdx(
                                                ((lightboxIdx ?? 0) - 1 + photoItems.length) % photoItems.length,
                                            )
                                        }
                                        aria-label="Foto sebelumnya"
                                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white transition hover:bg-orange-600"
                                    >
                                        <ChevronLeft className="h-5 w-5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setLightboxIdx(((lightboxIdx ?? 0) + 1) % photoItems.length)}
                                        aria-label="Foto berikutnya"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white transition hover:bg-orange-600"
                                    >
                                        <ChevronRight className="h-5 w-5" />
                                    </button>
                                </>
                            )}
                        </div>

                        {(activeLightbox.caption || activeLightbox.eventDate) && (
                            <div className="border-t border-white/10 px-5 py-3 text-xs text-emerald-100/85">
                                {activeLightbox.eventDate && (
                                    <span className="font-semibold text-orange-300">{activeLightbox.eventDate} — </span>
                                )}
                                {activeLightbox.caption}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </VillageLayout>
    );
}
