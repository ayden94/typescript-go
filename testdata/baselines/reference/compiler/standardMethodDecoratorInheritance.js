//// [tests/cases/compiler/standardMethodDecoratorInheritance.ts] ////

//// [standardMethodDecoratorInheritance.ts]
type NumberSelfMethod<This> = (this: This, value: number) => This;
type PolymorphicStringSelfMethod<This> = <Receiver extends This>(
  this: Receiver,
  value: string,
) => Receiver;

function polymorphicThisMethodDecorator<This>(
  value: NumberSelfMethod<This>,
  context: ClassMethodDecoratorContext<This, NumberSelfMethod<This>>,
): PolymorphicStringSelfMethod<This> {
  return function <Receiver extends This>(this: Receiver, value: string): Receiver {
    return this;
  };
}

export class PolymorphicThisBase {
  @polymorphicThisMethodDecorator
  public method(this: this, value: number): this {
    return this;
  }
}

export class PolymorphicThisDerived extends PolymorphicThisBase {
  public readonly derived = true;
}

export const polymorphicBaseResult: PolymorphicThisBase = new PolymorphicThisBase().method("base");
export const polymorphicDerivedResult: PolymorphicThisDerived = new PolymorphicThisDerived().method("derived");
export const extractedPolymorphicMethod = new PolymorphicThisDerived().method;
export const extractedPolymorphicCallResult: PolymorphicThisDerived = extractedPolymorphicMethod.call(
  new PolymorphicThisDerived(),
  "call",
);

type NumberToNumber = (value: number) => number;
export type StringToBoolean = (value: string) => boolean;

function stringToBooleanMethodDecorator<This>(
  value: NumberToNumber,
  context: ClassMethodDecoratorContext<This, NumberToNumber>,
): StringToBoolean {
  return (value) => value.length > 0;
}

export interface StringToBooleanContract {
  method(value: string): boolean;
}

export class DecoratedBase implements StringToBooleanContract {
  @stringToBooleanMethodDecorator
  public method(value: number): number {
    return value;
  }
}

export class DecoratedDerived extends DecoratedBase {}

export const inheritedDecoratedMethod = new DecoratedDerived().method;
export const inheritedDecoratedResult: boolean = inheritedDecoratedMethod("inherited");
export const implementedContract: StringToBooleanContract = new DecoratedBase();
export const implementedContractResult: boolean = implementedContract.method("implemented");

export class DecoratedOverride extends DecoratedBase {
  @stringToBooleanMethodDecorator
  public override method(value: number): number {
    return value;
  }
}

export const decoratedOverride = new DecoratedOverride();
export const overrideDerivedMethod = decoratedOverride.method;
export const overrideDerivedResult: boolean = overrideDerivedMethod("derived");
export const overrideAsBase: DecoratedBase = decoratedOverride;
export const overrideBaseMethod = overrideAsBase.method;
export const overrideBaseResult: boolean = overrideBaseMethod("base");




//// [standardMethodDecoratorInheritance.d.ts]
type PolymorphicStringSelfMethod<This> = <Receiver extends This>(this: Receiver, value: string) => Receiver;
export declare class PolymorphicThisBase {
    method<Receiver extends this>(this: Receiver, value: string): Receiver;
}
export declare class PolymorphicThisDerived extends PolymorphicThisBase {
    readonly derived = true;
}
export declare const polymorphicBaseResult: PolymorphicThisBase;
export declare const polymorphicDerivedResult: PolymorphicThisDerived;
export declare const extractedPolymorphicMethod: PolymorphicStringSelfMethod<PolymorphicThisDerived>;
export declare const extractedPolymorphicCallResult: PolymorphicThisDerived;
export type StringToBoolean = (value: string) => boolean;
export interface StringToBooleanContract {
    method(value: string): boolean;
}
export declare class DecoratedBase implements StringToBooleanContract {
    method(value: string): boolean;
}
export declare class DecoratedDerived extends DecoratedBase {
}
export declare const inheritedDecoratedMethod: StringToBoolean;
export declare const inheritedDecoratedResult: boolean;
export declare const implementedContract: StringToBooleanContract;
export declare const implementedContractResult: boolean;
export declare class DecoratedOverride extends DecoratedBase {
    method(value: string): boolean;
}
export declare const decoratedOverride: DecoratedOverride;
export declare const overrideDerivedMethod: StringToBoolean;
export declare const overrideDerivedResult: boolean;
export declare const overrideAsBase: DecoratedBase;
export declare const overrideBaseMethod: StringToBoolean;
export declare const overrideBaseResult: boolean;
export {};
