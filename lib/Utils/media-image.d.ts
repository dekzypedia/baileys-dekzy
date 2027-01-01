import type { Sharp } from 'sharp';
export declare const getImageProcessingLibrary: () => Promise<{
    sharp: typeof import("sharp");
    jimp?: undefined;
} | {
    jimp: typeof import("jimp");
    sharp?: undefined;
}>;
/**
 * Turns an image the way its EXIF orientation says. WhatsApp Web makes its thumbnails from the upright image too
 * (WAWebMediaDataUtils.processRawImage), and jimp does for a JPEG.
 * Phones store an upright photo lying on its side, and sharp keeps it like that unless asked.
 */
export declare const turnUpright: (image: Sharp) => Sharp;
