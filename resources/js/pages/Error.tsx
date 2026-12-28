interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <>
            <div className="flex min-h-screen items-center justify-center bg-[#f4faf6] px-6 text-[#13422e] dark:bg-[#0b1510] dark:text-[#ecf7f0]">
                <main className="flex items-center gap-4 text-[#4b745f] dark:text-[#98b8a6]">
                    <span className="border-r border-[#cbe3d4] pr-4 text-lg font-medium text-[#13422e] dark:border-[#244032] dark:text-orange-400">
                        {error.status}
                    </span>
                    <p className="text-sm">{error.message}</p>
                </main>
            </div>
        </>
    );
}
