export type SemesterType = {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
    _count?: {
        courses: number;
    };
};