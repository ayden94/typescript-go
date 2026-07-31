//// [tests/cases/compiler/standardMethodDecoratorComputedNames.ts] ////

//// [standardMethodDecoratorComputedNames.ts]
export const computedName = "computed" as const;
export const symbolMethod: unique symbol = Symbol();

type ComputedSourceCallable = (value: number) => number;
type ComputedReplacementCallable = (value: string) => boolean;
type SymbolSourceCallable = (value: string) => string;
type SymbolReplacementCallable = (value: number) => Date;

type ComputedMethodContext = ClassMethodDecoratorContext<
  StandardMethodDecoratorComputedNames,
  ComputedSourceCallable
> & {
  readonly name: typeof computedName;
};

type SymbolMethodContext = ClassMethodDecoratorContext<
  StandardMethodDecoratorComputedNames,
  SymbolSourceCallable
> & {
  readonly name: typeof symbolMethod;
};

function computedMethodDecorator(
  value: ComputedSourceCallable,
  context: ComputedMethodContext,
): ComputedReplacementCallable {
  return (input) => context.name === computedName && value(input.length) > 0;
}

function symbolMethodDecorator(
  value: SymbolSourceCallable,
  context: SymbolMethodContext,
): SymbolReplacementCallable {
  return (input) => new Date(value(`${String(context.name)}:${input}`).length);
}

export class StandardMethodDecoratorComputedNames {
  @computedMethodDecorator
  [computedName](value: number): number {
    return value;
  }

  @symbolMethodDecorator
  [symbolMethod](value: string): string {
    return value;
  }
}

export const instance = new StandardMethodDecoratorComputedNames();
export const computedResult: boolean = instance[computedName]("value");
export const symbolResult: Date = instance[symbolMethod](0);
export const computedCallable: ComputedReplacementCallable = instance[computedName];
export const symbolCallable: SymbolReplacementCallable = instance[symbolMethod];




//// [standardMethodDecoratorComputedNames.d.ts]
export declare const computedName: "computed";
export declare const symbolMethod: unique symbol;
type ComputedReplacementCallable = (value: string) => boolean;
type SymbolReplacementCallable = (value: number) => Date;
export declare class StandardMethodDecoratorComputedNames {
    [computedName](value: string): boolean;
    [symbolMethod](value: number): Date;
}
export declare const instance: StandardMethodDecoratorComputedNames;
export declare const computedResult: boolean;
export declare const symbolResult: Date;
export declare const computedCallable: ComputedReplacementCallable;
export declare const symbolCallable: SymbolReplacementCallable;
export {};
