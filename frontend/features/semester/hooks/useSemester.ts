import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/app/lib/api";
import { SemesterType } from "../types/types";

export function useSemester() {
    const queryClient = useQueryClient();

    const semestersQuery = useQuery<SemesterType[]>({
        queryKey: ["semesters"],
        queryFn: async () => {
            const res = await api.get("/api/semester");
            return res.data.data;
        },
    });

    const createSemester = useMutation({
        mutationFn: async (name: string) => {
            const res = await api.post("/api/semester", { name });
            return res.data.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["semesters"] });
        },
    });

    const updateSemester = useMutation({
        mutationFn: async ({ id, name }: { id: string; name: string }) => {
            const res = await api.patch(`/api/semester/${id}`, { name });
            return res.data.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["semesters"] });
        },
    });

    const deleteSemester = useMutation({
        mutationFn: async (id: string) => {
            const res = await api.delete(`/api/semester/${id}`);
            return res.data.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["semesters"] });
        },
    });

    return {
        semesters: semestersQuery.data ?? [],
        isLoading: semestersQuery.isLoading,
        isError: semestersQuery.isError,
        createSemester,
        updateSemester,
        deleteSemester,
    };
}