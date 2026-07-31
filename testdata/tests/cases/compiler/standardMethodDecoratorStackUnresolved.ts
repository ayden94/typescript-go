// @target: es2022
// @strict: true
// @declaration: true
// @emitDeclarationOnly: true

export type OriginalCallable = (value: number) => number;
export type IntermediateCallable = (value: string) => boolean;
export type FinalCallable = (value: Date) => "final";

function validInner<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): IntermediateCallable {
  return (value) => value.length > 0;
}

function validOuter<This>(
  value: IntermediateCallable,
  context: ClassMethodDecoratorContext<This, IntermediateCallable>,
): FinalCallable {
  return () => "final";
}

export class StandardMethodDecoratorStackUnresolved {
  @validOuter
  @unresolvedDecorator
  @validInner
  method(value: number): number {
    return value;
  }
}

const instance = new StandardMethodDecoratorStackUnresolved();

export const directFinalCall: "final" = instance.method(new Date());
export const finalCallable: FinalCallable = instance.method;
