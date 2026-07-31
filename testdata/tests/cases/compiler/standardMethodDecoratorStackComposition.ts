// @target: es2022
// @strict: true
// @declaration: true
// @emitDeclarationOnly: true

type OriginalCallable = (value: number) => number;
type InnerCallable = (value: string) => boolean;
type OuterCallable = (value: Date) => "outer";
type OptionalCallable = (value?: string) => number;
type NumberCallable = () => number;
type SingletonCallable = () => 1;
type ExplicitThisOriginal = (
  this: StandardMethodDecoratorStackComposition,
  value: number,
) => number;
type ExplicitThisInner = (
  this: StandardMethodDecoratorStackComposition,
  value: string,
) => boolean;
type ExplicitThisOuter = (
  this: StandardMethodDecoratorStackComposition,
  value: Date,
) => "explicit";

function innerCallableDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): InnerCallable {
  return (value) => value.length > 0;
}

function outerCallableDecorator<This>(
  value: InnerCallable,
  context: ClassMethodDecoratorContext<This, InnerCallable>,
): OuterCallable {
  return () => "outer";
}

function voidOuterDecorator<This>(
  value: InnerCallable,
  context: ClassMethodDecoratorContext<This, InnerCallable>,
): void {
}

function undefinedInnerDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): undefined {
  return undefined;
}

function optionalOuterDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): OptionalCallable {
  return (value) => value?.length ?? 0;
}

function strictInnerDecorator<This>(
  value: NumberCallable,
  context: ClassMethodDecoratorContext<This, NumberCallable>,
): SingletonCallable {
  return () => 1;
}

function voidStrictOuterDecorator<This>(
  value: SingletonCallable,
  context: ClassMethodDecoratorContext<This, SingletonCallable>,
): void {
}

function explicitThisInnerDecorator(
  value: ExplicitThisOriginal,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorStackComposition, ExplicitThisOriginal>,
): ExplicitThisInner {
  return function (this: StandardMethodDecoratorStackComposition, value: string): boolean {
    return this.marker === "explicit" && value.length > 0;
  };
}

function explicitThisOuterDecorator(
  value: ExplicitThisInner,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorStackComposition, ExplicitThisInner>,
): ExplicitThisOuter {
  return function (this: StandardMethodDecoratorStackComposition, value: Date): "explicit" {
    return this.marker;
  };
}

export class StandardMethodDecoratorStackComposition {
  readonly marker: "explicit" = "explicit";

  @outerCallableDecorator
  @innerCallableDecorator
  composed(value: number): number {
    return value;
  }

  @voidOuterDecorator
  @innerCallableDecorator
  voidPreservesInner(value: number): number {
    return value;
  }

  @optionalOuterDecorator
  @undefinedInnerDecorator
  optionalParameter(value: number): number {
    return value;
  }

  @voidStrictOuterDecorator
  @strictInnerDecorator
  strictSubtype(): number {
    return 0;
  }

  @explicitThisOuterDecorator
  @explicitThisInnerDecorator
  explicitThis(this: StandardMethodDecoratorStackComposition, value: number): number {
    return value;
  }
}

const instance = new StandardMethodDecoratorStackComposition();

export const composedDirect: "outer" = instance.composed(new Date());
export const voidPreservesInnerDirect: boolean = instance.voidPreservesInner("value");
export const optionalParameterWithoutArgument: number = instance.optionalParameter();
export const optionalParameterWithArgument: number = instance.optionalParameter("value");
export const strictSubtypeDirect: 1 = instance.strictSubtype();
export const explicitThisDirect: "explicit" = instance.explicitThis(new Date());

export const composedCallable: OuterCallable = instance.composed;
export const voidPreservesInnerCallable: InnerCallable = instance.voidPreservesInner;
export const optionalParameterCallable: OptionalCallable = instance.optionalParameter;
export const strictSubtypeCallable: SingletonCallable = instance.strictSubtype;
export const explicitThisCallable: ExplicitThisOuter = instance.explicitThis;
export const extractedExplicitThisCall: "explicit" = explicitThisCallable.call(instance, new Date());
