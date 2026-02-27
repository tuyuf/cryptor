'use client';

import { useState } from 'react';
import { AlertCircle, Copy, Trash2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { encryptHill, decryptHill } from '@/lib/hill';
import { MatrixDisplay } from '@/components/ui/MatrixDisplay';
import { Matrix, getMatrixInverseMod26 } from '@/lib/math';

export function HillPanel() {
    const [text, setText] = useState('');
    const [size, setSize] = useState<2 | 3>(2);
    const [matrix2x2, setMatrix2x2] = useState<number[][]>([[3, 3], [2, 5]]);
    const [matrix3x3, setMatrix3x3] = useState<number[][]>([[6, 24, 1], [13, 16, 10], [20, 17, 15]]);

    const [result, setResult] = useState('');
    const [error, setError] = useState('');
    const [inverseMatrixDisplay, setInverseMatrixDisplay] = useState<number[][] | null>(null);

    const currentMatrix = size === 2 ? matrix2x2 : matrix3x3;
    const setCurrentMatrix = size === 2 ? setMatrix2x2 : setMatrix3x3;

    const handleCellChange = (row: number, col: number, value: string) => {
        const num = parseInt(value, 10);
        const newMatrix = currentMatrix.map((r, i) =>
            r.map((c, j) => (i === row && j === col ? (isNaN(num) ? 0 : num) : c))
        );
        setCurrentMatrix(newMatrix);
    };

    const handleProcess = (isEncrypt: boolean) => {
        setError('');
        setInverseMatrixDisplay(null);
        try {
            if (!text) throw new Error('Input text cannot be empty');

            const res = isEncrypt
                ? encryptHill(text, currentMatrix)
                : decryptHill(text, currentMatrix);

            setResult(res);

            if (!isEncrypt) {
                const inv = getMatrixInverseMod26(currentMatrix);
                setInverseMatrixDisplay(inv);
            }
        } catch (err: any) {
            setError(err.message || 'An error occurred during processing');
        }
    };

    const copyToClipboard = () => {
        if (result) navigator.clipboard.writeText(result);
    };

    const clearAll = () => {
        setText('');
        setResult('');
        setError('');
        setInverseMatrixDisplay(null);
    };

    return (
        <div className="flex-1 bg-[#ececec] border border-[#ccc] p-8 md:p-12 relative">
            <div className="mb-12 border-b border-[#ccc] pb-6 flex justify-between items-end">
                <div>
                    <h2 className="text-4xl font-dot text-[#111] uppercase tracking-tighter">Hill Cipher</h2>
                    <p className="text-sm font-sans text-gray-600 mt-2 max-w-2xl">
                        Enkripsi berbasis Matrix Multiplication. Memerlukan matriks determinan mod 26 yang invertibel.
                    </p>
                </div>
                <select
                    value={size.toString()}
                    onChange={(e) => setSize(parseInt(e.target.value) as 2 | 3)}
                    className="bg-white border border-[#111] text-[#111] px-4 py-2 font-mono text-sm uppercase focus:outline-none focus:ring-1 focus:ring-[#111] appearance-none cursor-pointer"
                >
                    <option value="2">2x2 Matrix</option>
                    <option value="3">3x3 Matrix</option>
                </select>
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
                            <label className="block text-xs font-mono uppercase tracking-widest text-[#111]">Key Matrix</label>
                            <div className="bg-white p-6 border border-[#111] inline-block w-full">
                                <div
                                    className="grid gap-2 mx-auto justify-center"
                                    style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 5rem))` }}
                                >
                                    {currentMatrix.map((row, i) =>
                                        row.map((cell, j) => (
                                            <input
                                                key={`${i}-${j}`}
                                                type="number"
                                                value={cell}
                                                onChange={(e) => handleCellChange(i, j, e.target.value)}
                                                className="w-20 h-20 text-center text-xl font-mono bg-gray-50 border border-[#ccc] text-[#111] focus:outline-none focus:border-[#111] focus:bg-white transition-colors"
                                            />
                                        ))
                                    )}
                                </div>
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

                    {/* Right Column: Result visually */}
                    <div className="space-y-6 flex flex-col h-full">
                        <div className="space-y-2 flex flex-col min-h-[220px]">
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

                        {inverseMatrixDisplay && (
                            <div className="animate-in fade-in duration-300">
                                <MatrixDisplay
                                    matrix={inverseMatrixDisplay}
                                    title="Inverse Matrix (Mod 26) Used"
                                    className="bg-gray-50 border-[#ccc] w-full"
                                    cellClassName="text-gray-600 bg-white border-[#e0e0e0]"
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
