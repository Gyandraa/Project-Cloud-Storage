"use client";

import { useState } from "react";
import { useLogin } from "../hooks/useLogin";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useAuth } from "@/context/AuthContext";
import { Mail, Lock, AlertCircle } from "lucide-react";

export default function LoginForm() {
    const router = useRouter();
    const { login, loading, isError } = useLogin();
    const { refreshUser } = useAuth();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(form);
            await refreshUser();
            toast.success("Login Berhasil...");
            setTimeout(() => {
                router.push("/dashboard");
            }, 1000)
        } catch (err: any) {
            toast.error(err.response?.data?.message || "Login gagal");
        }
    };

    const hasError = Boolean(isError);

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {hasError && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span>
                        {typeof isError === "string"
                            ? isError
                            : "Please check your email and password."}
                    </span>
                </div>
            )}

            <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Email
                </label>
                <div className="relative">
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="email"
                        required
                        placeholder="nadia.kusuma@student.ac.id"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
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
                        placeholder="••••••••"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        className={`w-full rounded-xl border bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition ${hasError
                            ? "border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/15"
                            : "border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                            }`}
                    />
                </div>
                {hasError && typeof isError === "string" && (
                    <p className="mt-1.5 text-xs text-red-600">{isError}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loading ? "Signing In..." : "Sign In"}
            </button>

            <p className="pt-1 text-center text-xs text-slate-500">
                Belum memiliki akun?{" "}
                <a href="/register" className="font-medium text-blue-600 hover:underline">
                    Daftar sekarang!
                </a>
            </p>
        </form>
    );
}
