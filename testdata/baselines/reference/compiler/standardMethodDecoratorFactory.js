//// [tests/cases/compiler/standardMethodDecoratorFactory.ts] ////

//// [standardMethodDecoratorFactory.ts]
export type OriginalCallable = (
  this: StandardMethodDecoratorFactory,
  value: number,
) => number;
export type InputCallable = (
  this: StandardMethodDecoratorFactory,
  value: string,
) => number;
export type OutputCallable<Prefix extends string> = (
  this: StandardMethodDecoratorFactory,
  value: number,
) => `${Prefix}:${string}:${number}`;
export type InnerCallable = (
  this: StandardMethodDecoratorFactory,
  value: boolean,
) => `${string}:${boolean}:${number}`;
export type StackedCallable<Prefix extends string> = (
  this: StandardMethodDecoratorFactory,
  value: boolean,
) => `${Prefix}:${string}:${boolean}:${number}`;
export type DateCallable = (
  this: StandardMethodDecoratorFactory,
  value: Date,
) => string;

function inputFactory(
  multiplier: number,
): (
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<
    StandardMethodDecoratorFactory,
    OriginalCallable
  >,
) => InputCallable {
  return function (
    original: OriginalCallable,
    context: ClassMethodDecoratorContext<
      StandardMethodDecoratorFactory,
      OriginalCallable
    >,
  ): InputCallable {
    return function (
      this: StandardMethodDecoratorFactory,
      value: string,
    ): number {
      return original.call(this, Number(value)) * multiplier;
    };
  };
}

function outputFactory<Prefix extends string>(
  prefix: Prefix,
): (
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<
    StandardMethodDecoratorFactory,
    OriginalCallable
  >,
) => OutputCallable<Prefix> {
  return function (
    original: OriginalCallable,
    context: ClassMethodDecoratorContext<
      StandardMethodDecoratorFactory,
      OriginalCallable
    >,
  ): OutputCallable<Prefix> {
    return function (
      this: StandardMethodDecoratorFactory,
      value: number,
    ): `${Prefix}:${string}:${number}` {
      return `${prefix}:${String(context.name)}:${original.call(this, value)}`;
    };
  };
}

function innerFactory(
  scale: number,
): (
  original: OriginalCallable,
  context: ClassMethodDecoratorContext<
    StandardMethodDecoratorFactory,
    OriginalCallable
  >,
) => InnerCallable {
  return function (
    original: OriginalCallable,
    context: ClassMethodDecoratorContext<
      StandardMethodDecoratorFactory,
      OriginalCallable
    >,
  ): InnerCallable {
    return function (
      this: StandardMethodDecoratorFactory,
      value: boolean,
    ): `${string}:${boolean}:${number}` {
      return `${String(context.name)}:${value}:${original.call(this, value ? scale : 0)}`;
    };
  };
}

function outerFactory<Prefix extends string>(
  prefix: Prefix,
): (
  original: InnerCallable,
  context: ClassMethodDecoratorContext<
    StandardMethodDecoratorFactory,
    InnerCallable
  >,
) => StackedCallable<Prefix> {
  return function (
    original: InnerCallable,
    context: ClassMethodDecoratorContext<
      StandardMethodDecoratorFactory,
      InnerCallable
    >,
  ): StackedCallable<Prefix> {
    return function (
      this: StandardMethodDecoratorFactory,
      value: boolean,
    ): `${Prefix}:${string}:${boolean}:${number}` {
      return `${prefix}:${original.call(this, value)}`;
    };
  };
}

function dateOnlyFactory(
  prefix: string,
): (
  original: DateCallable,
  context: ClassMethodDecoratorContext<
    StandardMethodDecoratorFactory,
    DateCallable
  >,
) => DateCallable {
  return function (
    original: DateCallable,
    context: ClassMethodDecoratorContext<
      StandardMethodDecoratorFactory,
      DateCallable
    >,
  ): DateCallable {
    return function (
      this: StandardMethodDecoratorFactory,
      value: Date,
    ): string {
      return `${prefix}:${String(context.name)}:${original.call(this, value)}`;
    };
  };
}

