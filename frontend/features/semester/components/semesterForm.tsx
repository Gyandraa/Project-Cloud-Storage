"use client";

import { useState } from "react";
import { useSemester } from "../hooks/useSemester";
import { toast } from "react-toastify";

export default function SemesterForm() {
    const { createSemester } = useSemester();
    const [nameSemester, setNameSemester] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!nameSemester.trim()) return;

        try {
            await createSemester.mutateAsync(nameSemester);
            toast.success("Semester berhasil dibuat!");
            setNameSemester("");
        } catch (err: any) {
            toast.error(err.response?.data?.message || "Gagal membuat semester");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Nama semester (misal: Semester 1)"
                value={nameSemester}
                onChange={(e) => setNameSemester(e.target.value)}
            />
            <button type="submit" disabled={createSemester.isPending}>
                {createSemester.isPending ? "Menyimpan..." : "Tambah"}
            </button>
        </form>
    );
}
