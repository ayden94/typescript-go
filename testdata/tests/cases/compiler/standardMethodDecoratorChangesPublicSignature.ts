// @target: es2022
// @strict: true
// @declaration: true
// @emitDeclarationOnly: true

type OriginalCallable = (value: number) => number;

export class StandardMethodDecoratorChangesPublicSignature {
  @standardMethodDecorator
  method(value: number): number {
    return value;
  }

  @strictSubtypeMethodDecorator
  strictSubtypeMethod(): number {
    return 0;
  }

  @optionalParameterMethodDecorator
  optionalParameterMethod(): number {
    return 0;
  }
}

function standardMethodDecorator(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorChangesPublicSignature, OriginalCallable>,
): (value: string) => boolean {
  return (value) => value.length > 0;
}

function strictSubtypeMethodDecorator(
  value: () => number,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorChangesPublicSignature, () => number>,
): () => 1 {
  return () => 1;
}

function optionalParameterMethodDecorator(
  value: () => number,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorChangesPublicSignature, () => number>,
): (value?: string) => number {
  return (value) => value?.length ?? 0;
}

const instance = new StandardMethodDecoratorChangesPublicSignature();

const stringCall: boolean = instance.method("value");
instance.method(1);

const strictSubtypeCall: 1 = instance.strictSubtypeMethod();
const optionalParameterCall: number = instance.optionalParameterMethod("value");

export const publicCallable = instance.method;
export const strictSubtypePublicCallable = instance.strictSubtypeMethod;
export const optionalParameterPublicCallable = instance.optionalParameterMethod;
