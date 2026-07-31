// @target: es2022
// @module: esnext
// @strict: true
// @declaration: true

export type OriginalCallable = (
  this: StandardMethodDecoratorFactory,
  value: number,
) => number;
export type InputCallable = (
  this: StandardMethodDecoratorFactory,
  value: string,
) => number;
export type OutputCallable<Prefix extends string> = (
  this: StandardMethodDecoratorFactory,
  value: number,
) => `${Prefix}:${string}:${number}`;
export type InnerCallable = (
  this: StandardMethodDecoratorFactory,
  value: boolean,
) => `${string}:${boolean}:${number}`;
export type StackedCallable<Prefix extends string> = (
  this: StandardMethodDecoratorFactory,
  value: boolean,
) => `${Prefix}:${string}:${boolean}:${number}`;
export type DateCallable = (
  this: StandardMethodDecoratorFactory,
  value: Date,
) => string;

function inputFactory(
  multiplier: number,
): (
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<
    StandardMethodDecoratorFactory,
    OriginalCallable
  >,
) => InputCallable {
  return function (
    original: OriginalCallable,
    context: ClassMethodDecoratorContext<
      StandardMethodDecoratorFactory,
      OriginalCallable
    >,
  ): InputCallable {
    return function (
      this: StandardMethodDecoratorFactory,
      value: string,
    ): number {
      return original.call(this, Number(value)) * multiplier;
    };
  };
}

function outputFactory<Prefix extends string>(
  prefix: Prefix,
): (
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<
    StandardMethodDecoratorFactory,
    OriginalCallable
  >,
) => OutputCallable<Prefix> {
  return function (
    original: OriginalCallable,
    context: ClassMethodDecoratorContext<
      StandardMethodDecoratorFactory,
      OriginalCallable
    >,
  ): OutputCallable<Prefix> {
    return function (
      this: StandardMethodDecoratorFactory,
      value: number,
    ): `${Prefix}:${string}:${number}` {
      return `${prefix}:${String(context.name)}:${original.call(this, value)}`;
    };
  };
}

function innerFactory(
  scale: number,
): (
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<
    StandardMethodDecoratorFactory,
    OriginalCallable
  >,
) => InnerCallable {
  return function (
    original: OriginalCallable,
    context: ClassMethodDecoratorContext<
      StandardMethodDecoratorFactory,
      OriginalCallable
    >,
  ): InnerCallable {
    return function (
      this: StandardMethodDecoratorFactory,
      value: boolean,
    ): `${string}:${boolean}:${number}` {
      return `${String(context.name)}:${value}:${original.call(this, value ? scale : 0)}`;
    };
  };
}

function outerFactory<Prefix extends string>(
  prefix: Prefix,
): (
  original: InnerCallable,
  context: ClassMethodDecoratorContext<
    StandardMethodDecoratorFactory,
    InnerCallable
  >,
) => StackedCallable<Prefix> {
  return function (
    original: InnerCallable,
    context: ClassMethodDecoratorContext<
      StandardMethodDecoratorFactory,
      InnerCallable
    >,
  ): StackedCallable<Prefix> {
    return function (
      this: StandardMethodDecoratorFactory,
      value: boolean,
    ): `${Prefix}:${string}:${boolean}:${number}` {
      return `${prefix}:${original.call(this, value)}`;
    };
  };
}

function dateOnlyFactory(
  prefix: string,
): (
  original: DateCallable,
  context: ClassMethodDecoratorContext<
    StandardMethodDecoratorFactory,
    DateCallable
  >,
) => DateCallable {
  return function (
    original: DateCallable,
    context: ClassMethodDecoratorContext<
      StandardMethodDecoratorFactory,
      DateCallable
    >,
  ): DateCallable {
    return function (
      this: StandardMethodDecoratorFactory,
      value: Date,
    ): string {
      return `${prefix}:${String(context.name)}:${original.call(this, value)}`;
    };
  };
}

export class StandardMethodDecoratorFactory {
  constructor(readonly multiplier: number) {}

  @inputFactory(16)
  inputChanged(value: number): number {
    return value * this.multiplier;
  }

  @outputFactory("abc")
  outputChanged(value: number): number {
    return value * this.multiplier;
  }

  @outerFactory("outer")
  @innerFactory(10)
  stacked(value: number): number {
    return (value / 10) * this.multiplier;
  }

  @outputFactory(123)
  invalidFactoryArgument(value: number): number {
    return value;
  }

  @dateOnlyFactory("application")
  invalidReturnedDecorator(value: number): number {
    return value;
  }
}

const instance = new StandardMethodDecoratorFactory(3);

export const inputResult: number = instance.inputChanged("1");
export const outputResult: OutputCallable<"abc"> = instance.outputChanged;
export const outputValue: `abc:${string}:${number}` = instance.outputChanged(4);
export const stackedResult: StackedCallable<"outer"> = instance.stacked;
export const stackedValue: `outer:${string}:${boolean}:${number}` = instance.stacked(
  true,
);
export const inputCallable: InputCallable = instance.inputChanged;
export const outputCallable: OutputCallable<"abc"> = instance.outputChanged;
export const stackedCallable: StackedCallable<"outer"> = instance.stacked;
export const extractedStackedValue: `outer:${string}:${boolean}:${number}` =
  stackedCallable.call(new StandardMethodDecoratorFactory(4), true);

if (false) {
  instance.inputChanged(1);
  const outputChangedLegacyResult: number = instance.outputChanged(4);
  instance.stacked(10);
}

export default function standardMethodDecoratorFactory(): string {
  return [inputResult, outputValue, stackedValue, extractedStackedValue].join("|");
}
