import { ImagePlus, Trash2, UploadCloud } from 'lucide-react';
import { type ChangeEvent, useEffect, useState } from 'react';

interface ImageUploadFieldProps {
    name: string;
    label: string;
    currentUrl?: string | null;
    removeName?: string;
    multiple?: boolean;
    hint?: string;
}

export default function ImageUploadField({
    name,
    label,
    currentUrl,
    removeName,
    multiple = false,
    hint = 'PNG, JPG, WebP maks 5 MB',
}: ImageUploadFieldProps) {
    const [previews, setPreviews] = useState<string[]>([]);
    const [fileNames, setFileNames] = useState<string[]>([]);
    const [markedForRemoval, setMarkedForRemoval] = useState(false);

    useEffect(() => {
        return () => {
            previews.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [previews]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        previews.forEach((url) => URL.revokeObjectURL(url));
        const files = Array.from(e.target.files ?? []);
        if (files.length === 0) {
            setPreviews([]);
            setFileNames([]);
            return;
        }
        setMarkedForRemoval(false);
        setPreviews(files.map((f) => URL.createObjectURL(f)));
        setFileNames(files.map((f) => f.name));
    };

    const showCurrent = Boolean(currentUrl) && previews.length === 0 && !markedForRemoval;

    return (
        <div className="rounded-xl border border-[#cde5d7] bg-[#f7fcf9] p-3 dark:border-[#244032] dark:bg-[#15281e]">
            <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#194a34] dark:text-[#d5ede0]">
                    <ImagePlus className="h-3.5 w-3.5 text-orange-500" />
                    <span>{label}</span>
                </label>
                <span className="text-[11px] text-[#577f6b] dark:text-[#8eb19e]">{hint}</span>
            </div>

            {showCurrent && currentUrl && (
                <div className="mt-2.5 flex items-center gap-3 rounded-lg border border-[#d6ebde] bg-white p-2 dark:border-[#213a2d] dark:bg-[#112018]">
                    <img src={currentUrl} alt={label} className="h-14 w-14 shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-semibold text-[#13422e] dark:text-[#ecf7f0]">
                            Foto saat ini terpasang
                        </div>
                        {removeName && (
                            <label className="mt-1 inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                                <input
                                    type="checkbox"
                                    name={removeName}
                                    value="1"
                                    checked={markedForRemoval}
                                    onChange={(e) => setMarkedForRemoval(e.target.checked)}
                                    className="rounded border-rose-300 text-rose-600"
                                />
                                <Trash2 className="h-3 w-3" />
                                Hapus foto ini
                            </label>
                        )}
                    </div>
                </div>
            )}

            {markedForRemoval && removeName && (
                <div className="mt-2 flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs text-rose-700 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-300">
                    <span>Foto akan dihapus saat disimpan.</span>
                    <input type="hidden" name={removeName} value="1" />
                    <button type="button" onClick={() => setMarkedForRemoval(false)} className="font-bold underline">
                        Batalkan
                    </button>
                </div>
            )}

            {previews.length > 0 && (
                <div className="mt-2.5">
                    <div className="grid grid-cols-4 gap-2">
                        {previews.map((src, i) => (
                            <img
                                key={src}
                                src={src}
                                alt={fileNames[i] ?? `Pratinjau ${i + 1}`}
                                className="h-14 w-full rounded-lg border border-orange-300 object-cover"
                            />
                        ))}
                    </div>
                    <div className="mt-1 truncate text-[11px] font-medium text-orange-700 dark:text-orange-300">
                        {fileNames.length === 1 ? fileNames[0] : `${fileNames.length} foto siap diunggah`}
                    </div>
                </div>
            )}

            <label className="mt-2.5 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#b6dbc5] bg-white px-3 py-2 text-xs font-semibold text-[#23543e] transition hover:border-orange-400 hover:text-orange-600 dark:border-[#2a4a39] dark:bg-[#112018] dark:text-[#bdd9c9] dark:hover:border-orange-500">
                <UploadCloud className="h-4 w-4 text-orange-500" />
                <span>{multiple ? 'Pilih satu atau beberapa foto' : 'Pilih file foto dari perangkat'}</span>
                <input
                    type="file"
                    name={name}
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    multiple={multiple}
                    onChange={handleChange}
                    className="sr-only"
                />
            </label>
        </div>
    );
}
