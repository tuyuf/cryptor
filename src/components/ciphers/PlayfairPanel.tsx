'use client';

import { useState, useMemo } from 'react';
import { AlertCircle, Copy, Trash2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { encryptPlayfair, decryptPlayfair, generatePlayfairMatrix } from '@/lib/playfair';
import { MatrixDisplay } from '@/components/ui/MatrixDisplay';

export function PlayfairPanel() {
    const [text, setText] = useState('');
    const [key, setKey] = useState('');
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    const matrix = useMemo(() => {
        try {
            return generatePlayfairMatrix(key || 'KEYWORD'); // Default keyword just for visual
        } catch {
            return [];
        }
    }, [key]);

    const handleProcess = (isEncrypt: boolean) => {
        setError('');
        try {
            if (!text) throw new Error('Input text cannot be empty');
            if (!key) throw new Error('Key cannot be empty');

            const res = isEncrypt
                ? encryptPlayfair(text, key)
                : decryptPlayfair(text, key);

            setResult(res);
        } catch (err: any) {
            setError(err.message || 'An error occurred during processing');
        }
    };

    const copyToClipboard = () => {
        if (result) navigator.clipboard.writeText(result);
    };

    const clearAll = () => {
        setText('');
        setKey('');
        setResult('');
        setError('');
    };

    return (
        <div className="flex-1 bg-[#ececec] border border-[#ccc] p-8 md:p-12 relative">
            <div className="mb-12 border-b border-[#ccc] pb-6">
                <h2 className="text-4xl font-dot text-[#111] uppercase tracking-tighter">Playfair Cipher</h2>
                <p className="text-sm font-sans text-gray-600 mt-2 max-w-2xl">
                    Enkripsi digraph dengan matrix 5x5 berpasangan. Huruf J diasimilasi ke I.
                </p>
            </div>

            <div className="space-y-8">
                {error && (
                    <Alert variant="destructive" className="bg-red-50 text-red-900 border border-red-200 shadow-none rounded-none">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle className="font-mono text-sm uppercase">Error</AlertTitle>
                        <AlertDescription className="font-sans text-xs">{error}</AlertDescription>
                    </Alert>
                )}

                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Left Column: Inputs */}
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="text" className="block text-xs font-mono uppercase tracking-widest text-[#111]">Plaintext / Ciphertext</label>
                            <textarea
                                id="text"
                                placeholder="Masukkan pesan di sini..."
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                className="w-full bg-white border border-[#111] text-[#111] p-4 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-[#111] min-h-[120px] resize-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="key" className="block text-xs font-mono uppercase tracking-widest text-[#111]">Key (Alphabet Only)</label>
                            <input
                                id="key"
                                placeholder="KEYWORD"
                                value={key}
                                onChange={(e) => setKey(e.target.value)}
                                className="w-full bg-white border border-[#111] text-[#111] p-4 text-sm font-mono tracking-widest uppercase focus:outline-none focus:ring-1 focus:ring-[#111]"
                            />
                        </div>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <button
                                onClick={() => handleProcess(true)}
                                className="px-6 py-3 bg-[#111] hover:bg-[#333] text-white font-mono text-xs uppercase tracking-widest transition-colors flex-1"
                            >
                                Encrypt
                            </button>
                            <button
                                onClick={() => handleProcess(false)}
                                className="px-6 py-3 bg-white hover:bg-gray-100 text-[#111] border border-[#111] font-mono text-xs uppercase tracking-widest transition-colors flex-1"
                            >
                                Decrypt
                            </button>
                            <button
                                onClick={clearAll}
                                className="px-4 py-3 bg-transparent hover:bg-gray-200 text-[#111] border border-[#ccc] transition-colors"
                                title="Clear All"
                            >
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="space-y-2 flex flex-col pt-4 min-h-[160px]">
                            <label htmlFor="result" className="block text-xs font-mono uppercase tracking-widest text-[#111]">Result Output</label>
                            <div className="relative flex-1 bg-white border border-[#111]">
                                <textarea
                                    id="result"
                                    readOnly
                                    value={result}
                                    className="w-full h-full bg-transparent text-[#111] p-6 font-mono text-lg tracking-widest resize-none focus:outline-none"
                                />
                                {result && (
                                    <button
                                        className="absolute top-4 right-4 p-2 text-gray-500 hover:text-[#111] hover:bg-gray-100 border border-transparent hover:border-[#ccc] transition-all"
                                        onClick={copyToClipboard}
                                        title="Copy to clipboard"
                                    >
                                        <Copy className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Visual Matrix */}
                    <div className="flex justify-center items-start pt-2">
                        <MatrixDisplay
                            matrix={matrix}
                            title="Playfair 5x5 Key Matrix"
                            className="bg-transparent border-none p-0 md:p-4 w-full"
                            cellClassName="text-[#111] border-[#ccc] bg-white w-12 h-12 md:w-16 md:h-16 md:text-2xl"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
