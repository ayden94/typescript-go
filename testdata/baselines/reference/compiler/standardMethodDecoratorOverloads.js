//// [tests/cases/compiler/standardMethodDecoratorOverloads.ts] ////

//// [standardMethodDecoratorOverloads.ts]
interface OriginalOverloads {
  (value: string): "string";
  (value: number): "number";
}

type ReplacementCallable = (value: Date) => "replacement";
type FinalCallable = (value: bigint) => "final";
type InvalidResult = { readonly invalid: true };

interface ReplacementOverloads {
  (value: boolean): "boolean";
  (value: RegExp): "regexp";
  readonly kind: "replacement";
}

declare function voidDecorator<This>(
  value: OriginalOverloads,
  context: ClassMethodDecoratorContext<This, OriginalOverloads>,
): void;

declare function replacementDecorator<This>(
  value: OriginalOverloads,
  context: ClassMethodDecoratorContext<This, OriginalOverloads>,
): ReplacementCallable;

declare function overloadedReplacementDecorator<This>(
  value: OriginalOverloads,
  context: ClassMethodDecoratorContext<This, OriginalOverloads>,
): ReplacementOverloads;

declare function replacementOrVoidDecorator<This>(
  value: OriginalOverloads,
  context: ClassMethodDecoratorContext<This, OriginalOverloads>,
): ReplacementCallable | void;

declare function invalidDecorator<This>(
  value: OriginalOverloads,
  context: ClassMethodDecoratorContext<This, OriginalOverloads>,
): InvalidResult;

declare function outerAfterRecoveryDecorator<This>(
  value: OriginalOverloads,
  context: ClassMethodDecoratorContext<This, OriginalOverloads>,
): FinalCallable;

function originalImplementation(value: string | number): "string" | "number" {
  return typeof value === "string" ? "string" : "number";
}

export class StandardMethodDecoratorOverloads {
  voidPreserves(value: string): "string";
  voidPreserves(value: number): "number";
  @voidDecorator
  voidPreserves(value: string | number): "string" | "number" {
    return originalImplementation(value);
  }

  definiteReplacement(value: string): "string";
  definiteReplacement(value: number): "number";
  @replacementDecorator
  definiteReplacement(value: string | number): "string" | "number" {
    return originalImplementation(value);
  }

  overloadedReplacement(value: string): "string";
  overloadedReplacement(value: number): "number";
  @overloadedReplacementDecorator
  overloadedReplacement(value: string | number): "string" | "number" {
    return originalImplementation(value);
  }

  replacementOrVoid(value: string): "string";
  replacementOrVoid(value: number): "number";
  @replacementOrVoidDecorator
  replacementOrVoid(value: string | number): "string" | "number" {
    return originalImplementation(value);
  }

  invalidRecovers(value: string): "string";
  invalidRecovers(value: number): "number";
  @outerAfterRecoveryDecorator
  @invalidDecorator
  invalidRecovers(value: string | number): "string" | "number" {
    return originalImplementation(value);
  }

  @voidDecorator
  decoratorOnOverload(value: string): "string";
  decoratorOnOverload(value: number): "number";
  @replacementDecorator
  decoratorOnOverload(value: string | number): "string" | "number" {
    return originalImplementation(value);
  }
}

const instance = new StandardMethodDecoratorOverloads();

export const voidPreserves: OriginalOverloads = instance.voidPreserves;
export const voidStringResult: "string" = instance.voidPreserves("value");
export const voidNumberResult: "number" = instance.voidPreserves(1);
export const definiteReplacement: ReplacementCallable = instance.definiteReplacement;
export const definiteReplacementResult: "replacement" = instance.definiteReplacement(new Date());
export const overloadedReplacement: ReplacementOverloads = instance.overloadedReplacement;
export const overloadedBooleanResult: "boolean" = instance.overloadedReplacement(true);
export const overloadedRegExpResult: "regexp" = instance.overloadedReplacement(/value/);
export const overloadedKind: "replacement" = instance.overloadedReplacement.kind;
export const replacementOrVoid: OriginalOverloads | ReplacementCallable = instance.replacementOrVoid;
export const invalidRecovers: FinalCallable = instance.invalidRecovers;
export const decoratorOnOverload: ReplacementCallable = instance.decoratorOnOverload;




//// [standardMethodDecoratorOverloads.d.ts]
interface OriginalOverloads {
    (value: string): "string";
    (value: number): "number";
}
type ReplacementCallable = (value: Date) => "replacement";
type FinalCallable = (value: bigint) => "final";
interface ReplacementOverloads {
    (value: boolean): "boolean";
    (value: RegExp): "regexp";
    readonly kind: "replacement";
}
export declare class StandardMethodDecoratorOverloads {
    voidPreserves(value: string): "string";
    voidPreserves(value: number): "number";
    definiteReplacement(value: Date): "replacement";
    overloadedReplacement: ReplacementOverloads;
    replacementOrVoid: ReplacementCallable | {
        (value: string): "string";
        (value: number): "number";
    };
    invalidRecovers(value: bigint): "final";
    decoratorOnOverload(value: Date): "replacement";
}
export declare const voidPreserves: OriginalOverloads;
export declare const voidStringResult: "string";
export declare const voidNumberResult: "number";
export declare const definiteReplacement: ReplacementCallable;
export declare const definiteReplacementResult: "replacement";
export declare const overloadedReplacement: ReplacementOverloads;
export declare const overloadedBooleanResult: "boolean";
export declare const overloadedRegExpResult: "regexp";
export declare const overloadedKind: "replacement";
export declare const replacementOrVoid: OriginalOverloads | ReplacementCallable;
export declare const invalidRecovers: FinalCallable;
export declare const decoratorOnOverload: ReplacementCallable;
export {};
