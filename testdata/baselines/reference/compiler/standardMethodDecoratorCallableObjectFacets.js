//// [tests/cases/compiler/standardMethodDecoratorCallableObjectFacets.ts] ////

//// [standardMethodDecoratorCallableObjectFacets.ts]
export type TaggedIntersection = ((value: string) => boolean) & {
  readonly tag: "decorated";
};

export interface TaggedCallableObject {
  (value: Date): "object";
  readonly tag: "object";
}

export interface ConstructibleIndexedCallable {
  (value: string): boolean;
  new (value: number): Date;
  readonly [key: string]: "string" | "number";
  readonly [index: number]: "number";
}

type StringBooleanMethod = (value: string) => boolean;
type DateObjectMethod = (value: Date) => "object";

function taggedIntersectionDecorator<This>(
  value: StringBooleanMethod,
  context: ClassMethodDecoratorContext<This, StringBooleanMethod>,
): TaggedIntersection {
  return Object.assign(
    (input: string): boolean => input.length > 0,
    { tag: "decorated" } as const,
  );
}

function taggedCallableObjectDecorator<This>(
  value: DateObjectMethod,
  context: ClassMethodDecoratorContext<This, DateObjectMethod>,
): TaggedCallableObject {
  return Object.assign(
    (input: Date): "object" => "object",
    { tag: "object" } as const,
  );
}

declare function constructibleIndexedDecorator<This>(
  value: StringBooleanMethod,
  context: ClassMethodDecoratorContext<This, StringBooleanMethod>,
): ConstructibleIndexedCallable;

export class StandardMethodDecoratorCallableObjectFacets {
  @taggedIntersectionDecorator
  intersection(value: string): boolean {
    return value.length > 0;
  }

  @taggedCallableObjectDecorator
  callableObject(value: Date): "object" {
    return "object";
  }

  @constructibleIndexedDecorator
  constructibleIndexed(value: string): boolean {
    return value.length > 0;
  }
}

const instance = new StandardMethodDecoratorCallableObjectFacets();

export const intersectionResult: boolean = instance.intersection("value");
export const intersectionTag: "decorated" = instance.intersection.tag;
export const intersectionCallable = instance.intersection;
export const extractedIntersectionResult: boolean = intersectionCallable("value");
export const extractedIntersectionTag: "decorated" = intersectionCallable.tag;

export const callableObjectResult: "object" = instance.callableObject(new Date());
export const callableObjectTag: "object" = instance.callableObject.tag;
export const callableObjectCallable = instance.callableObject;
export const extractedCallableObjectResult: "object" = callableObjectCallable(new Date());
export const extractedCallableObjectTag: "object" = callableObjectCallable.tag;

export const constructibleIndexedResult: boolean = instance.constructibleIndexed("value");
export const constructibleIndexedCallable: ConstructibleIndexedCallable = instance.constructibleIndexed;
export const extractedConstructibleIndexedResult: boolean = constructibleIndexedCallable("value");
export const constructibleIndexedInstance: Date = new instance.constructibleIndexed(1);
export const extractedConstructibleIndexedInstance: Date = new constructibleIndexedCallable(1);
export const constructibleIndexedStringIndex: "string" | "number" = instance.constructibleIndexed["value"];
export const constructibleIndexedNumberIndex: "number" = instance.constructibleIndexed[1];


