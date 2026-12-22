import { api } from "@/app/lib/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useCourses(semesterId: string) {
    const queryClient = useQueryClient()

    const coursesQuery = useQuery({
        queryKey: ["courses", semesterId],
        queryFn: async () => {
            const response = await api.get(`/api/courses/${semesterId}`)
            return response.data.data
        },
        enabled: !!semesterId
    })

    const createCourses = useMutation({
        mutationFn: async ({ semesterId, name }: { semesterId: string; name: string }) => {
            const response = await api.post("/api/courses", { semesterId, name })
            return response.data.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["courses"] })
        }
    })

    const deleteCourses = useMutation({
        mutationFn: async (id: string) => {
            const response = await api.delete(`/api/courses/${id}`)
            return response.data.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["courses"] })
        }
    })

    const updateCourses = useMutation({
        mutationFn: async ({ id, name }: { id: string, name: string }) => {
            const response = await api.patch(`/api/courses/${id}`, { name })
            return response.data.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["courses"] })
        }
    })

    return {
        courses: coursesQuery.data ?? [],
        isLoading: coursesQuery.isLoading,
        isError: coursesQuery.isError,
        createCourses,
        deleteCourses,
        updateCourses
    }
}