import type { proto } from 'protococktail';
import type { MessageContentGenerationOptions, WAMediaUpload } from '../Types/index.js';
/** These describe the larger version of `jpegThumbnail` */
export declare const largeThumbnailFields: readonly ["thumbnailDirectPath", "thumbnailSha256", "thumbnailEncSha256", "thumbnailWidth", "thumbnailHeight"];
type DocumentPreview = Pick<proto.Message.IDocumentMessage, 'jpegThumbnail' | (typeof largeThumbnailFields)[number]>;
/**
 * Starts to make the two previews WA Web sends with a PDF (WAWebDocumentUploadEnrichment,
 * WAWebMediaUploadMediaWithPrep): a tiny one inside the message and a larger one that is uploaded, encrypted with
 * the media key of the document. Without a media key, as in channels, only the tiny one is made.
 *
 * @returns `result`, which never rejects and is `undefined` if there is no preview after 30 seconds or it failed, and
 * `cancel`, for when the document itself could not be sent
 */
export declare const startDocumentPreview: (image: WAMediaUpload, mediaKey: Buffer<ArrayBuffer> | undefined, options: MessageContentGenerationOptions) => {
    result: Promise<DocumentPreview | undefined>;
    cancel: () => void;
};
/**
 * Makes the JPEG for a `jpegThumbnail` that nothing larger goes with, such as the one of a location.
 *
 * @returns the thumbnail, or `undefined` if it took over 30 seconds or failed
 */
export declare const makeThumbnail: (image: WAMediaUpload, options: MessageContentGenerationOptions) => Promise<Uint8Array<ArrayBufferLike> | null | undefined>;
export {};
