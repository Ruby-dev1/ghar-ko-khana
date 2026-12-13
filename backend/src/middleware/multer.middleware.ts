
import multer, { FileFilterCallback } from "multer";
import { Request } from "express";

export const uploader = () => {

    const file_size = 5 * 1024 * 1024; // 5 MB

    //* Multer memory storage
    const storage = multer.memoryStorage();

    //* File filter
    const fileFilter = (
        req: Request,
        file: Express.Multer.File,
        callback: FileFilterCallback,
    ) => {
        const allowed_mime_types = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowed_mime_types.includes(file.mimetype)) {
            callback(new Error(`${file.mimetype} is not allowed`));
        } else {
            callback(null, true);
        }
    };

    //* Multer upload instance
    const upload = multer({
        storage,
        fileFilter,
        limits: {
            fileSize: file_size,
        },
    });

    return upload;
};
