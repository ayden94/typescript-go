// @target: es2022
// @strict: true
// @declaration: true
// @emitDeclarationOnly: true

type OriginalGenericCallable = <Value>(value: Value) => Value;
type InnerGenericCallable = <Value>(value: readonly Value[]) => Value | undefined;
type ReplacementGenericCallable = <Value>(value: { readonly value: Value }) => Value;

function innerGenericDecorator<This>(
  value: OriginalGenericCallable,
  context: ClassMethodDecoratorContext<This, OriginalGenericCallable>,
): InnerGenericCallable {
  return (value) => value[0];
}

function outerGenericDecorator<This>(
  value: InnerGenericCallable,
  context: ClassMethodDecoratorContext<This, InnerGenericCallable>,
): ReplacementGenericCallable {
  return (value) => value.value;
}

export class StandardMethodDecoratorStackGeneric {
  @outerGenericDecorator
  @innerGenericDecorator
  method<Value>(value: Value): Value {
    return value;
  }
}

const instance = new StandardMethodDecoratorStackGeneric();

export const inferredString: string = instance.method({ value: "value" });
export const inferredNumber: number = instance.method({ value: 1 });
export const genericCallable = instance.method;
export const extractedInferredBoolean: boolean = genericCallable({ value: true });
