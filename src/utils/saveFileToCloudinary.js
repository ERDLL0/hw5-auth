import { v2 as cloudinary } from 'cloudinary';
import process from 'node:process';
import fs from 'node:fs/promises';

cloudinary.config({
    secure: true,
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const saveFileToCloudinary = async (file) => {
    try {
        const response = await cloudinary.uploader.upload(file.path, {
            folder: 'contacts',
        });
        return response.secure_url;
    } finally {
        await fs.unlink(file.path);
    }
};
