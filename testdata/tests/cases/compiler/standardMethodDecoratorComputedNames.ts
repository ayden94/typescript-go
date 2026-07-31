// @target: es2022
// @module: esnext
// @strict: true
// @declaration: true
// @emitDeclarationOnly: true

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
