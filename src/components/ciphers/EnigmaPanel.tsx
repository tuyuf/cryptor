'use client';

import { useState, useEffect, useMemo } from 'react';
import { Copy, Trash2, Settings2 } from 'lucide-react';
import { EnigmaMachine, ROTOR_I, ROTOR_II, ROTOR_III, REFLECTOR_B } from '@/lib/enigma';
import { sanitizeInput, numToChar } from '@/lib/crypto-utils';

export function EnigmaPanel() {
    const [text, setText] = useState('');
    const [result, setResult] = useState('');

    // Settings
    const [rotorL, setRotorL] = useState('I');
    const [rotorM, setRotorM] = useState('II');
    const [rotorR, setRotorR] = useState('III');

    const [posL, setPosL] = useState('A');
    const [posM, setPosM] = useState('A');
    const [posR, setPosR] = useState('A');

    const [ringL, setRingL] = useState('A');
    const [ringM, setRingM] = useState('A');
    const [ringR, setRingR] = useState('A');

    // Live Position Display
    const [livePosL, setLivePosL] = useState('A');
    const [livePosM, setLivePosM] = useState('A');
    const [livePosR, setLivePosR] = useState('A');

    // Create Enigma instance whenever settings change
    const machine = useMemo(() => {
        const getRotor = (type: string) => {
            switch (type) {
                case 'I': return ROTOR_I();
                case 'II': return ROTOR_II();
                case 'III': return ROTOR_III();
                default: return ROTOR_I();
            }
        };

        const l = getRotor(rotorL);
        const m = getRotor(rotorM);
        const r = getRotor(rotorR);

        l.setInitialPosition(posL || 'A');
        m.setInitialPosition(posM || 'A');
        r.setInitialPosition(posR || 'A');

        l.setRingSetting(ringL || 'A');
        m.setRingSetting(ringM || 'A');
        r.setRingSetting(ringR || 'A');

        return new EnigmaMachine(l, m, r, REFLECTOR_B());
    }, [rotorL, rotorM, rotorR, posL, posM, posR, ringL, ringM, ringR]);

    // Real-time processing on text change
    useEffect(() => {
        machine.reset(); // Always reset to initial state before processing full text from start
        const sanitized = sanitizeInput(text);

        // Process char by char to allow tracking final state
        let res = '';
        for (const char of sanitized) {
            res += machine.processChar(char);
        }

        setResult(res);
        setLivePosL(numToChar(machine.leftRotor.position));
        setLivePosM(numToChar(machine.middleRotor.position));
        setLivePosR(numToChar(machine.rightRotor.position));

    }, [text, machine]);

    const copyToClipboard = () => {
        if (result) navigator.clipboard.writeText(result);
    };

    const clearAll = () => {
        setText('');
        setResult('');
    };

    const RotorSelect = ({ label, value, onChange }: any) => (
        <div className="space-y-1">
            <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-500">{label}</label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-white border border-[#111] text-[#111] px-2 py-1 font-mono text-sm uppercase focus:outline-none focus:ring-1 focus:ring-[#111] appearance-none"
            >
                <option value="I">I</option>
                <option value="II">II</option>
                <option value="III">III</option>
            </select>
        </div>
    );

    const CharInput = ({ label, value, onChange }: any) => (
        <div className="space-y-1">
            <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-500">{label}</label>
            <input
                value={value}
                onChange={(e) => {
                    const val = e.target.value.toUpperCase().replace(/[^A-Z]/g, '');
                    if (val.length <= 1) onChange(val);
                }}
                className="w-full text-center bg-white border border-[#111] text-[#111] px-2 py-1 font-mono text-sm focus:outline-none focus:ring-1 focus:ring-[#111]"
                maxLength={1}
            />
        </div>
    );

    return (
        <div className="flex-1 bg-[#ececec] border border-[#ccc] p-8 md:p-12 relative flex flex-col">
            <div className="mb-10 border-b border-[#ccc] pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-4xl font-dot text-[#111] uppercase tracking-tighter">Enigma Machine</h2>
                    <p className="text-sm font-sans text-gray-600 mt-2 max-w-2xl">
                        Simulasi otentik M3 Army Enigma dengan fitur Double-Stepping real-time.
                    </p>
                </div>

                {/* Live Rotor State Visualizer */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#111]">Live State Tracker</span>
                    <div className="flex gap-1 border-2 border-[#111] p-1 bg-white">
                        {[livePosL, livePosM, livePosR].map((pos, i) => (
                            <div key={i} className="w-10 h-12 bg-[#ececec] border border-[#ccc] flex items-center justify-center">
                                <span className="text-[#111] font-dot text-2xl">{pos || '-'}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="space-y-8 flex-1 flex flex-col">
                {/* Settings Panel */}
                <div className="bg-white border flex flex-col md:flex-row border-[#111]">
                    <div className="bg-[#111] text-white p-4 flex items-center justify-center writing-mode-vertical min-w-[60px]">
                        <Settings2 className="w-5 h-5 md:mr-2 md:mb-0 mb-2" />
                        <span className="font-mono text-xs tracking-widest uppercase rotate-180" style={{ writingMode: 'vertical-rl' }}>Config</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-0 w-full">
                        <div className="space-y-3 p-4 border-b md:border-b-0 md:border-r border-[#ccc]">
                            <h4 className="text-xs font-mono uppercase tracking-widest text-[#111] border-b border-[#111] pb-2">Left Rotor [Slow]</h4>
                            <div className="grid grid-cols-3 gap-2">
                                <RotorSelect label="Type" value={rotorL} onChange={setRotorL} />
                                <CharInput label="Ring" value={ringL} onChange={setRingL} />
                                <CharInput label="Start" value={posL} onChange={setPosL} />
                            </div>
                        </div>

                        <div className="space-y-3 p-4 border-b md:border-b-0 md:border-r border-[#ccc] bg-gray-50">
                            <h4 className="text-xs font-mono uppercase tracking-widest text-[#111] border-b border-[#111] pb-2">Mid Rotor</h4>
                            <div className="grid grid-cols-3 gap-2">
                                <RotorSelect label="Type" value={rotorM} onChange={setRotorM} />
                                <CharInput label="Ring" value={ringM} onChange={setRingM} />
                                <CharInput label="Start" value={posM} onChange={setPosM} />
                            </div>
                        </div>

                        <div className="space-y-3 p-4">
                            <h4 className="text-xs font-mono uppercase tracking-widest text-[#111] border-b border-[#111] pb-2">Right Rotor [Fast]</h4>
                            <div className="grid grid-cols-3 gap-2">
                                <RotorSelect label="Type" value={rotorR} onChange={setRotorR} />
                                <CharInput label="Ring" value={ringR} onChange={setRingR} />
                                <CharInput label="Start" value={posR} onChange={setPosR} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-8 md:grid-cols-2 flex-1">
                    <div className="space-y-4 flex flex-col">
                        <div className="space-y-2 flex-1 flex flex-col min-h-[200px]">
                            <label htmlFor="text" className="block text-xs font-mono uppercase tracking-widest text-[#111]">Signal Input</label>
                            <textarea
                                id="text"
                                placeholder="TYPE HERE..."
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                className="w-full h-full bg-white border border-[#111] text-[#111] p-6 font-mono text-xl focus:outline-none focus:ring-1 focus:ring-[#111] resize-none tracking-widest uppercase"
                            />
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={clearAll}
                                className="px-6 py-4 w-full bg-[#111] hover:bg-black text-white font-mono text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                            >
                                <Trash2 className="h-4 w-4" /> Reset Process
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2 flex flex-col h-full min-h-[200px]">
                        <label htmlFor="result" className="block text-xs font-mono uppercase tracking-widest text-[#111]">Output Signal Display</label>
                        <div className="relative flex-1 bg-[#111] border border-[#111]">
                            <textarea
                                id="result"
                                readOnly
                                value={result}
                                className="w-full h-full bg-transparent text-white p-6 font-mono text-2xl tracking-[0.3em] resize-none focus:outline-none"
                            />
                            {result && (
                                <button
                                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/20 transition-all"
                                    onClick={copyToClipboard}
                                    title="Copy to clipboard"
                                >
                                    <Copy className="h-5 w-5" />
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
