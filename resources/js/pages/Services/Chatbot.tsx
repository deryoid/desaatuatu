import { useState } from 'react';
import VillageLayout from '../../layouts/VillageLayout';

interface Faq {
    id: number;
    question: string;
    answer: string;
    category: string;
}

export default function Chatbot({ faqs }: { faqs: Faq[] }) {
    const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
        {
            role: 'bot',
            text: 'Halo! Saya Asisten Informasi Desa Atu-Atu. Silakan tanyakan seputar layanan surat, APBDes 2025, data penduduk, atau alamat kantor desa.',
        },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const askQuestion = async (qText: string) => {
        if (!qText.trim()) return;
        setMessages((prev) => [...prev, { role: 'user', text: qText }]);
        setInput('');
        setLoading(true);
        try {
            const res = await fetch('/chatbot/ask', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question: qText }),
            });
            const data = (await res.json()) as { answer: string };
            setMessages((prev) => [...prev, { role: 'bot', text: data.answer }]);
        } catch {
            setMessages((prev) => [...prev, { role: 'bot', text: 'Terjadi gangguan koneksi. Silakan coba lagi.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <VillageLayout>
            <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-extrabold text-[#13422e] dark:text-[#ecf7f0] sm:text-3xl">
                    Asisten Informasi Desa (Chatbot)
                </h1>
                <p className="mt-1 text-sm text-[#4b745f] dark:text-[#98b8a6]">
                    Jawaban otomatis berbasis pusat informasi resmi Pemerintah Desa Atu-Atu.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {faqs.map((f) => (
                        <button
                            key={f.id}
                            type="button"
                            onClick={() => void askQuestion(f.question)}
                            className="rounded-full border border-[#d5ebde] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#23543e] hover:border-orange-400 hover:text-orange-700 dark:border-[#223a2e] dark:bg-[#12221a] dark:text-[#bdd9c9] dark:hover:text-orange-300"
                        >
                            {f.question}
                        </button>
                    ))}
                </div>

                <div className="mt-6 rounded-2xl border border-[#d6ebde] bg-white p-5 shadow-sm dark:border-[#213a2d] dark:bg-[#112018]">
                    <div className="h-80 space-y-3 overflow-y-auto pr-2">
                        {messages.map((m, idx) => (
                            <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                                        m.role === 'user'
                                            ? 'bg-[#1b5e42] text-white dark:bg-[#257452]'
                                            : 'bg-[#eef8f2] text-[#153e2c] dark:bg-[#182e22] dark:text-[#d7eee0]'
                                    }`}
                                >
                                    {m.text}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="text-xs text-[#648b76] dark:text-[#84a693]">Mengetik jawaban...</div>
                        )}
                    </div>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            void askQuestion(input);
                        }}
                        className="mt-4 flex gap-2 border-t border-[#eaf5ee] pt-4 dark:border-[#1d3428]"
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Tulis pertanyaan Anda di sini..."
                            className="w-full rounded-xl border border-[#cbe3d4] bg-white px-4 py-2.5 text-sm text-[#13422e] focus:border-orange-500 focus:outline-none dark:border-[#284536] dark:bg-[#15281e] dark:text-[#ecf7f0]"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-700"
                        >
                            Kirim
                        </button>
                    </form>
                </div>
            </div>
        </VillageLayout>
    );
}
