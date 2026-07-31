// @target: es2022
// @module: esnext
// @strict: true
// @declaration: true

type OriginalCallable = (
  this: StandardMethodDecoratorAdapter,
  value: number,
) => number;
type InputOnlyCallable = (
  this: StandardMethodDecoratorAdapter,
  value: string,
) => number;
type OutputOnlyCallable = (
  this: StandardMethodDecoratorAdapter,
  value: number,
) => string;
type CombinedCallable = (
  this: StandardMethodDecoratorAdapter,
  value: string,
) => string;

function inputOnly(
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorAdapter, OriginalCallable>,
): InputOnlyCallable {
  return function (this: StandardMethodDecoratorAdapter, value: string): number {
    return original.call(this, Number(value));
  };
}

function outputOnly(
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorAdapter, OriginalCallable>,
): OutputOnlyCallable {
  return function (this: StandardMethodDecoratorAdapter, value: number): string {
    const result = original.call(this, value);
    return `${String(context.name)}:${result}`;
  };
}

function combined(
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorAdapter, OriginalCallable>,
): CombinedCallable {
  return function (this: StandardMethodDecoratorAdapter, value: string): string {
    const result = original.call(this, Number(value) + 1);
    return `${String(context.name)}:${result}`;
  };
}

export class StandardMethodDecoratorAdapter {
  constructor(readonly multiplier: number) {}

  @inputOnly
  inputOnly(value: number): number {
    return value * this.multiplier;
  }

  @outputOnly
  outputOnly(value: number): number {
    return value * this.multiplier;
  }

  @combined
  combined(value: number): number {
    return value * this.multiplier;
  }
}

const instance = new StandardMethodDecoratorAdapter(3);

export const inputResult: number = instance.inputOnly("4");
export const outputResult: string = instance.outputOnly(4);
export const inputOnlyCallable: InputOnlyCallable = instance.inputOnly;
export const outputOnlyCallable: OutputOnlyCallable = instance.outputOnly;
export const combinedCallable: CombinedCallable = instance.combined;
export const combinedResult: string = combinedCallable.call(
  new StandardMethodDecoratorAdapter(4),
  "6",
);

if (false) {
  instance.inputOnly(4);
  const outputOnlyLegacyResult: number = instance.outputOnly(4);
  instance.combined(6);
}

export default function standardMethodDecoratorAdapter(): string {
  return [inputResult, outputResult, combinedResult].join("|");
}