//// [standardMethodDecoratorCallableObjectFacets.js]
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
function taggedIntersectionDecorator(value, context) {
    return Object.assign((input) => input.length > 0, { tag: "decorated" });
}
function taggedCallableObjectDecorator(value, context) {
    return Object.assign((input) => "object", { tag: "object" });
}
let StandardMethodDecoratorCallableObjectFacets = (() => {
    let _instanceExtraInitializers = [];
    let _intersection_decorators;
    let _callableObject_decorators;
    let _constructibleIndexed_decorators;
    return class StandardMethodDecoratorCallableObjectFacets {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _intersection_decorators = [taggedIntersectionDecorator];
            _callableObject_decorators = [taggedCallableObjectDecorator];
            _constructibleIndexed_decorators = [constructibleIndexedDecorator];
            __esDecorate(this, null, _intersection_decorators, { kind: "method", name: "intersection", static: false, private: false, access: { has: obj => "intersection" in obj, get: obj => obj.intersection }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _callableObject_decorators, { kind: "method", name: "callableObject", static: false, private: false, access: { has: obj => "callableObject" in obj, get: obj => obj.callableObject }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _constructibleIndexed_decorators, { kind: "method", name: "constructibleIndexed", static: false, private: false, access: { has: obj => "constructibleIndexed" in obj, get: obj => obj.constructibleIndexed }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        intersection(value) {
            return value.length > 0;
        }
        callableObject(value) {
            return "object";
        }
        constructibleIndexed(value) {
            return value.length > 0;
        }
        constructor() {
            __runInitializers(this, _instanceExtraInitializers);
        }
    };
})();
export { StandardMethodDecoratorCallableObjectFacets };
const instance = new StandardMethodDecoratorCallableObjectFacets();
export const intersectionResult = instance.intersection("value");
export const intersectionTag = instance.intersection.tag;
export const intersectionCallable = instance.intersection;
export const extractedIntersectionResult = intersectionCallable("value");
export const extractedIntersectionTag = intersectionCallable.tag;
export const callableObjectResult = instance.callableObject(new Date());
export const callableObjectTag = instance.callableObject.tag;
export const callableObjectCallable = instance.callableObject;
export const extractedCallableObjectResult = callableObjectCallable(new Date());
export const extractedCallableObjectTag = callableObjectCallable.tag;
export const constructibleIndexedResult = instance.constructibleIndexed("value");
export const constructibleIndexedCallable = instance.constructibleIndexed;
export const extractedConstructibleIndexedResult = constructibleIndexedCallable("value");
export const constructibleIndexedInstance = new instance.constructibleIndexed(1);
export const extractedConstructibleIndexedInstance = new constructibleIndexedCallable(1);
export const constructibleIndexedStringIndex = instance.constructibleIndexed["value"];
export const constructibleIndexedNumberIndex = instance.constructibleIndexed[1];


//// [standardMethodDecoratorCallableObjectFacets.d.ts]
export type TaggedIntersection = ((value: string) => boolean) & {
    readonly tag: "decorated";
};
export interface TaggedCallableObject {
    (value: Date): "object";
    readonly tag: "object";
}
export interface ConstructibleIndexedCallable {
    (value: string): boolean;
    new (value: number): Date;
    readonly [key: string]: "string" | "number";
    readonly [index: number]: "number";
}
export declare class StandardMethodDecoratorCallableObjectFacets {
    intersection: TaggedIntersection;
    callableObject: TaggedCallableObject;
    constructibleIndexed: ConstructibleIndexedCallable;
}
export declare const intersectionResult: boolean;
export declare const intersectionTag: "decorated";
export declare const intersectionCallable: TaggedIntersection;
export declare const extractedIntersectionResult: boolean;
export declare const extractedIntersectionTag: "decorated";
export declare const callableObjectResult: "object";
export declare const callableObjectTag: "object";
export declare const callableObjectCallable: TaggedCallableObject;
export declare const extractedCallableObjectResult: "object";
export declare const extractedCallableObjectTag: "object";
export declare const constructibleIndexedResult: boolean;
export declare const constructibleIndexedCallable: ConstructibleIndexedCallable;
export declare const extractedConstructibleIndexedResult: boolean;
export declare const constructibleIndexedInstance: Date;
export declare const extractedConstructibleIndexedInstance: Date;
export declare const constructibleIndexedStringIndex: "string" | "number";
export declare const constructibleIndexedNumberIndex: "number";
