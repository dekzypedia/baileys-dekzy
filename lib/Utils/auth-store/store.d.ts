import type { ILogger } from '../logger.js';
import type { AuthStore } from '../open-auth-store.js';
import type { SqlDatabase } from './database.js';
export declare const makeAuthStore: (db: SqlDatabase, logger: ILogger) => Promise<AuthStore>;
