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

export class StandardMethodDecoratorCallableReturnIsolatedDeclarations {
  @isolatedReplacementDecorator
  method(value: number): number {
    return value;
  }
}

export const isolatedCallable: OriginalCallable = new StandardMethodDecoratorCallableReturnIsolatedDeclarations().method;
export const isolatedResult: number = isolatedCallable(1);
