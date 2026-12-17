import { unlink } from 'node:fs/promises';
import { basename, join } from 'node:path';

const UPLOADS_FOLDER = './uploads';
const UPLOADS_PATH_PREFIX = '/uploads/';

export function buildImagePath(filename) {
    return `${UPLOADS_PATH_PREFIX}${filename}`;
}

export function isUploadedImage(image) {
    if (typeof image !== 'string' || !image.startsWith(UPLOADS_PATH_PREFIX)) {
        return false;
    }

    const filename = image.slice(UPLOADS_PATH_PREFIX.length);
    return Boolean(filename)
        && filename !== '.'
        && filename !== '..'
        && filename === basename(filename);
}

export async function deleteImageFile(image) {
    if (!isUploadedImage(image)) {
        return;
    }

    const filename = image.slice(UPLOADS_PATH_PREFIX.length);
    try {
        await unlink(join(UPLOADS_FOLDER, filename));
    } catch (error) {
        if (error.code !== 'ENOENT') {
            console.error(error);
        }
    }
}
