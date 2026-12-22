"use client"

import { useCourses } from "@/features/courses/hooks/useCourses"
import CoursesForm from "@/features/courses/components/coursesForm"
import CoursesCard from "@/features/courses/components/coursesCard"

export default function CoursesPage({ semesterId }: { semesterId: string }) {
    const { courses, isLoading, isError } = useCourses(semesterId)

    return (
        <div>
            <CoursesForm semesterId={semesterId} />

            <div>
                {isLoading && <p>Memuat courses...</p>}
                {isError && <p>Gagal memuat courses</p>}
                {!isLoading && courses.length === 0 && (
                    <p>Belum ada courses</p>
                )}
                {courses.map((item: { id: string; name: string; semesterId?: string }) => (
                    <CoursesCard key={item.id} courses={item} semesterId={semesterId} />
                ))}
            </div>
        </div>
    )
}