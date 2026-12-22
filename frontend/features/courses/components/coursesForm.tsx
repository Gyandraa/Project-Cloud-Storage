"use client"

import { useState } from "react";
import { useCourses } from "../hooks/useCourses";
import { toast } from "react-toastify"


export default function CoursesForm({ semesterId }: { semesterId: string }) {
    const { createCourses } = useCourses(semesterId)
    const [name, setName] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            await createCourses.mutateAsync({ name, semesterId })
            setName("")
            toast.success("Data berhasil disimpan")
        } catch (error: any) {
            toast.error("Gagal membuat courses")
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text"
                placeholder="Nama courses (misal: Aljabar)"
                value={name} onChange={(e) => setName(e.target.value)} />
            <button type="submit" disabled={createCourses.isPending}>{createCourses.isPending ? "Menyimpan" : "Tambah"}</button>
        </form>
    )
}