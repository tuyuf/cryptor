import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CipherPage() {
    return (
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center h-full min-h-[500px] border border-[#ccc] bg-white">
            <h2 className="text-4xl font-dot text-[#111] mb-4">
                SELECT CIPHER
            </h2>
            <p className="text-sm font-sans text-gray-500 max-w-md mx-auto">
                Please select a cipher from the navigation bar above to begin.
            </p>
            <div className="mt-8 w-16 h-16 border-2 border-[#111] grid place-items-center">
                <span className="text-2xl font-mono">?</span>
            </div>
        </div>
    );
}
