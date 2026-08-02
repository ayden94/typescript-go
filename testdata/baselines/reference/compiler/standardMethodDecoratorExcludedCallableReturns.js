//// [tests/cases/compiler/standardMethodDecoratorExcludedCallableReturns.ts] ////

//// [standardMethodDecoratorExcludedCallableReturns.ts]
type OriginalCallable = (value: number) => number;
type ReplacementCallable = (value: string) => boolean;

interface MultiCallSignatureReplacement {
  (value: string): boolean;
  (value: Date): string;
}

function replacementDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementCallable {
  return (value) => context.static || context.private || value.length > 0;
}

function unionReplacementDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementCallable | void {
  return context.name ? (value) => value.length > 0 : undefined;
}

function multiCallSignatureDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): MultiCallSignatureReplacement {
  function replacement(value: string): boolean;
  function replacement(value: Date): string;
  function replacement(value: string | Date): boolean | string {
    return typeof value === "string" ? value.length > 0 : value.toISOString();
  }
  return replacement;
}

export class StandardMethodDecoratorExcludedCallableReturns {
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
  #privateNameMethod(value: number): number {
    return value;
  }

  @unionReplacementDecorator
  unionReplacementMethod(value: number): number {
    return value;
  }

  @multiCallSignatureDecorator
  multiCallSignatureReplacementMethod(value: number): number {
    return value;
  }

  private verifyPrivateMethods(value: string): readonly [boolean, boolean, boolean, boolean] {
    const privateCallable: ReplacementCallable = this.privateMethod;
    const privateNameCallable: ReplacementCallable = this.#privateNameMethod;
    return [
      this.privateMethod(value),
      privateCallable(value),
      this.#privateNameMethod(value),
      privateNameCallable(value),
    ];
  }
}

export class ProtectedMethodProbe extends StandardMethodDecoratorExcludedCallableReturns {
  readonly protectedCallable: ReplacementCallable = this.protectedMethod;

  callProtected(value: string): boolean {
    return this.protectedMethod(value);
  }
}

export abstract class AbstractMethodExclusion {
  @replacementDecorator
  abstract abstractMethod(value: number): number;
}

export declare class AmbientMethodExclusion {
  @replacementDecorator
  ambientMethod(value: number): number;
}

export class OverloadedMethodExclusion {
  overloadedMethod(value: number): number;
  overloadedMethod(value: string): string;
  @replacementDecorator
  overloadedMethod(value: number | string): number | string {
    return value;
  }
}

const instance = new StandardMethodDecoratorExcludedCallableReturns();
const protectedProbe = new ProtectedMethodProbe();
declare const abstractInstance: AbstractMethodExclusion;
declare const ambientInstance: AmbientMethodExclusion;
const overloadedInstance = new OverloadedMethodExclusion();

export const staticCallable: ReplacementCallable = StandardMethodDecoratorExcludedCallableReturns.staticMethod;
export const unionReplacementCallable = instance.unionReplacementMethod;
export const multiCallSignatureReplacementCallable = instance.multiCallSignatureReplacementMethod;
export const abstractCallable = abstractInstance.abstractMethod;
export const ambientCallable = ambientInstance.ambientMethod;
export const overloadedCallable = overloadedInstance.overloadedMethod;

export const staticDirectResult: boolean = StandardMethodDecoratorExcludedCallableReturns.staticMethod("static");
export const staticResult: boolean = staticCallable("static");
export const protectedCallable: ReplacementCallable = protectedProbe.protectedCallable;
export const protectedDirectResult: boolean = protectedProbe.callProtected("protected");
export const protectedResult: boolean = protectedCallable("protected");
export const unionReplacementResult: number = unionReplacementCallable(1);
export const multiCallSignatureReplacementResult: number = multiCallSignatureReplacementCallable(1);
export const abstractResult: number = abstractCallable(1);
export const ambientResult: number = ambientCallable(1);
export const overloadedNumberResult: number = overloadedCallable(1);
export const overloadedStringResult: string = overloadedCallable("value");




//// [standardMethodDecoratorExcludedCallableReturns.d.ts]
type ReplacementCallable = (value: string) => boolean;
interface MultiCallSignatureReplacement {
    (value: string): boolean;
    (value: Date): string;
}
export declare class StandardMethodDecoratorExcludedCallableReturns {
    #private;
    static staticMethod(value: string): boolean;
    protected protectedMethod(value: string): boolean;
    private privateMethod;
    unionReplacementMethod: ReplacementCallable | ((value: number) => number);
    multiCallSignatureReplacementMethod: MultiCallSignatureReplacement;
    private verifyPrivateMethods;
}
export declare class ProtectedMethodProbe extends StandardMethodDecoratorExcludedCallableReturns {
    readonly protectedCallable: ReplacementCallable;
    callProtected(value: string): boolean;
}
export declare abstract class AbstractMethodExclusion {
    abstract abstractMethod(value: number): number;
}
export declare class AmbientMethodExclusion {
    ambientMethod(value: number): number;
}
export declare class OverloadedMethodExclusion {
    overloadedMethod(value: string): boolean;
}
export declare const staticCallable: ReplacementCallable;
export declare const unionReplacementCallable: ReplacementCallable | ((value: number) => number);
export declare const multiCallSignatureReplacementCallable: MultiCallSignatureReplacement;
export declare const abstractCallable: (value: number) => number;
export declare const ambientCallable: (value: number) => number;
export declare const overloadedCallable: ReplacementCallable;
export declare const staticDirectResult: boolean;
export declare const staticResult: boolean;
export declare const protectedCallable: ReplacementCallable;
export declare const protectedDirectResult: boolean;
export declare const protectedResult: boolean;
export declare const unionReplacementResult: number;
export declare const multiCallSignatureReplacementResult: number;
export declare const abstractResult: number;
export declare const ambientResult: number;
export declare const overloadedNumberResult: number;
export declare const overloadedStringResult: string;
export {};
