//// [tests/cases/compiler/standardMethodDecoratorReturnTypeAlgebra.ts] ////

//// [standardMethodDecoratorReturnTypeAlgebra.ts]
type OriginalCallable = (value: number) => number;
type ReplacementCallable = (value: string) => boolean;
type AlternateCallable = (value: Date) => "alternate";
type FinalCallable = (value: bigint) => "final";
type CallableOrVoidResult = ReplacementCallable | void;
type CallableUnionResult = ReplacementCallable | AlternateCallable;
type InvalidResult = { readonly invalid: true };

interface OverloadedCallable {
  (value: string): "string";
  (value: Date): "date";
  readonly kind: "overloaded";
}

declare function plainCallableDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementCallable;

declare function voidDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): void;

declare function undefinedDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): undefined;

declare function callableOrVoidDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): CallableOrVoidResult;

declare function callableUnionDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): CallableUnionResult;

declare function overloadedCallableDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): OverloadedCallable;

declare function callableConstrainedTypeParameterDecorator<
  This,
  Result extends ReplacementCallable,
>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): Result;

declare function unconstrainedTypeParameterDecorator<This, Result>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): Result;

declare function anyDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): any;

declare function inapplicableAnyDecorator<This>(
  value: ReplacementCallable,
  context: ClassMethodDecoratorContext<This, ReplacementCallable>,
): any;

declare function unknownDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): unknown;

declare function neverDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): never;

declare function nonCallableDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): InvalidResult;

declare function invalidUnionDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementCallable | undefined | InvalidResult;

declare function preserveCallableOrVoidStageDecorator<
  This,
  Value extends OriginalCallable | ReplacementCallable,
>(
  value: Value,
  context: ClassMethodDecoratorContext<This, Value>,
): Value;

declare function outerFromCallableUnionDecorator<This>(
  value: CallableUnionResult,
  context: ClassMethodDecoratorContext<This, CallableUnionResult>,
): FinalCallable;

declare function outerFromOverloadedCallableDecorator<This>(
  value: OverloadedCallable,
  context: ClassMethodDecoratorContext<This, OverloadedCallable>,
): FinalCallable;

declare function outerFromOriginalDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): FinalCallable;

export class StandardMethodDecoratorReturnTypeAlgebra {
  @plainCallableDecorator
  plainCallable(value: number): number {
    return value;
  }

  @voidDecorator
  voidFallback(value: number): number {
    return value;
  }

  @undefinedDecorator
  undefinedFallback(value: number): number {
    return value;
  }

  @callableOrVoidDecorator
  callableOrVoid(value: number): number {
    return value;
  }

  @preserveCallableOrVoidStageDecorator
  @callableOrVoidDecorator
  callableOrVoidFeedsOuter(value: number): number {
    return value;
  }

  @callableUnionDecorator
  callableUnion(value: number): number {
    return value;
  }

  @outerFromCallableUnionDecorator
  @callableUnionDecorator
  callableUnionFeedsOuter(value: number): number {
    return value;
  }

  @overloadedCallableDecorator
  overloadedCallable(value: number): number {
    return value;
  }

  @outerFromOverloadedCallableDecorator
  @overloadedCallableDecorator
  overloadedCallableFeedsOuter(value: number): number {
    return value;
  }

  @callableConstrainedTypeParameterDecorator
  callableConstrainedTypeParameter(value: number): number {
    return value;
  }

  @unconstrainedTypeParameterDecorator
  unconstrainedTypeParameter(value: number): number {
    return value;
  }

  @anyDecorator
  anyResult(value: number): number {
    return value;
  }

  @outerFromOriginalDecorator
  @inapplicableAnyDecorator
  inapplicableAnyRecovers(value: number): number {
    return value;
  }

  @outerFromOriginalDecorator
  @unknownDecorator
  unknownRecovers(value: number): number {
    return value;
  }

  @outerFromOriginalDecorator
  @neverDecorator
  neverRecovers(value: number): number {
    return value;
  }

  @nonCallableDecorator
  nonCallableRecovers(value: number): number {
    return value;
  }

  @invalidUnionDecorator
  invalidUnionRecovers(value: number): number {
    return value;
  }
}

const instance = new StandardMethodDecoratorReturnTypeAlgebra();

