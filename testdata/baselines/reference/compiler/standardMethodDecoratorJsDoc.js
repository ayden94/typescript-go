//// [tests/cases/compiler/standardMethodDecoratorJsDoc.ts] ////

//// [types.d.ts]
export type OriginalCallable = (value: number) => number;
export type ReplacementCallable = (value: string) => boolean;

//// [standardMethodDecoratorJsDoc.js]
/** @typedef {import("./types.js").OriginalCallable} OriginalCallable */
/** @typedef {import("./types.js").ReplacementCallable} ReplacementCallable */

/** @type {ReplacementCallable} */
const replacementCallable = value => value.length > 0;

/**
 * @param {string} value
 * @returns {boolean}
 */
function taggedReplacement(value) {
    return value.length > 0;
}

/** @type {"tagged"} */
taggedReplacement.tag = "tagged";

/**
 * @template This
 * @param {OriginalCallable} value
 * @param {ClassMethodDecoratorContext<This, OriginalCallable>} context
 * @returns {ReplacementCallable}
 */
function replaceMethod(value, context) {
    return replacementCallable;
}

/**
 * @template This
 * @param {OriginalCallable} value
 * @param {ClassMethodDecoratorContext<This, OriginalCallable>} context
 * @returns {undefined}
 */
function preserveMethod(value, context) {
    return undefined;
}

/**
 * @template This
 * @param {OriginalCallable} value
 * @param {ClassMethodDecoratorContext<This, OriginalCallable>} context
 * @returns {ReplacementCallable | undefined}
 */
function replaceMethodConditionally(value, context) {
    return context.name === "replaceConditionally" ? replacementCallable : undefined;
}

/**
 * @template This
 * @param {OriginalCallable} value
 * @param {ClassMethodDecoratorContext<This, OriginalCallable>} context
 * @returns {typeof taggedReplacement}
 */
function addCallableFacet(value, context) {
    return taggedReplacement;
}

/**
 * @template This
 * @param {OriginalCallable} value
 * @param {ClassMethodDecoratorContext<This, OriginalCallable>} context
 * @returns {{ invalid: boolean }}
 */
function returnInvalidObject(value, context) {
    return { invalid: true };
}

/**
 * @template This
 * @template Value
 * @param {(value: Value) => Value} value
 * @param {ClassMethodDecoratorContext<This, (value: Value) => Value>} context
 * @returns {(values: ReadonlyArray<Value>) => Value | undefined}
 */
function replaceGenericMethod(value, context) {
    return values => values[0];
}

export class DeclarationForm {
    /**
     * @param {number} value
     * @returns {number}
     */
    @replaceMethod
    replace(value) {
        return value;
    }

    /**
     * @param {number} value
     * @returns {number}
     */
    @preserveMethod
    preserve(value) {
        return value;
    }

    /**
     * @param {number} value
     * @returns {number}
     */
    @replaceMethodConditionally
    replaceConditionally(value) {
        return value;
    }

    /**
     * @param {number} value
     * @returns {number}
     */
    @addCallableFacet
    callableFacet(value) {
        return value;
    }

    /**
     * @param {number} value
     * @returns {number}
     */
    @replaceMethod
    @returnInvalidObject
    invalidRecovery(value) {
        return value;
    }
}

export const ExpressionForm = class {
    /**
     * @param {number} value
     * @returns {number}
     */
    @replaceMethod
    replace(value) {
        return value;
    }
};

/** @template Item */
export class GenericBox {
    /**
     * @param {Item} value
     * @returns {Item}
     */
    @replaceGenericMethod
    replace(value) {
        return value;
    }
}

export const declarationForm = new DeclarationForm();
export const replacementResult = declarationForm.replace("value");
export const preservedResult = declarationForm.preserve(1);
export const conditionalMethod = declarationForm.replaceConditionally;
export const callableFacetResult = declarationForm.callableFacet("value");
export const callableFacetTag = declarationForm.callableFacet.tag;
export const invalidRecoveryResult = declarationForm.invalidRecovery("value");
export const expressionResult = new ExpressionForm().replace("value");

/** @type {GenericBox<string>} */
export const stringBox = new GenericBox();
export const stringResult = stringBox.replace(["value"]);

/** @type {GenericBox<Date>} */
export const dateBox = new GenericBox();
export const dateResult = dateBox.replace([new Date()]);




//// [standardMethodDecoratorJsDoc.d.ts]
/** @typedef {import("./types.js").OriginalCallable} OriginalCallable */
/** @typedef {import("./types.js").ReplacementCallable} ReplacementCallable */
export type OriginalCallable = import("./types.js").OriginalCallable;
export type ReplacementCallable = import("./types.js").ReplacementCallable;
/**
 * @param {string} value
 * @returns {boolean}
 */
declare function taggedReplacement(value: string): boolean;
declare namespace taggedReplacement {
    var tag: "tagged";
}
export declare class DeclarationForm {
    replace(value: string): boolean;
    /**
     * @param {number} value
     * @returns {number}
     */
    preserve(value: number): number;
    replaceConditionally: import("./types.js").ReplacementCallable | ((value: number) => number);
    callableFacet: typeof taggedReplacement;
    invalidRecovery(value: string): boolean;
}
export declare const ExpressionForm: {
    new (): {
        replace(value: string): boolean;
    };
};
/** @template Item */
export declare class GenericBox<Item> {
    replace(values: readonly Item[]): Item | undefined;
}
export declare const declarationForm: DeclarationForm;
export declare const replacementResult: boolean;
export declare const preservedResult: number;
export declare const conditionalMethod: import("./types.js").ReplacementCallable | ((value: number) => number);
export declare const callableFacetResult: boolean;
export declare const callableFacetTag: "tagged";
export declare const invalidRecoveryResult: boolean;
export declare const expressionResult: boolean;
/** @type {GenericBox<string>} */
export declare const stringBox: GenericBox<string>;
export declare const stringResult: string | undefined;
/** @type {GenericBox<Date>} */
export declare const dateBox: GenericBox<Date>;
export declare const dateResult: Date | undefined;
export {};
