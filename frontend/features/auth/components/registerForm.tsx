"use client";

import { useState } from "react";
import { useRegister } from "../hooks/useRegister";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { User, Mail, Lock, AlertCircle } from "lucide-react";

export default function RegisterForm() {
    const router = useRouter();
    const { register, loading, isError } = useRegister();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [passwordError, setPasswordError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setPasswordError("");

        if (form.password.length < 8 || !/\d/.test(form.password)) {
            setPasswordError("Password must be at least 8 characters and include a number.");
            return;
        }

        try {
            await register(form);
            toast.success("Registrasi Berhasil...");
            setTimeout(() => {
                router.push("/login");
            }, 1000);
        } catch (err: any) {
            toast.error(err.response?.data?.message || "Registrasi gagal!");
        }
    };

    const showAlert = Boolean(passwordError || isError);

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {showAlert && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span>
                        {passwordError
                            ? "Please fix the highlighted field before creating your account."
                            : typeof isError === "string"
                                ? isError
                                : "Please fix the highlighted field before creating your account."}
                    </span>
                </div>
            )}

            <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Full Name
                </label>
                <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Nadia Kusuma"
                        className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                    />
                </div>
            </div>

            <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Email
                </label>
                <div className="relative">
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="nadia.kusuma@student.ac.id"
                        className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                    />
                </div>
            </div>

            <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Password
                </label>
                <div className="relative">
                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="password"
                        required
                        value={form.password}
                        onChange={(e) => {
                            setForm({ ...form, password: e.target.value });
                            if (passwordError) setPasswordError("");
                        }}
                        placeholder="•••••"
                        className={`w-full rounded-xl border bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition ${passwordError
                            ? "border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/15"
                            : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                            }`}
                    />
                </div>
                {passwordError && (
                    <p className="mt-1.5 text-xs text-red-600">{passwordError}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loading ? "Creating Account..." : "Create Account"}
            </button>
        </form>
    );
}
