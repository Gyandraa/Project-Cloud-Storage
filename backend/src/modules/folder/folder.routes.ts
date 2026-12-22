import { Router } from "express";
import { createFolderValidation } from "../../middleware/inputValidation";
import { CreateFolder, getFolder, deletedFolder, updateFolder } from "./folder.service";
import { requireAuth, AuthRequest } from "../../middleware/requireAuth";
import { prisma } from "../../lib/prisma";

const router = Router()

router.post("/", requireAuth, async (req: AuthRequest, res) => {
    try {
        const validationInput = createFolderValidation.safeParse(req.body)

        if (!validationInput.success) {
            const firstError = validationInput.error.issues[0]?.message || "Input tidak valid";
            return res.status(400).json({
                message: firstError,
                errors: validationInput.error.flatten().fieldErrors,
            });
        }

        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" })
        }

        const newFolder = await CreateFolder({
            userId: req.user.id,
            name: validationInput.data.name,
            parentId: validationInput.data.parentId ?? null
        })

        return res.status(201).json({
            message: "Buat folder berhasil",
            data: newFolder
        })
    } catch (error: any) {
        if (error.message === "FOLDER_ALREADY_EXIST") {
            return res.status(409).json({
                message: "Folder sudah ada"
            })
        }
        if (error.message === "PARENT_NOT_FOUND") {
            return res.status(404).json({
                message: "Folder induk tidak ditemukan",
            });
        }
        return res.status(500).json({
            message: "Terjadi kesalahan internal server"
        })
    }
})

router.get("/", requireAuth, async (req: AuthRequest, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        const rawParentId = req.query.parentId;
        const parentId = typeof rawParentId === "string" && rawParentId.trim() !== ""
            ? rawParentId
            : null;

        const getAllFolder = await getFolder(req.user.id, parentId);

        return res.status(200).json({
            message: "Berhasil mengambil seluruh folder",
            data: getAllFolder
        })

    } catch (error: any) {
        return res.status(500).json({
            message: "Terjadi kesalahan internal server",
        });
    }
})

router.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        const id = req.params.id

        if (typeof id !== "string" || id.trim() === "") {
            return res.status(400).json({
                message: "Id tidak valid"
            })
        }

        const deleteFoldered = await deletedFolder(
            id,
            req.user.id
        )

        return res.status(200).json({
            message: "Folder berhasil dihapus",
            data: deleteFoldered
        })
    } catch (error: any) {
        if (error.message === "FOLDER_NOT_FOUND") {
            return res.status(404).json({
                message: "Folder tidak ditemukan"
            })
        }
        return res.status(500).json({
            message: "Terjadi kesalahan internal server"
        })
    }
})

router.patch("/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        const validationResult = createFolderValidation.safeParse(req.body)

        if (!validationResult.success) {
            const firstError = validationResult.error.issues[0]?.message || "Input tidak valid";
            return res.status(400).json({
                message: firstError,
                errors: validationResult.error.flatten().fieldErrors,
            });
        }

        const id = req.params.id

        if (typeof id !== "string") {
            return res.status(400).json({
                message: "Id tidak valid"
            })
        }

        const updatedFolder = await updateFolder({
            id,
            userId: req.user?.id,
            name: validationResult.data.name
        })

        return res.status(200).json({
            message: "Berhasil mengubah nama folder",
            data: updatedFolder
        })

    } catch (error: any) {
        if (error.message === "FOLDER_NOT_FOUND") {
            return res.status(404).json({
                message: "Folder tidak ditemukan"
            })
        }
        if (error.message === "FOLDER_ALREADY_EXIST") {
            return res.status(409).json({
                message: "Nama file sudah ada"
            })
        }
        return res.status(500).json({
            message: "Terjadi kesalahan internal server"
        })
    }
})


export default router