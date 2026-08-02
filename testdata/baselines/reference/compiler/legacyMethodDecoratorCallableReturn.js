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

function legacyPreservingCallableDecorator(
  target: LegacyMethodDecoratorCallableReturn,
  propertyKey: string,
  descriptor: TypedPropertyDescriptor<OriginalCallable>,
): OriginalCallable {
  return (value) => value;
}

function legacyVoidDecorator(
  target: LegacyMethodDecoratorCallableReturn,
  propertyKey: string,
  descriptor: TypedPropertyDescriptor<OriginalCallable>,
): void {}

export class LegacyMethodDecoratorCallableReturn {
  @legacyCallableDecorator
  method(value: number): number {
    return value;
  }

  @legacyPreservingCallableDecorator
  preservingMethod(value: number): number {
    return value;
  }

  @legacyVoidDecorator
  voidMethod(value: number): number {
    return value;
  }
}

const instance = new LegacyMethodDecoratorCallableReturn();

export const legacyCallable = instance.method;
export const legacyPreservingCallable = instance.preservingMethod;
export const legacyVoidCallable = instance.voidMethod;
export const legacyResult: number = legacyCallable(1);
export const legacyPreservingResult: number = legacyPreservingCallable(1);
export const legacyVoidResult: number = legacyVoidCallable(1);




//// [legacyMethodDecoratorCallableReturn.d.ts]
export declare class LegacyMethodDecoratorCallableReturn {
    method(value: number): number;
    preservingMethod(value: number): number;
    voidMethod(value: number): number;
}
export declare const legacyCallable: (value: number) => number;
export declare const legacyPreservingCallable: (value: number) => number;
export declare const legacyVoidCallable: (value: number) => number;
export declare const legacyResult: number;
export declare const legacyPreservingResult: number;
export declare const legacyVoidResult: number;
