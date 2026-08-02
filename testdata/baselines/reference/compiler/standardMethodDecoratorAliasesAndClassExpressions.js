//// [tests/cases/compiler/standardMethodDecoratorAliasesAndClassExpressions.ts] ////

//// [types.ts]
export type OriginalCallable = (value: number) => number;
export type ReplacementCallable = (value: string) => boolean;

//// [decorators.ts]
import type { OriginalCallable, ReplacementCallable } from "./types.js";

export declare function replaceMethod<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementCallable;

//// [barrel.ts]
export { replaceMethod as reExportedReplaceMethod } from "./decorators.js";
export type { ReplacementCallable as ReExportedReplacementCallable } from "./types.js";

//// [main.ts]
import { replaceMethod as importedReplaceMethod } from "./decorators.js";
import { reExportedReplaceMethod } from "./barrel.js";
import type { ReplacementCallable as ImportedReplacementCallable } from "./types.js";
import type { ReExportedReplacementCallable } from "./barrel.js";

export class DeclarationForm {
  @importedReplaceMethod
  method(value: number): number {
    return value;
  }
}

export const NamedExpression = class NamedExpressionInner {
  @reExportedReplaceMethod
  method(value: number): number {
    return value;
  }
};

export const AnonymousExpression = class {
  @importedReplaceMethod
  method(value: number): number {
    return value;
  }
};

const declarationInstance = new DeclarationForm();
const namedExpressionInstance = new NamedExpression();
const anonymousExpressionInstance = new AnonymousExpression();

export const declarationCallable: ImportedReplacementCallable = declarationInstance.method;
export const declarationResult: boolean = declarationInstance.method("value");
export const namedExpressionCallable: ReExportedReplacementCallable = namedExpressionInstance.method;
export const namedExpressionResult: boolean = namedExpressionInstance.method("value");
export const anonymousExpressionCallable: ImportedReplacementCallable = anonymousExpressionInstance.method;
export const anonymousExpressionResult: boolean = anonymousExpressionInstance.method("value");




//// [types.d.ts]
export type OriginalCallable = (value: number) => number;
export type ReplacementCallable = (value: string) => boolean;
//// [decorators.d.ts]
import type { OriginalCallable, ReplacementCallable } from "./types.js";
export declare function replaceMethod<This>(value: OriginalCallable, context: ClassMethodDecoratorContext<This, OriginalCallable>): ReplacementCallable;
//// [barrel.d.ts]
export { replaceMethod as reExportedReplaceMethod } from "./decorators.js";
export type { ReplacementCallable as ReExportedReplacementCallable } from "./types.js";
//// [main.d.ts]
import type { ReplacementCallable as ImportedReplacementCallable } from "./types.js";
import type { ReExportedReplacementCallable } from "./barrel.js";
export declare class DeclarationForm {
    method(value: string): boolean;
}
export declare const NamedExpression: {
    new (): {
        method(value: string): boolean;
    };
};
export declare const AnonymousExpression: {
    new (): {
        method(value: string): boolean;
    };
};
export declare const declarationCallable: ImportedReplacementCallable;
export declare const declarationResult: boolean;
export declare const namedExpressionCallable: ReExportedReplacementCallable;
export declare const namedExpressionResult: boolean;
export declare const anonymousExpressionCallable: ImportedReplacementCallable;
export declare const anonymousExpressionResult: boolean;
