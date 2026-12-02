import { prisma } from "../../lib/prisma";

export function findByName(userId: string, parentId: string | null, name: string) {
    return prisma.folder.findFirst({
        where: {
            userId,
            parentId,
            name,
            deletedAt: null
        }
    })
}

export async function CreateFolder(data: { userId: string, name: string, parentId: string | null }) {
    const exisitngFolder = await findByName(data.userId, data.parentId, data.name)

    if (exisitngFolder) {
        throw new Error("FOLDER_ALREADY_EXIST")
    }

    if (data.parentId) {
        const parentFolder = await prisma.folder.findFirst({
            where: {
                id: data.parentId,
                userId: data.userId,
                deletedAt: null
            }
        })
        if (!parentFolder) {
            throw new Error("PARENT_NOT_FOUND")
        }
    }

    try {
        const newFolder = await prisma.folder.create({
            data: {
                userId: data.userId,
                name: data.name,
                parentId: data.parentId
            },
            select: {
                id: true,
                parentId: true,
                name: true,
                createdAt: true
            }
        })
        return newFolder
    } catch (error) {
        throw error
    }
}

export async function getFolder(userId: string, parentId: string | null) {
    try {
        const getFolder = await prisma.folder.findMany({
            where: {
                userId,
                parentId,
                deletedAt: null,

            },
            select: {
                id: true,
                name: true,
                parentId: true,
                createdAt: true,
                updatedAt: true,
                _count: {
                    select: {
                        files: {
                            where: { deletedAt: null }
                        }
                    }
                }
            },
            orderBy: {
                createdAt: "asc"
            }
        })
        return getFolder
    } catch (error) {
        throw error
    }
}

export async function deletedFolder(id: string, userId: string) {
    const checkFolder = await prisma.folder.findFirst({
        where: { id, userId, deletedAt: null }
    })

    if (!checkFolder) {
        throw new Error("FOLDER_NOT_FOUND")
    }

    try {
        const deleteFolder = await prisma.folder.update({
            where: {
                id_userId: { id, userId }
            },
            data: {
                deletedAt: new Date()
            }
        })

        return deleteFolder

    } catch (error) {
        throw error
    }
}

export async function updateFolder(data: { id: string, userId: string, name: string }) {
    const checkFolder = await prisma.folder.findFirst({
        where: {
            id: data.id,
            userId: data.userId,
            deletedAt: null
        }
    });

    if (!checkFolder) {
        throw new Error("FOLDER_NOT_FOUND");
    }

    const exisitingWithName = await findByName(data.userId, checkFolder.parentId, data.name);

    if (exisitingWithName && exisitingWithName.id !== data.id) {
        throw new Error("FOLDER_ALREADY_EXIST");
    }

    try {
        const updateFolder = await prisma.folder.update({
            where: {
                id_userId: {
                    id: data.id,
                    userId: data.userId
                },
            },
            data: {
                name: data.name
            }
        });

        return updateFolder;
    } catch (error) {
        throw error;
    }
}