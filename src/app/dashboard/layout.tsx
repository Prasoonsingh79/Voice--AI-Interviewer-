import Sidebar, { MobileSidebar } from '@/components/layout/Sidebar';
import { SessionProvider } from 'next-auth/react';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { UserButton } from '../../components/layout/UserButton';

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session) {
        // Middleware handles redirect, but good as a fallback or for TS type reasons
        // redirect('/login');
    }

    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                {/* Mobile Header */}
                <header className="flex h-16 items-center gap-4 border-b bg-card/50 backdrop-blur-xl px-6 md:hidden">
                    <MobileSidebar />
                    <span className="font-bold">Velora AI</span>
                </header>

                {/* Desktop Header / Top Bar (Optional, can be inside pages) */}
                <header className="hidden md:flex h-16 items-center justify-between border-b bg-card/50 backdrop-blur-xl px-8">
                    <div className="text-sm text-muted-foreground">
                        Dashboard &gt; <span className="text-foreground">Overview</span>
                    </div>
                    <div className="flex items-center gap-4">
                        {/* Right side icons/Avaar */}
                        <UserButton session={session} />
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
