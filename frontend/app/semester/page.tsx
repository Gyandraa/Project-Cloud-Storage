"use client";

import { useSemester } from "@/features/semester/hooks/useSemester";
import SemesterForm from "@/features/semester/components/semesterForm";
import SemesterCard from "@/features/semester/components/semesterCard";

export default function SemesterPage() {
    const { semesters, isLoading, isError } = useSemester();

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Daftar Semester</h1>

            <SemesterForm />

            <div className="mt-6 space-y-3">
                {isLoading && <p>Memuat semester...</p>}
                {isError && <p className="text-red-500">Gagal memuat daftar semester.</p>}
                {!isLoading && semesters.length === 0 && (
                    <p className="text-gray-500">Belum ada semester. Silakan tambah di atas.</p>
                )}

                {semesters.map((item) => (
                    <SemesterCard key={item.id} semester={item} />
                ))}
            </div>
        </div>
    );
}
