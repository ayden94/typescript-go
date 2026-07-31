//// [tests/cases/compiler/standardMethodDecoratorAdapter.ts] ////

//// [standardMethodDecoratorAdapter.ts]
type OriginalCallable = (
  this: StandardMethodDecoratorAdapter,
  value: number,
) => number;
type InputOnlyCallable = (
  this: StandardMethodDecoratorAdapter,
  value: string,
) => number;
type OutputOnlyCallable = (
  this: StandardMethodDecoratorAdapter,
  value: number,
) => string;
type CombinedCallable = (
  this: StandardMethodDecoratorAdapter,
  value: string,
) => string;

function inputOnly(
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorAdapter, OriginalCallable>,
): InputOnlyCallable {
  return function (this: StandardMethodDecoratorAdapter, value: string): number {
    return original.call(this, Number(value));
  };
}

function outputOnly(
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorAdapter, OriginalCallable>,
): OutputOnlyCallable {
  return function (this: StandardMethodDecoratorAdapter, value: number): string {
    const result = original.call(this, value);
    return `${String(context.name)}:${result}`;
  };
}

function combined(
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorAdapter, OriginalCallable>,
): CombinedCallable {
  return function (this: StandardMethodDecoratorAdapter, value: string): string {
    const result = original.call(this, Number(value) + 1);
    return `${String(context.name)}:${result}`;
  };
}

export class StandardMethodDecoratorAdapter {
  constructor(readonly multiplier: number) {}

  @inputOnly
  inputOnly(value: number): number {
    return value * this.multiplier;
  }

  @outputOnly
  outputOnly(value: number): number {
    return value * this.multiplier;
  }

  @combined
  combined(value: number): number {
    return value * this.multiplier;
  }
}

const instance = new StandardMethodDecoratorAdapter(3);

export const inputResult: number = instance.inputOnly("4");
export const outputResult: string = instance.outputOnly(4);
export const inputOnlyCallable: InputOnlyCallable = instance.inputOnly;
export const outputOnlyCallable: OutputOnlyCallable = instance.outputOnly;
export const combinedCallable: CombinedCallable = instance.combined;
export const combinedResult: string = combinedCallable.call(
  new StandardMethodDecoratorAdapter(4),
  "6",
);

if (false) {
  instance.inputOnly(4);
  const outputOnlyLegacyResult: number = instance.outputOnly(4);
  instance.combined(6);
}

export default function standardMethodDecoratorAdapter(): string {
  return [inputResult, outputResult, combinedResult].join("|");
}


//// [standardMethodDecoratorAdapter.js]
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
function inputOnly(original, context) {
    return function (value) {
        return original.call(this, Number(value));
    };
}
function outputOnly(original, context) {
    return function (value) {
        const result = original.call(this, value);
        return `${String(context.name)}:${result}`;
    };
}
function combined(original, context) {
    return function (value) {
        const result = original.call(this, Number(value) + 1);
        return `${String(context.name)}:${result}`;
    };
}
let StandardMethodDecoratorAdapter = (() => {
    let _instanceExtraInitializers = [];
    let _inputOnly_decorators;
    let _outputOnly_decorators;
    let _combined_decorators;
    return class StandardMethodDecoratorAdapter {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _inputOnly_decorators = [inputOnly];
            _outputOnly_decorators = [outputOnly];
            _combined_decorators = [combined];
            __esDecorate(this, null, _inputOnly_decorators, { kind: "method", name: "inputOnly", static: false, private: false, access: { has: obj => "inputOnly" in obj, get: obj => obj.inputOnly }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _outputOnly_decorators, { kind: "method", name: "outputOnly", static: false, private: false, access: { has: obj => "outputOnly" in obj, get: obj => obj.outputOnly }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _combined_decorators, { kind: "method", name: "combined", static: false, private: false, access: { has: obj => "combined" in obj, get: obj => obj.combined }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        multiplier = __runInitializers(this, _instanceExtraInitializers);
        constructor(multiplier) {
            this.multiplier = multiplier;
        }
        inputOnly(value) {
            return value * this.multiplier;
        }
        outputOnly(value) {
            return value * this.multiplier;
        }
        combined(value) {
            return value * this.multiplier;
        }
    };
})();
export { StandardMethodDecoratorAdapter };
const instance = new StandardMethodDecoratorAdapter(3);
export const inputResult = instance.inputOnly("4");
export const outputResult = instance.outputOnly(4);
export const inputOnlyCallable = instance.inputOnly;
export const outputOnlyCallable = instance.outputOnly;
export const combinedCallable = instance.combined;
export const combinedResult = combinedCallable.call(new StandardMethodDecoratorAdapter(4), "6");
if (false) {
    instance.inputOnly(4);
    const outputOnlyLegacyResult = instance.outputOnly(4);
    instance.combined(6);
}
export default function standardMethodDecoratorAdapter() {
    return [inputResult, outputResult, combinedResult].join("|");
}


//// [standardMethodDecoratorAdapter.d.ts]
type InputOnlyCallable = (this: StandardMethodDecoratorAdapter, value: string) => number;
type OutputOnlyCallable = (this: StandardMethodDecoratorAdapter, value: number) => string;
type CombinedCallable = (this: StandardMethodDecoratorAdapter, value: string) => string;
export declare class StandardMethodDecoratorAdapter {
    readonly multiplier: number;
    constructor(multiplier: number);
    inputOnly(this: StandardMethodDecoratorAdapter, value: string): number;
    outputOnly(this: StandardMethodDecoratorAdapter, value: number): string;
    combined(this: StandardMethodDecoratorAdapter, value: string): string;
}
export declare const inputResult: number;
export declare const outputResult: string;
export declare const inputOnlyCallable: InputOnlyCallable;
export declare const outputOnlyCallable: OutputOnlyCallable;
export declare const combinedCallable: CombinedCallable;
export declare const combinedResult: string;
export default function standardMethodDecoratorAdapter(): string;
export {};
