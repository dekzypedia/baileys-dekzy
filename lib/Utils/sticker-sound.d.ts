import type { WAMediaUpload, WAMessageContent } from '../Types/index.js';
/** WA Web never attaches a sound in channels, statuses or bot chats (WAWebSoundStickerUtils.canCarryStickerAudio) */
export declare const canCarryStickerSound: (jid: string | undefined) => boolean;
/**
 * Reads a sticker's sound and checks the limits past which WhatsApp Web would drop it.
 * A sound that is not Ogg Opus or MP4/M4A, such as an MP3 file or Buffer, is converted to
 * Ogg Opus with ffmpeg, which has to be installed.
 */
export declare const readStickerSound: (sound: WAMediaUpload, opts?: RequestInit, limits?: {
    maxBytes: number;
    maxSeconds: number;
    maxSizeLabel: string;
}) => Promise<{
    audio: Buffer<ArrayBuffer>;
    mimetype: string;
    seconds: number;
}>;
/** Wraps a sticker that has a sound in `audioStickerMessage`, as WAWebE2EProtoGenerator does */
export declare const wrapSoundSticker: (content: WAMessageContent) => WAMessageContent;
/** WhatsApp/stickers: a pack sticker's sound is at most 256 KB */
export declare const MAX_STICKER_PACK_SOUND_BYTES: number;
/** WhatsApp/stickers: a pack sticker's sound is at most 10 seconds */
export declare const MAX_STICKER_PACK_SOUND_SECONDS = 10;
/** Reads a pack sticker's sound, with the tighter limits WhatsApp takes in a pack */
export declare const readStickerPackSound: (sound: WAMediaUpload, opts?: RequestInit) => Promise<{
    audio: Buffer<ArrayBuffer>;
    mimetype: string;
    seconds: number;
}>;
/**
 * Writes the sticker metadata WhatsApp reads from a pack sticker's WebP EXIF (tag 0x5741).
 * The `sound-sha256` entry is what links the sticker to its sound file in the pack ZIP;
 * without it the apps show the pack without any sound (WhatsApp/stickers, "Sticker sounds").
 */
export declare const addStickerPackSoundExif: (webp: Buffer, meta: {
    "sticker-pack-id": string;
    "sticker-pack-name": string;
    "sticker-pack-publisher": string;
    emojis: string[];
    "sound-sha256": string;
}) => Buffer<ArrayBuffer>;
