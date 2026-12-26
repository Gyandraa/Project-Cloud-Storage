import { Cloud } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
export default function NavbarSection() {
    return (
        <nav className="items-center justify-between flex bg-white py-3 lg:py-5">
            <div className=" items-center flex gap-3 px-10">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
                    <Cloud className="w-5 h-5" />
                </div>
                <h1 className="font-mono font-semibold text-xl">Ruang<span className="text-blue-500">Drive</span></h1>
            </div>
            <div className="px-10 space-x-4">
                <Link className="px-5 py-2.5 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors" href="/login">Sign <span className="text-blue-500">In</span>
                </Link>
                <Link className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-800 transition-colors" href="/register">Create Account</Link>
            </div>
        </nav>
    )
} 