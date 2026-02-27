'use client';

import { useState } from 'react';
import { AlertCircle, Copy, Trash2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { encryptAffine, decryptAffine } from '@/lib/affine';

export function AffinePanel() {
    const [text, setText] = useState('');
    const [keyA, setKeyA] = useState('5');
    const [keyB, setKeyB] = useState('8');
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    const handleProcess = (isEncrypt: boolean) => {
        setError('');
        try {
            if (!text) throw new Error('Input text cannot be empty');
            const a = parseInt(keyA, 10);
            const b = parseInt(keyB, 10);

            if (isNaN(a) || isNaN(b)) {
                throw new Error('Keys must be valid numbers');
            }

            const res = isEncrypt
                ? encryptAffine(text, a, b)
                : decryptAffine(text, a, b);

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
        setKeyA('5');
        setKeyB('8');
        setResult('');
        setError('');
    };

    return (
        <div className="flex-1 bg-[#ececec] border border-[#ccc] p-8 md:p-12 relative">
            <div className="mb-12 border-b border-[#ccc] pb-6">
                <h2 className="text-4xl font-dot text-[#111] uppercase tracking-tighter">Affine Cipher</h2>
                <p className="text-sm font-sans text-gray-600 mt-2 max-w-2xl">
                    E(x) = (ax + b) mod 26. D(x) = a⁻¹(x - b) mod 26.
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

                <div className="grid gap-8 md:grid-cols-2">
                    {/* Inputs Section */}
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

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="keyA" className="block text-xs font-mono uppercase tracking-widest text-[#111]">Multiplier (a)</label>
                                <input
                                    id="keyA"
                                    type="number"
                                    value={keyA}
                                    onChange={(e) => setKeyA(e.target.value)}
                                    className="w-full bg-white border border-[#111] text-[#111] p-4 text-center font-mono text-lg focus:outline-none focus:ring-1 focus:ring-[#111]"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="keyB" className="block text-xs font-mono uppercase tracking-widest text-[#111]">Shift (b)</label>
                                <input
                                    id="keyB"
                                    type="number"
                                    value={keyB}
                                    onChange={(e) => setKeyB(e.target.value)}
                                    className="w-full bg-white border border-[#111] text-[#111] p-4 text-center font-mono text-lg focus:outline-none focus:ring-1 focus:ring-[#111]"
                                />
                            </div>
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
                    </div>

                    {/* Result Section */}
                    <div className="space-y-2 flex flex-col h-full min-h-[300px]">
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
            </div>
        </div>
    );
}
