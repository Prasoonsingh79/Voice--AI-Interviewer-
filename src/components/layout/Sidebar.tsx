'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
    LayoutDashboard,
    CalendarPlus,
    Files,
    ChartBar,
    FileText,
    BrainCircuit,
    CreditCard,
    Settings,
    HelpCircle,
    Menu,
} from 'lucide-react';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const sidebarItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Schedule Interview', href: '/dashboard/schedule', icon: CalendarPlus },
    { name: 'All Interviews', href: '/dashboard/interviews', icon: Files },
    { name: 'Interview Results', href: '/dashboard/results', icon: ChartBar },
    { name: 'Resume Upload', href: '/dashboard/resume', icon: FileText },
    { name: 'AI Skill Assessment', href: '/dashboard/assessment', icon: BrainCircuit },
    { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
    { name: 'Help & Support', href: '/dashboard/help', icon: HelpCircle },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-screen flex-col gap-4 border-r border-[#360808] bg-[#180404] px-4 py-8 md:w-64 lg:w-72 hidden md:flex">
            <div className="flex items-center gap-2 px-2 mb-8">
                <div className="size-8 rounded-lg bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">V</span>
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-rose-500">
                    Velora AI
                </span>
            </div>

            <nav className="flex flex-col gap-2">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href}>
                            <Button
                                variant={isActive ? 'secondary' : 'ghost'}
                                className={cn(
                                    'w-full justify-start gap-3 text-base font-medium transition-all duration-200',
                                    isActive
                                        ? 'bg-red-600/10 text-red-500 shadow-sm shadow-red-500/10'
                                        : 'text-zinc-400 hover:text-red-100 hover:bg-red-500/5'
                                )}
                            >
                                <item.icon className="size-5" />
                                {item.name}
                            </Button>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto">
                <div className="p-4 rounded-xl bg-gradient-to-br from-red-950/50 to-rose-950/30 border border-red-500/10">
                    <h4 className="font-semibold text-sm mb-1 text-red-50">Upgrade via Pro</h4>
                    <p className="text-xs text-red-200/60 mb-3">Unlock unlimited interviews & detailed analytics.</p>
                    <Button size="sm" className="w-full bg-gradient-to-r from-red-600 to-rose-600 text-white border-0 shadow-lg hover:shadow-red-500/20 transition-all">Upgrade</Button>
                </div>
            </div>
        </div>
    );
}

export function MobileSidebar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="size-6" />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-card w-72 p-4">
                <div className="flex items-center gap-2 px-2 mb-8 mt-4">
                    <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">V</div>
                    <span className="text-xl font-bold">Velora AI</span>
                </div>
                <nav className="flex flex-col gap-2">
                    {sidebarItems.map((item) => (
                        <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                            <Button
                                variant={pathname === item.href ? 'secondary' : 'ghost'}
                                className="w-full justify-start gap-3"
                            >
                                <item.icon className="size-5" />
                                {item.name}
                            </Button>
                        </Link>
                    ))}
                </nav>
            </SheetContent>
        </Sheet>
    );
}
