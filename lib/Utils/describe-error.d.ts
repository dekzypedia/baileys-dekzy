/**
 * What is logged of an error that can come from a save of keys. A store can add the command that failed to its error, with
 * all that it was told to save, so no other field is logged, and none that holds an object.
 */
export declare const describeError: (error: unknown) => {
    name: string | undefined;
    message: string;
    code: string | number | undefined;
    stack: string | undefined;
} | {
    message: string;
    name?: undefined;
    code?: undefined;
    stack?: undefined;
};
