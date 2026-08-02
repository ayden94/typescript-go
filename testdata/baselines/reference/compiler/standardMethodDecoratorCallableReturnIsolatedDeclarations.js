//// [tests/cases/compiler/standardMethodDecoratorCallableReturnIsolatedDeclarations.ts] ////

//// [standardMethodDecoratorCallableReturnIsolatedDeclarations.ts]
type OriginalCallable = (value: number) => number;
type ReplacementCallable = (value: string) => boolean;

function isolatedReplacementDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementCallable {
  return (value) => value.length > 0;
}

function isolatedPreservingDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): OriginalCallable {
  return value;
}

function isolatedVoidDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): void {}

export class StandardMethodDecoratorCallableReturnIsolatedDeclarations {
  @isolatedReplacementDecorator
  method(value: number): number {
    return value;
  }

  @isolatedPreservingDecorator
  preservingMethod(value: number): number {
    return value;
  }

  @isolatedVoidDecorator
  voidMethod(value: number): number {
    return value;
  }
}

const instance = new StandardMethodDecoratorCallableReturnIsolatedDeclarations();

export const isolatedCallable: OriginalCallable = instance.method;
export const isolatedPreservingCallable: OriginalCallable = instance.preservingMethod;
export const isolatedVoidCallable: OriginalCallable = instance.voidMethod;
export const isolatedResult: number = isolatedCallable(1);
export const isolatedPreservingResult: number = isolatedPreservingCallable(1);
export const isolatedVoidResult: number = isolatedVoidCallable(1);




//// [standardMethodDecoratorCallableReturnIsolatedDeclarations.d.ts]
type OriginalCallable = (value: number) => number;
export declare class StandardMethodDecoratorCallableReturnIsolatedDeclarations {
    method(value: number): number;
    preservingMethod(value: number): number;
    voidMethod(value: number): number;
}
export declare const isolatedCallable: OriginalCallable;
export declare const isolatedPreservingCallable: OriginalCallable;
export declare const isolatedVoidCallable: OriginalCallable;
export declare const isolatedResult: number;
export declare const isolatedPreservingResult: number;
export declare const isolatedVoidResult: number;
export {};
