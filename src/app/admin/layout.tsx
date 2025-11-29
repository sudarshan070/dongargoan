"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    FileText,
    Users,
    Image as ImageIcon,
    FileStack,
    LogOut,
    Menu,
    X,
    Settings,
    MessageSquare
} from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch("/api/auth/me");
                if (!res.ok) {
                    if (pathname !== "/admin/login") {
                        router.push("/admin/login");
                    }
                } else {
                    if (pathname === "/admin/login") {
                        router.push("/admin");
                    }
                }
            } catch (error) {
                console.error("Auth check failed", error);
            } finally {
                setIsLoading(false);
            }
        };
        checkAuth();
    }, [pathname, router]);

    const handleLogout = async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/admin/login");
    };

    if (isLoading) return <div className="flex h-screen items-center justify-center">Loading...</div>;

    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    const navItems = [
        { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
        { href: "/admin/content", label: "Page Content", icon: FileText },
        { href: "/admin/staff", label: "Staff / Padadhikari", icon: Users },
        { href: "/admin/gallery", label: "Photo Gallery", icon: ImageIcon },
        { href: "/admin/schemes", label: "Schemes & PDFs", icon: FileStack },
        { href: "/admin/labharthi", label: "Labharthi Lists", icon: Users },
        { href: "/admin/complaints", label: "Complaints", icon: MessageSquare },
        { href: "/admin/settings", label: "Settings", icon: Settings },
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out lg:static lg:translate-x-0",
                    !isSidebarOpen && "-translate-x-full"
                )}
            >
                <div className="flex h-16 items-center justify-between px-4 bg-slate-800">
                    <h1 className="text-xl font-bold">Admin CMS</h1>
                    <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden">
                        <X className="h-6 w-6" />
                    </button>
                </div>
                <nav className="space-y-1 p-4">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-blue-600 text-white"
                                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                )}
                            >
                                <Icon className="h-5 w-5" />
                                {item.label}
                            </Link>
                        );
                    })}
                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors mt-8"
                    >
                        <LogOut className="h-5 w-5" />
                        Logout
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="flex h-16 items-center justify-between bg-white px-6 shadow-sm lg:hidden">
                    <button onClick={() => setIsSidebarOpen(true)}>
                        <Menu className="h-6 w-6 text-gray-600" />
                    </button>
                    <span className="font-semibold text-gray-800">Gram Panchayat Admin</span>
                </header>
                <main className="flex-1 overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
