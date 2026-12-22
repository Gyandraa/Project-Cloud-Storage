"use client"

import { useState } from "react"
import { useCourses } from "../hooks/useCourses"
import { toast } from "react-toastify"

export interface CourseItem {
    id: string
    name: string
    semesterId?: string
}

export default function CoursesCard({
    courses,
    semesterId,
}: {
    courses: CourseItem
    semesterId: string
}) {
    const [isEditing, setIsEditing] = useState(false)
    const [editingName, setEditingName] = useState(courses.name)

    const { updateCourses, deleteCourses } = useCourses(semesterId)

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!editingName.trim()) return

        try {
            await updateCourses.mutateAsync({ id: courses.id, name: editingName })
            toast.success("Course berhasil diupdate!")
            setIsEditing(false)
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Gagal mengupdate courses")
        }
    }

    const handleDelete = async () => {
        try {
            await deleteCourses.mutateAsync(courses.id)
            toast.success("Course berhasil dihapus!")
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Gagal menghapus courses")
        }
    }

    return (
        <div>
            {isEditing ? (
                <form onSubmit={handleUpdate}>
                    <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                    />
                    <button type="submit" disabled={updateCourses.isPending}>
                        {updateCourses.isPending ? "Menyimpan..." : "Simpan"}
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setIsEditing(false)
                            setEditingName(courses.name)
                        }}
                    >
                        Batal
                    </button>
                </form>
            ) : (
                <div>
                    <span>{courses.name}</span>
                    <button type="button" onClick={() => setIsEditing(true)}>
                        Edit
                    </button>
                    <button
                        type="button"
                        disabled={deleteCourses.isPending}
                        onClick={handleDelete}
                    >
                        Hapus
                    </button>
                </div>
            )}
        </div>
    )
}