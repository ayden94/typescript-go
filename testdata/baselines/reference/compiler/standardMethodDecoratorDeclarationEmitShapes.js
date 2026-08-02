//// [tests/cases/compiler/standardMethodDecoratorDeclarationEmitShapes.ts] ////

//// [types.ts]
export type IncomingCallable = (value: number) => number;
export type ReplacementCallable = (value: string) => boolean;
export type AlternateCallable = (value: Date) => "alternate";
export type CallableUnion = ReplacementCallable | AlternateCallable;
export type GenericCallable = <Value>(values: readonly Value[]) => Value | undefined;

export interface IncomingOverloads {
  (value: string): "string";
  (value: number): "number";
}

export interface ReplacementOverloads {
  (value: boolean): "boolean";
  (value: RegExp): "regexp";
}

export interface FacetedCallable {
  (value: string): boolean;
  new (value: number): Date;
  readonly tag: "faceted";
  readonly [key: string]: unknown;
  readonly [index: number]: Date;
}

//// [main.ts]
import type {
  CallableUnion,
  FacetedCallable,
  GenericCallable,
  IncomingCallable,
  IncomingOverloads,
  ReplacementCallable,
  ReplacementOverloads,
} from "./types.js";

declare function replacementDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): ReplacementCallable;

declare function callableUnionDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): CallableUnion;

declare function callableOrVoidDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): ReplacementCallable | void;

declare function overloadedCallableDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): ReplacementOverloads;

declare function anyDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): any;

declare function genericDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): GenericCallable;

declare function facetedDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): FacetedCallable;

declare function overloadReplacementDecorator<This>(
  value: IncomingOverloads,
  context: ClassMethodDecoratorContext<This, IncomingOverloads>,
): ReplacementCallable;

declare function overloadVoidDecorator<This>(
  value: IncomingOverloads,
  context: ClassMethodDecoratorContext<This, IncomingOverloads>,
): void;

function originalOverload(value: string | number): "string" | "number" {
  return typeof value === "string" ? "string" : "number";
}

export class StandardMethodDecoratorDeclarationEmitShapes {
  @replacementDecorator
  plain(value: number): number {
    return value;
  }

  @callableUnionDecorator
  callableUnion(value: number): number {
    return value;
  }

  @callableOrVoidDecorator
  callableOrIncoming(value: number): number {
    return value;
  }

  @overloadedCallableDecorator
  overloadedCallable(value: number): number {
    return value;
  }

  @anyDecorator
  anyCallable(value: number): number {
    return value;
  }

  @genericDecorator
  genericCallable(value: number): number {
    return value;
  }

  @facetedDecorator
  facetedCallable(value: number): number {
    return value;
  }

  changedOverload(value: string): "string";
  changedOverload(value: number): "number";
  @overloadReplacementDecorator
  changedOverload(value: string | number): "string" | "number" {
    return originalOverload(value);
  }

  unchangedOverload(value: string): "string";
  unchangedOverload(value: number): "number";
  @overloadVoidDecorator
  unchangedOverload(value: string | number): "string" | "number" {
    return originalOverload(value);
  }
}




//// [types.d.ts]
export type IncomingCallable = (value: number) => number;
export type ReplacementCallable = (value: string) => boolean;
export type AlternateCallable = (value: Date) => "alternate";
export type CallableUnion = ReplacementCallable | AlternateCallable;
export type GenericCallable = <Value>(values: readonly Value[]) => Value | undefined;
export interface IncomingOverloads {
    (value: string): "string";
    (value: number): "number";
}
export interface ReplacementOverloads {
    (value: boolean): "boolean";
    (value: RegExp): "regexp";
}
export interface FacetedCallable {
    (value: string): boolean;
    new (value: number): Date;
    readonly tag: "faceted";
    readonly [key: string]: unknown;
    readonly [index: number]: Date;
}
//// [main.d.ts]
import type { CallableUnion, FacetedCallable, ReplacementCallable, ReplacementOverloads } from "./types.js";
export declare class StandardMethodDecoratorDeclarationEmitShapes {
    plain(value: string): boolean;
    callableUnion: CallableUnion;
    callableOrIncoming: ReplacementCallable | ((value: number) => number);
    overloadedCallable: ReplacementOverloads;
    anyCallable: any;
    genericCallable<Value>(values: readonly Value[]): Value | undefined;
    facetedCallable: FacetedCallable;
    changedOverload(value: string): boolean;
    unchangedOverload(value: string): "string";
    unchangedOverload(value: number): "number";
}