export class StandardMethodDecoratorFactory {
  constructor(readonly multiplier: number) {}

  @inputFactory(16)
  inputChanged(value: number): number {
    return value * this.multiplier;
  }

  @outputFactory("abc")
  outputChanged(value: number): number {
    return value * this.multiplier;
  }

  @outerFactory("outer")
  @innerFactory(10)
  stacked(value: number): number {
    return (value / 10) * this.multiplier;
  }

  @outputFactory(123)
  invalidFactoryArgument(value: number): number {
    return value;
  }

  @dateOnlyFactory("application")
  invalidReturnedDecorator(value: number): number {
    return value;
  }
}

const instance = new StandardMethodDecoratorFactory(3);

export const inputResult: number = instance.inputChanged("1");
export const outputResult: OutputCallable<"abc"> = instance.outputChanged;
export const outputValue: `abc:${string}:${number}` = instance.outputChanged(4);
export const stackedResult: StackedCallable<"outer"> = instance.stacked;
export const stackedValue: `outer:${string}:${boolean}:${number}` = instance.stacked(
  true,
);
export const inputCallable: InputCallable = instance.inputChanged;
export const outputCallable: OutputCallable<"abc"> = instance.outputChanged;
export const stackedCallable: StackedCallable<"outer"> = instance.stacked;
export const extractedStackedValue: `outer:${string}:${boolean}:${number}` =
  stackedCallable.call(new StandardMethodDecoratorFactory(4), true);

if (false) {
  instance.inputChanged(1);
  const outputChangedLegacyResult: number = instance.outputChanged(4);
  instance.stacked(10);
}

export default function standardMethodDecoratorFactory(): string {
  return [inputResult, outputValue, stackedValue, extractedStackedValue].join("|");
}


