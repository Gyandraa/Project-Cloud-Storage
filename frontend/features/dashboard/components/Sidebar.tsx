"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Cloud,
    Folder,
    FolderOpen,
    GraduationCap,
    LayoutGrid,
    Plus,
    Settings,
    Star,
    Trash2,
    X,
} from "lucide-react";

export type SidebarMenuId =
    | "dashboard"
    | "my-files"
    | "kuliah"
    | "umum"
    | "favorites"
    | "trash"
    | "settings";

interface NavItem {
    id: SidebarMenuId;
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
    { id: "dashboard", label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
    { id: "my-files", label: "My Files", href: "/dashboard/my-files", icon: Folder },
    { id: "kuliah", label: "Kuliah (Academic)", href: "/dashboard/kuliah", icon: GraduationCap },
    { id: "umum", label: "Umum (General)", href: "/dashboard/umum", icon: FolderOpen },
    { id: "favorites", label: "Favorites", href: "/dashboard/favorites", icon: Star },
    { id: "trash", label: "Trash", href: "/dashboard/trash", icon: Trash2 },
    { id: "settings", label: "Settings", href: "/dashboard/settings", icon: Settings },
];

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onNewUpload?: () => void;
}

export default function Sidebar({
    isOpen,
    onClose,
    onNewUpload,
}: SidebarProps) {
    const pathname = usePathname();

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] lg:hidden"
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between border-r border-slate-200 bg-white px-4 py-5 transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div>
                    <div className="mb-6 flex items-center justify-between px-1">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                                <Cloud className="h-5 w-5" />
                            </div>
                            <span className="text-lg font-bold tracking-tight text-slate-900">
                                RuangDrive
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
                            aria-label="Close sidebar"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <nav className="space-y-1" aria-label="Sidebar Navigation">
                        {NAV_ITEMS.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    onClick={onClose}
                                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${isActive
                                        ? "bg-blue-50 font-semibold text-blue-600"
                                        : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                        }`}
                                >
                                    <Icon
                                        className={`h-4 w-4 shrink-0 ${isActive ? "text-blue-600" : "text-slate-500"
                                            }`}
                                    />
                                    <span className="truncate">{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </aside>
        </>
    );
}
