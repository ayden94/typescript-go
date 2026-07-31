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

export class StandardMethodDecoratorCallableReturnIsolatedDeclarations {
  @isolatedReplacementDecorator
  method(value: number): number {
    return value;
  }
}

export const isolatedCallable: OriginalCallable = new StandardMethodDecoratorCallableReturnIsolatedDeclarations().method;
export const isolatedResult: number = isolatedCallable(1);




//// [standardMethodDecoratorCallableReturnIsolatedDeclarations.d.ts]
type OriginalCallable = (value: number) => number;
export declare class StandardMethodDecoratorCallableReturnIsolatedDeclarations {
    method(value: number): number;
}
export declare const isolatedCallable: OriginalCallable;
export declare const isolatedResult: number;
export {};
