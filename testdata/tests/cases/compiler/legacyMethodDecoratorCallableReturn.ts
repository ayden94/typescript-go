// @target: es2022
// @strict: true
// @experimentalDecorators: true
// @declaration: true
// @emitDeclarationOnly: true

type OriginalCallable = (value: number) => number;
type ReplacementCallable = (value: string) => boolean;

function legacyCallableDecorator(
  target: LegacyMethodDecoratorCallableReturn,
  propertyKey: string,
  descriptor: TypedPropertyDescriptor<OriginalCallable>,
): ReplacementCallable {
  return (value) => value.length > 0;
}

export class LegacyMethodDecoratorCallableReturn {
  @legacyCallableDecorator
  method(value: number): number {
    return value;
  }
}

const instance = new LegacyMethodDecoratorCallableReturn();

export const legacyCallable = instance.method;
export const legacyResult: number = legacyCallable(1);
