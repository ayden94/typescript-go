// @target: es2022
// @module: esnext
// @moduleResolution: bundler
// @strict: true
// @declaration: true
// @emitDeclarationOnly: true

// @filename: /types.ts
export type OriginalCallable = (value: number) => number;
export type ReplacementCallable = (value: string) => boolean;

// @filename: /decorators.ts
import type { OriginalCallable, ReplacementCallable } from "./types.js";

export declare function replaceMethod<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementCallable;

// @filename: /barrel.ts
export { replaceMethod as reExportedReplaceMethod } from "./decorators.js";
export type { ReplacementCallable as ReExportedReplacementCallable } from "./types.js";

// @filename: /main.ts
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
