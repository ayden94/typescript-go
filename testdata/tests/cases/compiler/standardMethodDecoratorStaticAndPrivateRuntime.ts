// @target: es2022
// @module: esnext
// @strict: true
// @declaration: true

interface InstanceReceiver {
  readonly instanceReceiver: "instance";
  readonly instanceMultiplier: number;
}

type InstanceOriginal<This extends InstanceReceiver> = (
  this: This,
  value: number,
) => number;
type InstanceReplacement<This extends InstanceReceiver> = (
  this: This,
  value: string,
) => string;

type StaticOriginal = (
  this: typeof StandardMethodDecoratorStaticAndPrivateRuntime,
  value: number,
) => number;
type StaticInner = (
  this: typeof StandardMethodDecoratorStaticAndPrivateRuntime,
  value: string,
) => string;
type StaticOuter = (
  this: typeof StandardMethodDecoratorStaticAndPrivateRuntime,
  value: boolean,
) => string;

function instanceReplacement<This extends InstanceReceiver>(
  original: InstanceOriginal<This>,
  context: ClassMethodDecoratorContext<This, InstanceOriginal<This>>,
): InstanceReplacement<This> {
  return function (this: This, value: string): string {
    return `${String(context.name)}:${context.static}:${context.private}:${this.instanceReceiver}:${original.call(this, Number(value))}`;
  };
}

function staticInner(
  original: StaticOriginal,
  context: ClassMethodDecoratorContext<
    typeof StandardMethodDecoratorStaticAndPrivateRuntime,
    StaticOriginal
  >,
): StaticInner {
  return function (
    this: typeof StandardMethodDecoratorStaticAndPrivateRuntime,
    value: string,
  ): string {
    return `staticInner:${String(context.name)}:${context.static}:${context.private}:${this.staticReceiver}:${original.call(this, Number(value))}`;
  };
}

function staticOuter(
  original: StaticInner,
  context: ClassMethodDecoratorContext<
    typeof StandardMethodDecoratorStaticAndPrivateRuntime,
    StaticInner
  >,
): StaticOuter {
  return function (
    this: typeof StandardMethodDecoratorStaticAndPrivateRuntime,
    value: boolean,
  ): string {
    return `staticOuter:${String(context.name)}:${context.static}:${context.private}:${this.staticReceiver}:${original.call(this, value ? "5" : "0")}`;
  };
}

export class StandardMethodDecoratorStaticAndPrivateRuntime {
  static readonly staticReceiver = "constructor";
  static readonly staticMultiplier = 2;

  readonly instanceReceiver = "instance";
  readonly instanceMultiplier = 2;

  @staticOuter
  @staticInner
  static staticMethod(value: number): number {
    return value * this.staticMultiplier;
  }

  @staticInner
  protected static protectedStaticMethod(value: number): number {
    return value * this.staticMultiplier;
  }

  @staticInner
  private static typeScriptPrivateStaticMethod(value: number): number {
    return value * this.staticMultiplier;
  }

  @staticInner
  static #hashPrivateStaticMethod(value: number): number {
    return value * this.staticMultiplier;
  }

  @instanceReplacement
  protected protectedMethod(value: number): number {
    return value * this.instanceMultiplier;
  }

  @instanceReplacement
  private typeScriptPrivateMethod(value: number): number {
    return value * this.instanceMultiplier;
  }

  @instanceReplacement
  #hashPrivateMethod(value: number): number {
    return value * this.instanceMultiplier;
  }

  probeTypeScriptPrivate(): string {
    const result: string = this.typeScriptPrivateMethod("3");
    return result;
  }

  probeHashPrivate(): string {
    const result: string = this.#hashPrivateMethod("4");
    return result;
  }

  static probeTypeScriptPrivateStatic(): string {
    const result: string = this.typeScriptPrivateStaticMethod("7");
    return result;
  }

  static probeHashPrivateStatic(): string {
    const result: string = this.#hashPrivateStaticMethod("8");
    return result;
  }
}

export class ProtectedMethodProbe extends StandardMethodDecoratorStaticAndPrivateRuntime {
  static probeProtectedStatic(): string {
    const result: string = this.protectedStaticMethod("6");
    return result;
  }

  probeProtected(): string {
    const result: string = this.protectedMethod("2");
    return result;
  }
}

const protectedProbe = new ProtectedMethodProbe();
const privateProbe = new StandardMethodDecoratorStaticAndPrivateRuntime();

export const staticResult: string =
  StandardMethodDecoratorStaticAndPrivateRuntime.staticMethod(true);
export const protectedResult: string = protectedProbe.probeProtected();
export const typeScriptPrivateResult: string = privateProbe.probeTypeScriptPrivate();
export const hashPrivateResult: string = privateProbe.probeHashPrivate();
const protectedStaticResult: string = ProtectedMethodProbe.probeProtectedStatic();
const typeScriptPrivateStaticResult: string =
  StandardMethodDecoratorStaticAndPrivateRuntime.probeTypeScriptPrivateStatic();
const hashPrivateStaticResult: string =
  StandardMethodDecoratorStaticAndPrivateRuntime.probeHashPrivateStatic();

export default function standardMethodDecoratorStaticAndPrivateRuntime(): string {
  return [
    staticResult,
    protectedResult,
    typeScriptPrivateResult,
    hashPrivateResult,
    protectedStaticResult,
    typeScriptPrivateStaticResult,
    hashPrivateStaticResult,
  ].join("|");
}