//// [standardMethodDecoratorFactory.js]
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
function inputFactory(multiplier) {
    return function (original, context) {
        return function (value) {
            return original.call(this, Number(value)) * multiplier;
        };
    };
}
function outputFactory(prefix) {
    return function (original, context) {
        return function (value) {
            return `${prefix}:${String(context.name)}:${original.call(this, value)}`;
        };
    };
}
function innerFactory(scale) {
    return function (original, context) {
        return function (value) {
            return `${String(context.name)}:${value}:${original.call(this, value ? scale : 0)}`;
        };
    };
}
function outerFactory(prefix) {
    return function (original, context) {
        return function (value) {
            return `${prefix}:${original.call(this, value)}`;
        };
    };
}
function dateOnlyFactory(prefix) {
    return function (original, context) {
        return function (value) {
            return `${prefix}:${String(context.name)}:${original.call(this, value)}`;
        };
    };
}
let StandardMethodDecoratorFactory = (() => {
    let _instanceExtraInitializers = [];
    let _inputChanged_decorators;
    let _outputChanged_decorators;
    let _stacked_decorators;
    let _invalidFactoryArgument_decorators;
    let _invalidReturnedDecorator_decorators;
    return class StandardMethodDecoratorFactory {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _inputChanged_decorators = [inputFactory(16)];
            _outputChanged_decorators = [outputFactory("abc")];
            _stacked_decorators = [outerFactory("outer"), innerFactory(10)];
            _invalidFactoryArgument_decorators = [outputFactory(123)];
            _invalidReturnedDecorator_decorators = [dateOnlyFactory("application")];
            __esDecorate(this, null, _inputChanged_decorators, { kind: "method", name: "inputChanged", static: false, private: false, access: { has: obj => "inputChanged" in obj, get: obj => obj.inputChanged }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _outputChanged_decorators, { kind: "method", name: "outputChanged", static: false, private: false, access: { has: obj => "outputChanged" in obj, get: obj => obj.outputChanged }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _stacked_decorators, { kind: "method", name: "stacked", static: false, private: false, access: { has: obj => "stacked" in obj, get: obj => obj.stacked }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _invalidFactoryArgument_decorators, { kind: "method", name: "invalidFactoryArgument", static: false, private: false, access: { has: obj => "invalidFactoryArgument" in obj, get: obj => obj.invalidFactoryArgument }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _invalidReturnedDecorator_decorators, { kind: "method", name: "invalidReturnedDecorator", static: false, private: false, access: { has: obj => "invalidReturnedDecorator" in obj, get: obj => obj.invalidReturnedDecorator }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        multiplier = __runInitializers(this, _instanceExtraInitializers);
        constructor(multiplier) {
            this.multiplier = multiplier;
        }
        inputChanged(value) {
            return value * this.multiplier;
        }
        outputChanged(value) {
            return value * this.multiplier;
        }
        stacked(value) {
            return (value / 10) * this.multiplier;
        }
        invalidFactoryArgument(value) {
            return value;
        }
        invalidReturnedDecorator(value) {
            return value;
        }
    };
})();
export { StandardMethodDecoratorFactory };
const instance = new StandardMethodDecoratorFactory(3);
export const inputResult = instance.inputChanged("1");
export const outputResult = instance.outputChanged;
export const outputValue = instance.outputChanged(4);
export const stackedResult = instance.stacked;
export const stackedValue = instance.stacked(true);
export const inputCallable = instance.inputChanged;
export const outputCallable = instance.outputChanged;
export const stackedCallable = instance.stacked;
export const extractedStackedValue = stackedCallable.call(new StandardMethodDecoratorFactory(4), true);
if (false) {
    instance.inputChanged(1);
    const outputChangedLegacyResult = instance.outputChanged(4);
    instance.stacked(10);
}
export default function standardMethodDecoratorFactory() {
    return [inputResult, outputValue, stackedValue, extractedStackedValue].join("|");
}


//// [standardMethodDecoratorFactory.d.ts]
export type OriginalCallable = (this: StandardMethodDecoratorFactory, value: number) => number;
export type InputCallable = (this: StandardMethodDecoratorFactory, value: string) => number;
export type OutputCallable<Prefix extends string> = (this: StandardMethodDecoratorFactory, value: number) => `${Prefix}:${string}:${number}`;
export type InnerCallable = (this: StandardMethodDecoratorFactory, value: boolean) => `${string}:${boolean}:${number}`;
export type StackedCallable<Prefix extends string> = (this: StandardMethodDecoratorFactory, value: boolean) => `${Prefix}:${string}:${boolean}:${number}`;
export type DateCallable = (this: StandardMethodDecoratorFactory, value: Date) => string;
export declare class StandardMethodDecoratorFactory {
    readonly multiplier: number;
    constructor(multiplier: number);
    inputChanged(this: StandardMethodDecoratorFactory, value: string): number;
    outputChanged(this: StandardMethodDecoratorFactory, value: number): `abc:${string}:${number}`;
    stacked(this: StandardMethodDecoratorFactory, value: boolean): `outer:${string}:false:${number}` | `outer:${string}:true:${number}`;
    invalidFactoryArgument(this: StandardMethodDecoratorFactory, value: number): `${string}:${string}:${number}`;
    invalidReturnedDecorator(value: number): number;
}
export declare const inputResult: number;
export declare const outputResult: OutputCallable<"abc">;
export declare const outputValue: `abc:${string}:${number}`;
export declare const stackedResult: StackedCallable<"outer">;
export declare const stackedValue: `outer:${string}:${boolean}:${number}`;
export declare const inputCallable: InputCallable;
export declare const outputCallable: OutputCallable<"abc">;
export declare const stackedCallable: StackedCallable<"outer">;
export declare const extractedStackedValue: `outer:${string}:${boolean}:${number}`;
export default function standardMethodDecoratorFactory(): string;
