//// [tests/cases/compiler/standardMethodDecoratorPreservesExplicitThis.ts] ////

//// [standardMethodDecoratorPreservesExplicitThis.ts]
type OriginalCallable = (value: number) => number;
type ReplacementCallable = (
  this: { readonly brand: "required" },
  value: string,
) => boolean;

function explicitThisMethodDecorator(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorPreservesExplicitThis, OriginalCallable>,
): ReplacementCallable {
  return function (
    this: { readonly brand: "required" },
    value: string,
  ): boolean {
    return value.length > 0;
  };
}

export class StandardMethodDecoratorPreservesExplicitThis {
  @explicitThisMethodDecorator
  public method(value: number): number {
    return value;
  }
}

const instance = new StandardMethodDecoratorPreservesExplicitThis();

instance.method("x");

export const replacementCallable = instance.method;
export const validCall: boolean = replacementCallable.call(
  { brand: "required" },
  "x",
);




//// [standardMethodDecoratorPreservesExplicitThis.d.ts]
type ReplacementCallable = (this: {
    readonly brand: "required";
}, value: string) => boolean;
export declare class StandardMethodDecoratorPreservesExplicitThis {
    method(this: {
        readonly brand: "required";
    }, value: string): boolean;
}
export declare const replacementCallable: ReplacementCallable;
export declare const validCall: boolean;
export {};
