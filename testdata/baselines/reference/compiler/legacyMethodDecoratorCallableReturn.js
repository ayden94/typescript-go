//// [tests/cases/compiler/legacyMethodDecoratorCallableReturn.ts] ////

//// [legacyMethodDecoratorCallableReturn.ts]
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




//// [legacyMethodDecoratorCallableReturn.d.ts]
export declare class LegacyMethodDecoratorCallableReturn {
    method(value: number): number;
}
export declare const legacyCallable: (value: number) => number;
export declare const legacyResult: number;
