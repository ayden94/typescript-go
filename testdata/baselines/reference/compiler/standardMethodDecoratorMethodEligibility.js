//// [tests/cases/compiler/standardMethodDecoratorMethodEligibility.ts] ////

//// [standardMethodDecoratorMethodEligibility.ts]
type OriginalCallable = (value: number) => number;
type ReplacementCallable = (value: string) => boolean;
type FinalCallable = (value: Date) => "final";

interface OriginalOverloads {
  (value: number): number;
  (value: string): string;
}

declare function replacementDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementCallable;

declare function overloadReplacementDecorator<This>(
  value: OriginalOverloads,
  context: ClassMethodDecoratorContext<This, OriginalOverloads>,
): ReplacementCallable;

declare function finalDecorator<This>(
  value: ReplacementCallable,
  context: ClassMethodDecoratorContext<This, ReplacementCallable>,
): FinalCallable;

declare function stockClassDecorator<
  Value extends abstract new (...args: never[]) => object,
>(value: Value, context: ClassDecoratorContext<Value>): void;

declare function stockFieldDecorator<This>(
  value: undefined,
  context: ClassFieldDecoratorContext<This, number>,
): (this: This, initialValue: number) => number;

declare function stockAccessorDecorator<This>(
  value: ClassAccessorDecoratorTarget<This, number>,
  context: ClassAccessorDecoratorContext<This, number>,
): ClassAccessorDecoratorResult<This, number>;

export class EligibleMethodForms {
  @replacementDecorator
  instanceMethod(value: number): number {
    return value;
  }

  @replacementDecorator
  static staticMethod(value: number): number {
    return value;
  }

  @replacementDecorator
  protected protectedMethod(value: number): number {
    return value;
  }

  @replacementDecorator
  private privateMethod(value: number): number {
    return value;
  }

  @replacementDecorator
  #privateMethod(value: number): number {
    return value;
  }

  callPrivate(value: string): boolean {
    return this.privateMethod(value);
  }

  callHashPrivate(value: string): boolean {
    return this.#privateMethod(value);
  }
}

export class ProtectedMethodEligibilityProbe extends EligibleMethodForms {
  callProtected(value: string): boolean {
    return this.protectedMethod(value);
  }
}

export abstract class AbstractMethodIneligibility {
  @replacementDecorator
  abstract abstractMethod(value: number): number;
}

export declare class AmbientMethodIneligibility {
  @replacementDecorator
  ambientMethod(value: number): number;
}

export class BodylessMethodIneligibility {
  @replacementDecorator
  bodylessMethod(value: number): number;
}

export class OverloadEligibility {
  @overloadReplacementDecorator
  overloadedMethod(value: number): number;
  overloadedMethod(value: string): string;
  @finalDecorator
  @overloadReplacementDecorator
  overloadedMethod(value: number | string): number | string {
    return value;
  }
}

@stockClassDecorator
export class StockNonMethodDecorators {
  @stockFieldDecorator
  field = 1;

  @stockAccessorDecorator
  accessor accessorValue = 1;
}

const eligibleInstance = new EligibleMethodForms();
const protectedInstance = new ProtectedMethodEligibilityProbe();
declare const abstractInstance: AbstractMethodIneligibility;
declare const ambientInstance: AmbientMethodIneligibility;
declare const bodylessInstance: BodylessMethodIneligibility;
const overloadInstance = new OverloadEligibility();
const stockInstance = new StockNonMethodDecorators();

export const instanceCallable: ReplacementCallable = eligibleInstance.instanceMethod;
export const staticCallable: ReplacementCallable = EligibleMethodForms.staticMethod;
export const instanceResult: boolean = eligibleInstance.instanceMethod("instance");
export const staticResult: boolean = EligibleMethodForms.staticMethod("static");
export const protectedResult: boolean = protectedInstance.callProtected("protected");
export const privateResult: boolean = eligibleInstance.callPrivate("private");
export const hashPrivateResult: boolean = eligibleInstance.callHashPrivate("#private");
export const abstractCallable: OriginalCallable = abstractInstance.abstractMethod;
export const ambientCallable: OriginalCallable = ambientInstance.ambientMethod;
export const bodylessCallable: OriginalCallable = bodylessInstance.bodylessMethod;
export const overloadCallable: FinalCallable = overloadInstance.overloadedMethod;
export const overloadResult: "final" = overloadInstance.overloadedMethod(new Date());
export const stockField: number = stockInstance.field;
export const stockAccessor: number = stockInstance.accessorValue;




//// [standardMethodDecoratorMethodEligibility.d.ts]
type OriginalCallable = (value: number) => number;
type ReplacementCallable = (value: string) => boolean;
type FinalCallable = (value: Date) => "final";
export declare class EligibleMethodForms {
    #private;
    instanceMethod(value: string): boolean;
    static staticMethod(value: string): boolean;
    protected protectedMethod(value: string): boolean;
    private privateMethod;
    callPrivate(value: string): boolean;
    callHashPrivate(value: string): boolean;
}
export declare class ProtectedMethodEligibilityProbe extends EligibleMethodForms {
    callProtected(value: string): boolean;
}
export declare abstract class AbstractMethodIneligibility {
    abstract abstractMethod(value: number): number;
}
export declare class AmbientMethodIneligibility {
    ambientMethod(value: number): number;
}
export declare class BodylessMethodIneligibility {
    bodylessMethod(value: number): number;
}
export declare class OverloadEligibility {
    overloadedMethod(value: Date): "final";
}
export declare class StockNonMethodDecorators {
    field: number;
    accessor accessorValue: number;
}
export declare const instanceCallable: ReplacementCallable;
export declare const staticCallable: ReplacementCallable;
export declare const instanceResult: boolean;
export declare const staticResult: boolean;
export declare const protectedResult: boolean;
export declare const privateResult: boolean;
export declare const hashPrivateResult: boolean;
export declare const abstractCallable: OriginalCallable;
export declare const ambientCallable: OriginalCallable;
export declare const bodylessCallable: OriginalCallable;
export declare const overloadCallable: FinalCallable;
export declare const overloadResult: "final";
export declare const stockField: number;
export declare const stockAccessor: number;
export {};
