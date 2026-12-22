"use client";

import { useState } from "react";
import { useSemester } from "../hooks/useSemester";
import { SemesterType } from "../types/types";
import { toast } from "react-toastify";

export default function SemesterCard({ semester }: { semester: SemesterType }) {
    const { updateSemester, deleteSemester } = useSemester();
    const [isEditing, setIsEditing] = useState(false);
    const [editingName, setEditingName] = useState(semester.name);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingName.trim()) return;

        try {
            await updateSemester.mutateAsync({ id: semester.id, name: editingName });
            toast.success("Semester berhasil diupdate!");
            setIsEditing(false);
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Gagal update semester");
        }
    };

    const handleDelete = async () => {
        try {
            await deleteSemester.mutateAsync(semester.id);
            toast.success("Semester berhasil dihapus!");
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Gagal menghapus semester");
        }
    };

    return (
        <div>
            {isEditing ? (
                <form onSubmit={handleUpdate}>
                    <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                    />
                    <button type="submit" disabled={updateSemester.isPending}>
                        {updateSemester.isPending ? "Menyimpan..." : "Simpan"}
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setIsEditing(false);
                            setEditingName(semester.name);
                        }}
                    >
                        Batal
                    </button>
                </form>
            ) : (
                <div>
                    <span>{semester.name}</span>
                    <button type="button" onClick={() => setIsEditing(true)}>
                        Edit
                    </button>
                    <button
                        type="button"
                        disabled={deleteSemester.isPending}
                        onClick={handleDelete}
                    >
                        Hapus
                    </button>
                </div>
            )}
        </div>
    );
}
