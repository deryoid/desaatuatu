import { GraduationCap, UserRound } from 'lucide-react';
import { motion } from 'motion/react';
import type { VillageOfficial } from '../types/desa';

interface Props {
    official: VillageOfficial;
}

export default function OfficialPhotoCard({ official }: Props) {
    const initials = official.name
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('');

    const unitLabel = official.unit_type === 'bpd' ? 'BPD' : official.unit_type === 'kadus' ? 'Kepala Dusun' : 'Pemdes';

    return (
        <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl border border-[#d6ebde] bg-white shadow-sm transition-colors duration-300 hover:border-orange-300 hover:shadow-xl dark:border-[#21392d] dark:bg-[#112018] dark:hover:border-orange-500/60"
        >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-br from-[#e3f3e8] via-[#d2ecdc] to-[#eaf7ef] dark:from-[#12261c] dark:via-[#193527] dark:to-[#0f1f17]">
                {official.photo_url ? (
                    <img
                        src={official.photo_url}
                        alt={official.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-orange-400/70 bg-white/80 text-2xl font-extrabold text-[#164a35] shadow-inner backdrop-blur-sm transition duration-300 group-hover:scale-105 group-hover:border-orange-500 dark:bg-[#193326] dark:text-[#d7efe1]">
                            {initials || <UserRound className="h-9 w-9 text-orange-500" />}
                        </div>
                        <span className="mt-3 rounded-full border border-[#b9dfc7] bg-white/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#2c624a] dark:border-[#2a4939] dark:bg-[#172e22] dark:text-[#9ec3ae]">
                            Siap Dipasang Foto
                        </span>
                    </div>
                )}

                {/* Gradient overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#123828] via-[#123828]/75 to-transparent dark:from-[#09140e] dark:via-[#09140e]/80" />

                {/* Top badges */}
                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-orange-600/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm backdrop-blur-sm">
                        {unitLabel}
                    </span>
                    {official.education && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#133b2a]/70 px-2 py-0.5 text-[10px] font-semibold text-emerald-50 backdrop-blur-sm">
                            <GraduationCap className="h-3 w-3 text-orange-300" />
                            {official.education}
                        </span>
                    )}
                </div>

                {/* Name & Position */}
                <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                    <h3 className="line-clamp-2 text-sm font-extrabold leading-snug text-white sm:text-base">
                        {official.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-orange-300">{official.position}</p>
                </div>
            </div>
        </motion.div>
    );
}
