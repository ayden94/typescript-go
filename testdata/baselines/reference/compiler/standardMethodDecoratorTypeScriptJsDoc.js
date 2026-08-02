//// [tests/cases/compiler/standardMethodDecoratorTypeScriptJsDoc.ts] ////

//// [standardMethodDecoratorTypeScriptJsDoc.ts]
type OriginalCallable = (value: number) => number;
type ReplacementCallable = (value: string) => boolean;

interface FacetedCallable {
    (value: string): boolean;
    readonly tag: "faceted";
}

declare function replaceMethod<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementCallable;

declare function addFacet<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): FacetedCallable;

export class DocumentedMethods {
    /**
     * Uses the replacement callable after decoration.
     * @deprecated Use changedReplacement instead.
     */
    @replaceMethod
    changed(value: number): number {
        return value;
    }

    /**
     * Emits as a property because decoration adds a callable facet.
     * @deprecated Use propertyReplacement instead.
     */
    @addFacet
    propertyShaped(value: number): number {
        return value;
    }

    /**
     * Keeps the original callable without decoration.
     * @deprecated Use unchangedReplacement instead.
     */
    unchanged(value: number): number {
        return value;
    }
}




//// [standardMethodDecoratorTypeScriptJsDoc.d.ts]
interface FacetedCallable {
    (value: string): boolean;
    readonly tag: "faceted";
}
export declare class DocumentedMethods {
    /**
     * Uses the replacement callable after decoration.
     * @deprecated Use changedReplacement instead.
     */
    changed(value: string): boolean;
    /**
     * Emits as a property because decoration adds a callable facet.
     * @deprecated Use propertyReplacement instead.
     */
    propertyShaped: FacetedCallable;
    /**
     * Keeps the original callable without decoration.
     * @deprecated Use unchangedReplacement instead.
     */
    unchanged(value: number): number;
}
export {};
