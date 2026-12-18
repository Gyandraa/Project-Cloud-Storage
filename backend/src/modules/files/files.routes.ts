import { Router } from "express";
import { createFileValidation, renameValidation } from "../../middleware/inputValidation";
import { requireAuth, AuthRequest } from "../../middleware/requireAuth";
import { CreateFile, GetFile, UpdatedFile, DeleteFile } from "./files.service";

const router = Router()

router.post("/", requireAuth, async (req: AuthRequest, res) => {
    try {
        const validationResult = createFileValidation.safeParse(req.body)

        if (!validationResult.success) {
            const firstError = validationResult.error.issues[0]?.message || "Input tidak valid";
            return res.status(400).json({
                message: firstError,
                errors: validationResult.error.flatten().fieldErrors,
            });
        }

        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" })
        }

        const createdFile = await CreateFile({
            userId: req.user?.id,
            category: validationResult.data.category,
            courseId: validationResult.data.courseId,
            name: validationResult.data.name,
            folderId: validationResult.data.folderId
        })

        return res.status(200).json({
            message: "File berhasil dibuat",
            data: createdFile
        })

    } catch (error: any) {
        const ERROR_MAP: Record<string, { status: number; message: string }> = {
            COURSE_ID_REQUIRED: { status: 400, message: "Courses Id harus ada" },
            FOLDER_ID_MUST_BE_NULL: { status: 400, message: "Folder Id harus kosong" },
            COURSE_ID_MUST_BE_NULL: { status: 400, message: "Courses Id harus kosong" },
            COURSE_NOT_FOUND: { status: 404, message: "Courses Id tidak ditemukan" },
            FOLDER_NOT_FOUND: { status: 404, message: "Folder tidak ditemukan" },
        };

        const mappedError = ERROR_MAP[error.message];
        if (mappedError) {
            return res.status(mappedError.status).json({
                message: mappedError.message,
            });
        }

        return res.status(500).json({
            message: "Terjadi kesalahan internal server",
        });
    }
})

router.get("/", requireAuth, async (req: AuthRequest, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        const { category, folderId, courseId } = req.query

        if (category !== "KULIAH" && category !== "UMUM") {
            return res.status(400).json({
                message: "Harus memiliki category KULIAH atau UMUM"
            })
        };

        const getFile = await GetFile({
            userId: req.user.id,
            category,
            courseId: typeof courseId === "string" && courseId.trim() !== "" ? courseId : null,
            folderId: typeof folderId === "string" && folderId.trim() !== "" ? folderId : null

        });

        return res.status(200).json({
            message: "Berhasil mengambil file",
            data: getFile
        });

    } catch (error: any) {
        return res.status(500).json({
            message: "Terjadi kesalahan internal server"
        })
    }
});

router.patch("/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }
        const validationResult = renameValidation.safeParse(req.body)

        if (!validationResult.success) {
            const firstError = validationResult.error.issues[0]?.message || "Input tidak valid";
            return res.status(400).json({
                message: firstError,
                errors: validationResult.error.flatten().fieldErrors,
            });
        }

        const { id } = req.params

        if (!id || typeof id !== "string") {
            return res.status(400).json({
                message: "Id tidak valid"
            })
        }

        const updateFile = await UpdatedFile({
            id,
            userId: req.user.id,
            name: validationResult.data.name
        })

        return res.status(200).json({
            message: "File berhasil diupdate",
            data: updateFile
        })
    } catch (error: any) {
        if (error.message === "FILE_NOT_FOUND") {
            return res.status(404).json({
                message: "File tidak ditemukan"
            })
        }
        if (error.message === "FILE_ALREADY_EXIST") {
            return res.status(409).json({
                message: "File sudah ada"
            })
        }
        return res.status(500).json({
            message: "Terjadi kesalahan internal server"
        })
    }
})

router.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        const { id } = req.params

        if (!id || typeof id !== "string") {
            return res.status(400).json({
                message: "Id tidak valid"
            })
        }
        const deleteFile = await DeleteFile(id, req.user.id)

        return res.status(200).json({
            message: "File berhasil terhapus",
            data: deleteFile
        })
    } catch (error: any) {
        if (error.message === "FILE_NOT_FOUND") {
            return res.status(404).json({
                message: "File tidak ditemukan"
            })
        }
        return res.status(500).json({
            message: "Terjadi kesalahan pada internal server"
        })
    }
})

export default router