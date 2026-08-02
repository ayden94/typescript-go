// @target: es2022
// @strict: true
// @declaration: true
// @emitDeclarationOnly: true
// @isolatedDeclarations: true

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
