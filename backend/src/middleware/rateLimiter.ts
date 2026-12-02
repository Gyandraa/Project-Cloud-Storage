import { rateLimit } from "express-rate-limit"

export const registerLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Terlalu banyak percobaan, coba lagi nanti",
    },
})

export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Terlalu banyak percobaan, coba lagi nanti",
    },
});