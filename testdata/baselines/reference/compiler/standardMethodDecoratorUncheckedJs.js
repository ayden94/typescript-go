//// [tests/cases/compiler/standardMethodDecoratorUncheckedJs.ts] ////

//// [standardMethodDecoratorUncheckedJs.js]
/** @typedef {(value: number) => number} OriginalCallable */
/** @typedef {(value: string) => boolean} ReplacementCallable */

/** @type {ReplacementCallable} */
const replacementCallable = value => value.length > 0;

/**
 * @template This
 * @param {OriginalCallable} value
 * @param {ClassMethodDecoratorContext<This, OriginalCallable>} context
 * @returns {ReplacementCallable}
 */
function replaceMethod(value, context) {
    return replacementCallable;
}

export class UncheckedDocumentedMethods {
    /**
     * Keeps its unchecked JavaScript declaration shape.
     * @deprecated Use replacement instead.
     * @param {number} value
     * @returns {number}
     */
    @replaceMethod
    unchanged(value) {
        return value;
    }
}




//// [standardMethodDecoratorUncheckedJs.d.ts]
/** @typedef {(value: number) => number} OriginalCallable */
/** @typedef {(value: string) => boolean} ReplacementCallable */
export type OriginalCallable = (value: number) => number;
export type ReplacementCallable = (value: string) => boolean;
export declare class UncheckedDocumentedMethods {
    /**
     * Keeps its unchecked JavaScript declaration shape.
     * @deprecated Use replacement instead.
     * @param {number} value
     * @returns {number}
     */
    unchanged(value: number): number;
}
