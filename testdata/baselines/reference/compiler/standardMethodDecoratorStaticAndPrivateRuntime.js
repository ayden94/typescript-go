//// [tests/cases/compiler/standardMethodDecoratorStaticAndPrivateRuntime.ts] ////

//// [standardMethodDecoratorStaticAndPrivateRuntime.ts]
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


//// [standardMethodDecoratorStaticAndPrivateRuntime.js]
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
function instanceReplacement(original, context) {
    return function (value) {
        return `${String(context.name)}:${context.static}:${context.private}:${this.instanceReceiver}:${original.call(this, Number(value))}`;
    };
}
function staticInner(original, context) {
    return function (value) {
        return `staticInner:${String(context.name)}:${context.static}:${context.private}:${this.staticReceiver}:${original.call(this, Number(value))}`;
    };
}
function staticOuter(original, context) {
    return function (value) {
        return `staticOuter:${String(context.name)}:${context.static}:${context.private}:${this.staticReceiver}:${original.call(this, value ? "5" : "0")}`;
    };
}
let StandardMethodDecoratorStaticAndPrivateRuntime = (() => {
    let _staticExtraInitializers = [];
    let _instanceExtraInitializers = [];
    let _static_staticMethod_decorators;
    let _static_protectedStaticMethod_decorators;
    let _static_typeScriptPrivateStaticMethod_decorators;
    let _static_private_hashPrivateStaticMethod_decorators;
    let _static_private_hashPrivateStaticMethod_descriptor;
    let _protectedMethod_decorators;
    let _typeScriptPrivateMethod_decorators;
    let _private_hashPrivateMethod_decorators;
    let _private_hashPrivateMethod_descriptor;
    return class StandardMethodDecoratorStaticAndPrivateRuntime {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _static_staticMethod_decorators = [staticOuter, staticInner];
            _static_protectedStaticMethod_decorators = [staticInner];
            _static_typeScriptPrivateStaticMethod_decorators = [staticInner];
            _static_private_hashPrivateStaticMethod_decorators = [staticInner];
            _protectedMethod_decorators = [instanceReplacement];
            _typeScriptPrivateMethod_decorators = [instanceReplacement];
            _private_hashPrivateMethod_decorators = [instanceReplacement];
            __esDecorate(this, null, _static_staticMethod_decorators, { kind: "method", name: "staticMethod", static: true, private: false, access: { has: obj => "staticMethod" in obj, get: obj => obj.staticMethod }, metadata: _metadata }, null, _staticExtraInitializers);
            __esDecorate(this, null, _static_protectedStaticMethod_decorators, { kind: "method", name: "protectedStaticMethod", static: true, private: false, access: { has: obj => "protectedStaticMethod" in obj, get: obj => obj.protectedStaticMethod }, metadata: _metadata }, null, _staticExtraInitializers);
            __esDecorate(this, null, _static_typeScriptPrivateStaticMethod_decorators, { kind: "method", name: "typeScriptPrivateStaticMethod", static: true, private: false, access: { has: obj => "typeScriptPrivateStaticMethod" in obj, get: obj => obj.typeScriptPrivateStaticMethod }, metadata: _metadata }, null, _staticExtraInitializers);
            __esDecorate(this, _static_private_hashPrivateStaticMethod_descriptor = { value: __setFunctionName(function (value) {
                    return value * this.staticMultiplier;
                }, "#hashPrivateStaticMethod") }, _static_private_hashPrivateStaticMethod_decorators, { kind: "method", name: "#hashPrivateStaticMethod", static: true, private: true, access: { has: obj => #hashPrivateStaticMethod in obj, get: obj => obj.#hashPrivateStaticMethod }, metadata: _metadata }, null, _staticExtraInitializers);
            __esDecorate(this, null, _protectedMethod_decorators, { kind: "method", name: "protectedMethod", static: false, private: false, access: { has: obj => "protectedMethod" in obj, get: obj => obj.protectedMethod }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _typeScriptPrivateMethod_decorators, { kind: "method", name: "typeScriptPrivateMethod", static: false, private: false, access: { has: obj => "typeScriptPrivateMethod" in obj, get: obj => obj.typeScriptPrivateMethod }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, _private_hashPrivateMethod_descriptor = { value: __setFunctionName(function (value) {
                    return value * this.instanceMultiplier;
                }, "#hashPrivateMethod") }, _private_hashPrivateMethod_decorators, { kind: "method", name: "#hashPrivateMethod", static: false, private: true, access: { has: obj => #hashPrivateMethod in obj, get: obj => obj.#hashPrivateMethod }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        static staticReceiver = (__runInitializers(this, _staticExtraInitializers), "constructor");
        static staticMultiplier = 2;
        instanceReceiver = (__runInitializers(this, _instanceExtraInitializers), "instance");
        instanceMultiplier = 2;
        static staticMethod(value) {
            return value * this.staticMultiplier;
        }
        static protectedStaticMethod(value) {
            return value * this.staticMultiplier;
        }
        static typeScriptPrivateStaticMethod(value) {
            return value * this.staticMultiplier;
        }
        static get #hashPrivateStaticMethod() { return _static_private_hashPrivateStaticMethod_descriptor.value; }
        protectedMethod(value) {
            return value * this.instanceMultiplier;
        }
        typeScriptPrivateMethod(value) {
            return value * this.instanceMultiplier;
        }
        get #hashPrivateMethod() { return _private_hashPrivateMethod_descriptor.value; }
        probeTypeScriptPrivate() {
            const result = this.typeScriptPrivateMethod("3");
            return result;
        }
        probeHashPrivate() {
            const result = this.#hashPrivateMethod("4");
            return result;
        }
        static probeTypeScriptPrivateStatic() {
            const result = this.typeScriptPrivateStaticMethod("7");
            return result;
        }
        static probeHashPrivateStatic() {
            const result = this.#hashPrivateStaticMethod("8");
            return result;
        }
    };
})();
export { StandardMethodDecoratorStaticAndPrivateRuntime };
export class ProtectedMethodProbe extends StandardMethodDecoratorStaticAndPrivateRuntime {
    static probeProtectedStatic() {
        const result = this.protectedStaticMethod("6");
        return result;
    }
    probeProtected() {
        const result = this.protectedMethod("2");
        return result;
    }
}
const protectedProbe = new ProtectedMethodProbe();
const privateProbe = new StandardMethodDecoratorStaticAndPrivateRuntime();
export const staticResult = StandardMethodDecoratorStaticAndPrivateRuntime.staticMethod(true);
export const protectedResult = protectedProbe.probeProtected();
export const typeScriptPrivateResult = privateProbe.probeTypeScriptPrivate();
export const hashPrivateResult = privateProbe.probeHashPrivate();
const protectedStaticResult = ProtectedMethodProbe.probeProtectedStatic();
const typeScriptPrivateStaticResult = StandardMethodDecoratorStaticAndPrivateRuntime.probeTypeScriptPrivateStatic();
const hashPrivateStaticResult = StandardMethodDecoratorStaticAndPrivateRuntime.probeHashPrivateStatic();
export default function standardMethodDecoratorStaticAndPrivateRuntime() {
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


//// [standardMethodDecoratorStaticAndPrivateRuntime.d.ts]
export declare class StandardMethodDecoratorStaticAndPrivateRuntime {
    #private;
    static readonly staticReceiver = "constructor";
    static readonly staticMultiplier = 2;
    readonly instanceReceiver = "instance";
    readonly instanceMultiplier = 2;
    static staticMethod(this: typeof StandardMethodDecoratorStaticAndPrivateRuntime, value: boolean): string;
    protected static protectedStaticMethod(this: typeof StandardMethodDecoratorStaticAndPrivateRuntime, value: string): string;
    private static typeScriptPrivateStaticMethod;
    protected protectedMethod(this: StandardMethodDecoratorStaticAndPrivateRuntime, value: string): string;
    private typeScriptPrivateMethod;
    probeTypeScriptPrivate(): string;
    probeHashPrivate(): string;
    static probeTypeScriptPrivateStatic(): string;
    static probeHashPrivateStatic(): string;
}
export declare class ProtectedMethodProbe extends StandardMethodDecoratorStaticAndPrivateRuntime {
    static probeProtectedStatic(): string;
    probeProtected(): string;
}
export declare const staticResult: string;
export declare const protectedResult: string;
export declare const typeScriptPrivateResult: string;
export declare const hashPrivateResult: string;
export default function standardMethodDecoratorStaticAndPrivateRuntime(): string;
