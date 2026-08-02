// @allowJs: true
// @checkJs: false
// @declaration: true
// @emitDeclarationOnly: true
// @target: es2022
// @module: esnext

// @filename: /standardMethodDecoratorUncheckedJs.js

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
