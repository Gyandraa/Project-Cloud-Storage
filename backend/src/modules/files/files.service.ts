import crypto from "crypto";
import { prisma } from "../../lib/prisma";

export function findByName(data: {
    userId: string;
    folderId: string | null;
    courseId: string | null;
    name: string;
}) {
    return prisma.file.findFirst({
        where: {
            userId: data.userId,
            folderId: data.folderId,
            courseId: data.courseId,
            name: data.name,
            deletedAt: null,
        },
    });
}

export async function CreateFile(data: {
    userId: string;
    category: "KULIAH" | "UMUM";
    courseId: string | null;
    folderId: string | null;
    name: string;
}) {
    if (data.category === "KULIAH") {
        if (!data.courseId) {
            throw new Error("COURSE_ID_REQUIRED");
        }
        if (data.folderId !== null) {
            throw new Error("FOLDER_ID_MUST_BE_NULL");
        }

        const course = await prisma.course.findFirst({
            where: {
                id: data.courseId,
                userId: data.userId,
                deletedAt: null,
            },
        });
        if (!course) {
            throw new Error("COURSE_NOT_FOUND");
        }
    }

    if (data.category === "UMUM") {
        if (data.courseId !== null) {
            throw new Error("COURSE_ID_MUST_BE_NULL");
        }

        if (data.folderId !== null) {
            const folder = await prisma.folder.findFirst({
                where: {
                    id: data.folderId,
                    userId: data.userId,
                    deletedAt: null,
                },
            });
            if (!folder) {
                throw new Error("FOLDER_NOT_FOUND");
            }
        }
    }

    try {
        const newFile = await prisma.file.create({
            data: {
                userId: data.userId,
                name: data.name,
                category: data.category,
                courseId: data.category === "KULIAH" ? data.courseId : null,
                folderId: data.category === "UMUM" ? data.folderId : null,
                mimeType: "application/octet-stream",
                sizeBytes: BigInt(0),
                storageKey: crypto.randomUUID(),
            },
            select: {
                id: true,
                category: true,
                courseId: true,
                folderId: true,
                name: true,
                createdAt: true,
            },
        });
        return newFile;
    } catch (error) {
        throw error;
    }
}

export async function GetFile(data: { userId: string, folderId: string | null, courseId: string | null, category: "UMUM" | "KULIAH" }) {
    try {
        const getFile = await prisma.file.findMany({
            where: {
                userId: data.userId,
                category: data.category,
                folderId: data.category === "UMUM" ? data.folderId : null,
                courseId: data.category === "KULIAH" ? data.courseId : null,
                deletedAt: null
            },
            select: {
                id: true,
                name: true,
                category: true,
                courseId: true,
                mimeType: true,
                sizeBytes: true,
                folderId: true,
                createdAt: true,
                updatedAt: true,
            }
        })
        return getFile
    } catch (error) {
        throw error
    }
}

export async function UpdatedFile(data: { id: string, userId: string, name: string }) {
    const checkFile = await prisma.file.findFirst({
        where: {
            id: data.id,
            userId: data.userId,
            deletedAt: null
        }
    })
    if (!checkFile) {
        throw new Error("FILE_NOT_FOUND")
    }

    const exisitingWithName = await findByName({
        userId: data.userId,
        folderId: checkFile.folderId,
        courseId: checkFile.courseId,
        name: data.name
    });

    if (exisitingWithName && exisitingWithName.id !== data.id) {
        throw new Error("FILE_ALREADY_EXIST");
    }

    try {
        const updateFile = await prisma.file.update({
            where: {
                id_userId: {
                    id: data.id,
                    userId: data.userId
                }
            },
            data: {
                name: data.name

            },
            select: {
                id: true,
                name: true,
                updatedAt: true
            }
        })
        return updateFile
    } catch (error) {
        throw error
    }
}

export async function DeleteFile(id: string, userId: string) {
    const checkFile = await prisma.file.findFirst({
        where: {
            id,
            userId,
            deletedAt: null
        }
    })
    if (!checkFile) {
        throw new Error("FILE_NOT_FOUND")
    }

    try {
        const deleteFile = await prisma.file.update({
            where: {
                id_userId: { id, userId }
            }, data: {
                deletedAt: new Date()
            },
            select: {
                id: true,
                deletedAt: true
            }
        })
        return deleteFile
    } catch (error) {
        throw error
    }
}