export const plainCallable: ReplacementCallable = instance.plainCallable;
export const voidFallback: OriginalCallable = instance.voidFallback;
export const undefinedFallback: OriginalCallable = instance.undefinedFallback;
export const callableOrVoid: OriginalCallable | ReplacementCallable = instance.callableOrVoid;
export const callableOrVoidFeedsOuter: OriginalCallable | ReplacementCallable = instance.callableOrVoidFeedsOuter;
export const callableUnion: CallableUnionResult = instance.callableUnion;
export const callableUnionFeedsOuter: FinalCallable = instance.callableUnionFeedsOuter;
export const overloadedCallable: OverloadedCallable = instance.overloadedCallable;
export const overloadedCallableFeedsOuter: FinalCallable = instance.overloadedCallableFeedsOuter;
export const overloadedStringResult: "string" = overloadedCallable("value");
export const overloadedDateResult: "date" = overloadedCallable(new Date());
export const overloadedKind: "overloaded" = overloadedCallable.kind;
export const callableConstrainedTypeParameter: ReplacementCallable = instance.callableConstrainedTypeParameter;
export const unconstrainedTypeParameter: OriginalCallable = instance.unconstrainedTypeParameter;
export const anyResult = instance.anyResult;
export const inapplicableAnyRecovers: FinalCallable = instance.inapplicableAnyRecovers;
export const unknownRecovers: FinalCallable = instance.unknownRecovers;
export const neverRecovers: FinalCallable = instance.neverRecovers;
export const nonCallableRecovers: OriginalCallable = instance.nonCallableRecovers;
export const invalidUnionRecovers: OriginalCallable = instance.invalidUnionRecovers;




//// [standardMethodDecoratorReturnTypeAlgebra.d.ts]
type OriginalCallable = (value: number) => number;
type ReplacementCallable = (value: string) => boolean;
type AlternateCallable = (value: Date) => "alternate";
type FinalCallable = (value: bigint) => "final";
type CallableUnionResult = ReplacementCallable | AlternateCallable;
interface OverloadedCallable {
    (value: string): "string";
    (value: Date): "date";
    readonly kind: "overloaded";
}
export declare class StandardMethodDecoratorReturnTypeAlgebra {
    plainCallable(value: string): boolean;
    voidFallback(value: number): number;
    undefinedFallback(value: number): number;
    callableOrVoid: ReplacementCallable | ((value: number) => number);
    callableOrVoidFeedsOuter: ReplacementCallable | ((value: number) => number);
    callableUnion: CallableUnionResult;
    callableUnionFeedsOuter(value: bigint): "final";
    overloadedCallable: OverloadedCallable;
    overloadedCallableFeedsOuter(value: bigint): "final";
    callableConstrainedTypeParameter(value: string): boolean;
    unconstrainedTypeParameter(value: number): number;
    anyResult: any;
    inapplicableAnyRecovers(value: bigint): "final";
    unknownRecovers(value: bigint): "final";
    neverRecovers(value: bigint): "final";
    nonCallableRecovers(value: number): number;
    invalidUnionRecovers(value: number): number;
}
export declare const plainCallable: ReplacementCallable;
export declare const voidFallback: OriginalCallable;
export declare const undefinedFallback: OriginalCallable;
export declare const callableOrVoid: OriginalCallable | ReplacementCallable;
export declare const callableOrVoidFeedsOuter: OriginalCallable | ReplacementCallable;
export declare const callableUnion: CallableUnionResult;
export declare const callableUnionFeedsOuter: FinalCallable;
export declare const overloadedCallable: OverloadedCallable;
export declare const overloadedCallableFeedsOuter: FinalCallable;
export declare const overloadedStringResult: "string";
export declare const overloadedDateResult: "date";
export declare const overloadedKind: "overloaded";
export declare const callableConstrainedTypeParameter: ReplacementCallable;
export declare const unconstrainedTypeParameter: OriginalCallable;
export declare const anyResult: any;
export declare const inapplicableAnyRecovers: FinalCallable;
export declare const unknownRecovers: FinalCallable;
export declare const neverRecovers: FinalCallable;
export declare const nonCallableRecovers: OriginalCallable;
export declare const invalidUnionRecovers: OriginalCallable;
export {};
