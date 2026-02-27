import React from 'react';
import { cn } from '@/lib/utils';

interface MatrixDisplayProps {
    matrix: string[][] | number[][];
    title?: string;
    className?: string;
    cellClassName?: string;
}

export function MatrixDisplay({ matrix, title, className, cellClassName }: MatrixDisplayProps) {
    if (!matrix || matrix.length === 0) return null;

    const rows = matrix.length;
    const cols = matrix[0].length;

    return (
        <div className={cn("flex flex-col items-center justify-center bg-white border border-[#111] p-6", className)}>
            {title && <h4 className="text-xs font-mono uppercase tracking-widest text-[#111] mb-6 border-b border-[#111] pb-2 w-full text-center">{title}</h4>}

            <div className="relative inline-block border-2 border-[#111] p-1 bg-gray-50">
                <div
                    className="grid gap-1"
                    style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
                >
                    {matrix.map((row, i) =>
                        row.map((cell, j) => (
                            <div
                                key={`${i}-${j}`}
                                className={cn(
                                    "w-12 h-12 flex items-center justify-center bg-white border border-[#ccc] text-lg font-mono font-medium text-[#111]",
                                    cellClassName
                                )}
                            >
                                {cell}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
