import Image from "next/image"
import Link from "next/link"
export default function NavbarSection() {
    return (
        <nav className=" items-center justify-between flex bg-white ">
            <div className=" items-center flex px-10">
                <img className="w-20 h-20 rounded-2xl" src="/logo-ruang-drive.webp" alt="Logo-Section" />
                <h1 className="font-mono font-semibold text-xl">Ruang<span className="text-blue-500">Drive</span></h1>
            </div>
            <div className="px-10 space-x-4">
                <Link className="px-5 py-2.5 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors" href="/login">Sign <span className="text-blue-500">In</span>
                </Link>
                <Link className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors" href="/register">Create Account</Link>
            </div>
        </nav>
    )
} 