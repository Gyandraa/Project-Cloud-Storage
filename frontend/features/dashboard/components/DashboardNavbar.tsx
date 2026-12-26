import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useState } from "react";
import { SearchIcon, ChevronDown, User, LogOut, Settings } from "lucide-react";

export default function DashboardNavbar() {
    const { user, logout, loading } = useAuth()
    const [dropdownProfile, setDropdownProfile] = useState<boolean>(false)

    const initialName = user?.name?.charAt(0).toUpperCase() || "U";

    // const profileImage = user?.createdAt;

    const buttonDropDown = () => {
        setDropdownProfile(!dropdownProfile)
    }

    if (loading) {
        return <h3>Sedang Memuat...</h3>
    }

    const colorStatusAccount = user?.accountStatus === "ACTIVE" ? "text-green-500" : "text-red-500"

    return (
        <>
            <div className="w-full bg-white px-5 p-5">
                <div className="justify-between flex items-center">
                    <div className="relative w-80">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search files, courses, atau folders..."
                            className="w-85 pl-10 pr-3 py-1 border border-gray-300 rounded-xl outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 placeholder:text-sm transition-colors placeholder:font-semibold"
                        />
                    </div>

                    <div className="relative">

                        <button
                            onClick={buttonDropDown}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <div className="w-9 h-9 rounded-full border border-gray-300 bg-blue-50 flex items-center justify-center overflow-hidden">

                                <span className="text-blue-600 font-semibold">
                                    {initialName}
                                </span>

                            </div>

                            <span className="text-sm font-medium text-gray-700">
                                {user?.name}
                            </span>

                            <ChevronDown
                                className={`w-4 h-4 text-gray-500 transition-transform ${dropdownProfile ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        {dropdownProfile && (
                            <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">

                                <div className="p-4 border-b border-gray-100">
                                    <div className="flex items-center gap-3">

                                        <div className="w-11 h-11 rounded-full border border-gray-300 bg-blue-50 flex items-center justify-center overflow-hidden">
                                            <span className="text-blue-600 font-semibold text-lg">
                                                {initialName}
                                            </span>
                                        </div>

                                        <div className="min-w-0">
                                            <p className="font-semibold text-sm text-gray-800 truncate">
                                                {user?.name}
                                            </p>

                                            <p className="text-xs text-gray-500">
                                                Account Status:{" "}
                                                <span className={colorStatusAccount}>
                                                    {user?.accountStatus}
                                                </span>
                                            </p>
                                        </div>

                                    </div>
                                </div>

                                <div className="p-2">
                                    <Link
                                        href="/dashboard/settings"
                                        onClick={() => setDropdownProfile(false)}
                                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                                    >
                                        <User className="w-4 h-4" />
                                        Profile
                                    </Link>

                                    <button
                                        onClick={logout}
                                        className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-red-500 hover:bg-red-50 transition-colors"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        Logout
                                    </button>

                                </div>

                            </div>
                        )}

                    </div>

                </div>
            </div>
        </>
    )

}