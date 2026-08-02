// @target: es2022
// @strict: true
// @declaration: true
// @emitDeclarationOnly: true

type OriginalGenericCallable = <Value>(value: Value) => Value;
type GenericReplacementCallable = <Value>(values: readonly Value[]) => Value | undefined;
type OriginalCallable = (value: number) => number;
type StaticReplacementCallable = (value: boolean) => "static";

declare function genericReplacementDecorator<This>(
  value: OriginalGenericCallable,
  context: ClassMethodDecoratorContext<This, OriginalGenericCallable>,
): GenericReplacementCallable;

declare function constrainedGenericResultDecorator<
  This,
  Result extends GenericReplacementCallable,
>(
  value: OriginalGenericCallable,
  context: ClassMethodDecoratorContext<This, OriginalGenericCallable>,
): Result;

declare function classConditionalDecorator<This extends GenericContainer<unknown>>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): This extends GenericContainer<infer Item> ? (value: Item) => Item : never;

declare function staticReplacementDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): StaticReplacementCallable;

export class GenericMethodForms {
  @genericReplacementDecorator
  genericMethod<Value>(value: Value): Value {
    return value;
  }

  @constrainedGenericResultDecorator
  constrainedResult<Value>(value: Value): Value {
    return value;
  }
}

export class GenericContainer<Item> {
  @classConditionalDecorator
  method(value: number): number {
    return value;
  }

  @staticReplacementDecorator
  static staticMethod(value: number): number {
    return value;
  }
}

const genericMethods = new GenericMethodForms();
const stringContainer = new GenericContainer<string>();
const dateContainer = new GenericContainer<Date>();

export const genericMethodResult: string | undefined = genericMethods.genericMethod(["value"]);
export const genericMethodCallable: GenericReplacementCallable = genericMethods.genericMethod;
export const constrainedResult: number | undefined = genericMethods.constrainedResult([1]);
export const constrainedCallable: GenericReplacementCallable = genericMethods.constrainedResult;
export const stringContainerResult: string = stringContainer.method("value");
export const stringContainerCallable: (value: string) => string = stringContainer.method;
export const dateContainerResult: Date = dateContainer.method(new Date());
export const dateContainerCallable: (value: Date) => Date = dateContainer.method;
export const staticResult: "static" = GenericContainer.staticMethod(true);
export const staticCallable: StaticReplacementCallable = GenericContainer.staticMethod;
