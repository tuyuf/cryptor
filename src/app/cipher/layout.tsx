export default function CipherLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex-1 flex max-w-[1400px] w-full mx-auto">
            {/* We don't need a wrapper with flex-row anymore since Sidebar is gone */}
            <div className="flex-1 p-6 md:p-12 w-full">
                {children}
            </div>
        </div>
    );
}
