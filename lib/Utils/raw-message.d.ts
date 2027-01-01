import { proto } from 'protococktail';
import type { AnyMediaMessageContent, RawMessage, WAMediaUpload } from '../Types/index.js';
type Fields = Record<string, unknown>;
type PrepareMedia = (media: AnyMediaMessageContent & {
    previewImage?: WAMediaUpload;
}) => Promise<proto.IMessage>;
/** Makes the fields of a thumbnail. `message` still has its old ones */
type PrepareThumbnail = (image: WAMediaUpload, message: object) => Promise<Fields | undefined>;
/** Converts JSON, checks every field and collects uploads without opening any files or streams. */
export declare const parseRawMessage: (raw: RawMessage, prepare: PrepareMedia, prepareThumbnail: PrepareThumbnail) => {
    message: proto.Message;
    uploads: (() => Promise<void>)[];
};
export {};
