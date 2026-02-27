'use client';

import { useEffect, useState } from 'react';

interface ByteLine {
    id: number;
    x: number;
    y: number;
    speed: number;
    length: number;
    chars: string[];
}

export function ByteEffect() {
    const [lines, setLines] = useState<ByteLine[]>([]);

    useEffect(() => {
        // Generate initial binary lines
        const generateLine = (id: number): ByteLine => ({
            id,
            x: Math.floor(Math.random() * 100), // Random percentage across width
            y: Math.floor(Math.random() * 100) - 100, // Start above screen or anywhere
            speed: Math.random() * 1.5 + 0.5,
            length: Math.floor(Math.random() * 10) + 5,
            chars: Array.from({ length: 20 }, () => (Math.random() > 0.5 ? '1' : '0')),
        });

        setLines(Array.from({ length: 40 }).map((_, i) => generateLine(i)));

        let animationFrameId: number;
        let lastTime = 0;

        const render = (time: number) => {
            if (time - lastTime > 50) { // Update every 50ms
                setLines((prev) =>
                    prev.map((line) => {
                        let newY = line.y + line.speed;

                        // Loop back to top
                        if (newY > 120) {
                            newY = -20;
                            line.x = Math.floor(Math.random() * 100);
                        }

                        // Randomly mutate a character for the glitch effect
                        const newChars = [...line.chars];
                        if (Math.random() > 0.6) {
                            newChars[Math.floor(Math.random() * line.length)] = Math.random() > 0.5 ? '1' : '0';
                        }

                        return { ...line, y: newY, chars: newChars };
                    })
                );
                lastTime = time;
            }
            animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    if (lines.length === 0) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden opacity-[0.05] mix-blend-multiply">
            {lines.map((line) => (
                <div
                    key={line.id}
                    className="absolute flex flex-col font-mono text-xl tracking-widest text-black"
                    style={{ left: `${line.x}%`, top: `${line.y}%` }}
                >
                    {line.chars.slice(0, line.length).map((char, i) => (
                        <span key={i} className="leading-none text-center">
                            {char}
                        </span>
                    ))}
                </div>
            ))}
        </div>
    );
}
