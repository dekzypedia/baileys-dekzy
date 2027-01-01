import type { WAMediaUploadFunction } from '../Types/index.js';
/** An upload that later messages with the same file can point to. */
export type SentUpload<Details = unknown> = {
    /** the fields of the message that belong to the uploaded file */
    file: {
        mediaKeyTimestamp: number;
    } & Record<string, unknown>;
    /** what was read from the file for the first message, such as its thumbnail */
    details: Details;
};
/** Remembers what this function uploads. For a socket's own one only: another may do more than upload. */
export declare const rememberUploads: (upload: WAMediaUploadFunction) => WAMediaUploadFunction;
export declare const getSentUploads: (upload: WAMediaUploadFunction) => {
    /**
     * The upload of this file, also while it still runs. A failed one resolves to undefined, and so does one that
     * takes longer than `timeoutMs`: it has the time limit of its own message, so this one must then upload itself.
     */
    find: <Details>(key: string, timeoutMs?: number) => Promise<SentUpload<Details> | undefined> | undefined;
    /**
     * Announces an upload, so that messages sent meanwhile wait for it. Must be finished, without a value if it failed.
     * Gives undefined if another message has announced it first, after a failed upload that both waited for.
     */
    start: (key: string) => ((sent?: SentUpload) => void) | undefined;
    /** Drops the upload with this path, as its file is no longer on the server */
    forget: (directPath: string) => void;
} | undefined;
