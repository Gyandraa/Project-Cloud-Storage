"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "@/features/dashboard/components/Sidebar";
import DashboardNavbar from "@/features/dashboard/components/DashboardNavbar";
export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex flex-1 flex-col">
                <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(true)}
                        className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100"
                        aria-label="Open sidebar"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
                    <span className="font-semibold text-slate-800">RuangDrive</span>
                </header>

                <DashboardNavbar />

                <main className="flex-1 p-4 lg:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
