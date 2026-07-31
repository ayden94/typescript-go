// @target: es2022
// @lib: esnext
// @strict: true
// @declaration: true
// @emitDeclarationOnly: true
// @noImplicitOverride: true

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
