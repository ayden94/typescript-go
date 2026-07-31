//// [tests/cases/compiler/standardMethodDecoratorStackCrossMethodThis.ts] ////

//// [standardMethodDecoratorStackCrossMethodThis.ts]
type FirstOriginalCallable = (value: number) => number;
type FirstInnerCallable = (value: string) => boolean;
type FirstFinalCallable = (value: Date) => "first";
type SecondOriginalCallable = (value: boolean) => boolean;
type SecondInnerCallable = (value: number) => string;
type SecondFinalCallable = (value: { readonly id: string }) => "second";

interface RequiresOriginalFirst {
  first(value: number): number;
}

interface RequiresOriginalSecond {
  second(value: boolean): boolean;
}

function firstInnerDecorator<This extends RequiresOriginalSecond>(
  value: FirstOriginalCallable,
  context: ClassMethodDecoratorContext<This, FirstOriginalCallable>,
): FirstInnerCallable {
  return (value) => value.length > 0;
}

function firstOuterDecorator<This extends RequiresOriginalSecond>(
  value: FirstInnerCallable,
  context: ClassMethodDecoratorContext<This, FirstInnerCallable>,
): FirstFinalCallable {
  return () => "first";
}

function secondInnerDecorator<This extends RequiresOriginalFirst>(
  value: SecondOriginalCallable,
  context: ClassMethodDecoratorContext<This, SecondOriginalCallable>,
): SecondInnerCallable {
  return (value) => value.toString();
}

function secondOuterDecorator<This extends RequiresOriginalFirst>(
  value: SecondInnerCallable,
  context: ClassMethodDecoratorContext<This, SecondInnerCallable>,
): SecondFinalCallable {
  return () => "second";
}

export class StandardMethodDecoratorStackCrossMethodThis {
  @firstOuterDecorator
  @firstInnerDecorator
  first(value: number): number {
    return value;
  }

  @secondOuterDecorator
  @secondInnerDecorator
  second(value: boolean): boolean {
    return value;
  }
}

const instance = new StandardMethodDecoratorStackCrossMethodThis();

export const firstDirect: "first" = instance.first(new Date());
export const secondDirect: "second" = instance.second({ id: "second" });
export const firstCallable: FirstFinalCallable = instance.first;
export const secondCallable: SecondFinalCallable = instance.second;




//// [standardMethodDecoratorStackCrossMethodThis.d.ts]
type FirstFinalCallable = (value: Date) => "first";
type SecondFinalCallable = (value: {
    readonly id: string;
}) => "second";
export declare class StandardMethodDecoratorStackCrossMethodThis {
    first(value: Date): "first";
    second(value: {
        readonly id: string;
    }): "second";
}
export declare const firstDirect: "first";
export declare const secondDirect: "second";
export declare const firstCallable: FirstFinalCallable;
export declare const secondCallable: SecondFinalCallable;
export {};
