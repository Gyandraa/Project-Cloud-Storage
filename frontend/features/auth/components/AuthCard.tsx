"use client";

import { useState } from "react";
import { Cloud } from "lucide-react";
import LoginForm from "./loginForm";
import RegisterForm from "./registerForm";

export function AuthCard({ defaultRegister = false }: { defaultRegister?: boolean }) {
    const [isRegister, setIsRegister] = useState(defaultRegister);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50/70 px-4 py-10">
            <div className="mb-6 flex flex-col items-center text-center">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm">
                        <Cloud className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-semibold tracking-tight text-slate-900">
                        RuangDrive
                    </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-500">
                    Your Private Cloud for Academic &amp; Personal Files
                </p>
            </div>

            <div className="w-full max-w-[430px] rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
                    <button
                        type="button"
                        onClick={() => setIsRegister(false)}
                        className={`rounded-lg py-2 text-sm font-medium transition ${!isRegister
                            ? "bg-white text-slate-900 shadow-sm"
                            : "text-slate-500 hover:text-slate-900"
                            }`}
                    >
                        Sign In
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsRegister(true)}
                        className={`rounded-lg py-2 text-sm font-medium transition ${isRegister
                            ? "bg-white text-slate-900 shadow-sm"
                            : "text-slate-500 hover:text-slate-900"
                            }`}
                    >
                        Create Account
                    </button>
                </div>

                {isRegister ? <RegisterForm /> : <LoginForm />}
            </div>

            <p className="mt-5 text-center text-[11px] text-slate-400">
                Protected by private workspace encryption · 10 GB free personal quota
            </p>
        </div>
    );
}
