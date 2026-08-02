// @target: es2022
// @strictNullChecks: true, false
// @declaration: true
// @emitDeclarationOnly: true

type IncomingCallable = (value: number) => number;
type ReplacementCallable = (value: string) => boolean;
type MaybeReplacement = ReplacementCallable | undefined;
type GenericMaybeReplacement<Result> = Result | undefined;
type InvalidResult = { readonly invalid: true };
type Identity<T> = T;
type PassThrough<T> = Identity<T>;
type MultiHop<T> = PassThrough<T>;
type Ignore<T> = ReplacementCallable;
type MixedIdentity = Identity<ReplacementCallable> | Identity<ReplacementCallable | undefined>;
type ConditionalIdentity<T> = Identity<T extends undefined ? T : ReplacementCallable>;
type ConditionalIdentityNoneFirst = ConditionalIdentity<number> | ConditionalIdentity<undefined>;
type ConditionalIdentityExplicitFirst = ConditionalIdentity<undefined> | ConditionalIdentity<number>;
type RecursiveIgnored<T> = Ignore<() => RecursiveIgnored<T>>;
type CallableWithUndefinedParameter = (value: undefined) => boolean;
type IndexedAccessMaybeReplacement = {
  readonly replacement: ReplacementCallable;
  readonly fallback: undefined;
}["replacement" | "fallback"];
type ConditionalMaybe<T> = T extends unknown ? T | undefined : never;
type Left<T> = { readonly left: T };
type Right<T> = { readonly right: T };
type Branch0<Result, Path> = Result;
type Branch1<Result, Path> = Branch0<Result, Left<Path>> | Branch0<Result, Right<Path>>;
type Branch2<Result, Path> = Branch1<Result, Left<Path>> | Branch1<Result, Right<Path>>;
type Branch3<Result, Path> = Branch2<Result, Left<Path>> | Branch2<Result, Right<Path>>;
type Branch4<Result, Path> = Branch3<Result, Left<Path>> | Branch3<Result, Right<Path>>;
type Branch5<Result, Path> = Branch4<Result, Left<Path>> | Branch4<Result, Right<Path>>;
type Branch6<Result, Path> = Branch5<Result, Left<Path>> | Branch5<Result, Right<Path>>;
type Branch7<Result, Path> = Branch6<Result, Left<Path>> | Branch6<Result, Right<Path>>;
type Branch8<Result, Path> = Branch7<Result, Left<Path>> | Branch7<Result, Right<Path>>;

declare const replacementCallable: ReplacementCallable;
declare const noReplacement: undefined;

declare function replacementDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): ReplacementCallable;

declare function directDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): ReplacementCallable | undefined;

declare function aliasedDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): MaybeReplacement;

declare function genericAliasedDecorator<This, Result extends ReplacementCallable = ReplacementCallable>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): GenericMaybeReplacement<Result>;

declare function preserveStage<This, Value extends IncomingCallable | ReplacementCallable>(
  value: Value,
  context: ClassMethodDecoratorContext<This, Value>,
): Value;

declare function invalidDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): InvalidResult | undefined;

declare function identityDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): Identity<ReplacementCallable | undefined>;

declare function multiHopDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): MultiHop<ReplacementCallable | undefined>;

declare function selectedDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): Identity<ReplacementCallable | undefined>;
declare function selectedDecorator(value: unknown, context: ClassMethodDecoratorContext): unknown;

declare function genericSelectedIdentityDecorator<
  This,
  Result extends ReplacementCallable | undefined = ReplacementCallable | undefined,
>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): Identity<Result>;

declare function conditionalAliasDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): ConditionalMaybe<ReplacementCallable>;

declare function branchingAliasDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): Branch8<ReplacementCallable, never>;

declare function ignoredUndefinedDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): Ignore<undefined>;

declare function undefinedParameterDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): CallableWithUndefinedParameter;

declare function indexedAccessDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): IndexedAccessMaybeReplacement;

declare function mixedInstantiationDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): MixedIdentity;

declare function conditionalIdentityNoneFirstDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): ConditionalIdentityNoneFirst;

declare function conditionalIdentityExplicitFirstDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): ConditionalIdentityExplicitFirst;

declare function recursiveIgnoredDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
): RecursiveIgnored<undefined>;

function inferredConditionalDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
) {
  return context.name ? replacementCallable : undefined;
}

function inferredIdentifierConditionalDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
) {
  return context.name ? replacementCallable : noReplacement;
}

function inferredReturnStatementsDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
) {
  if (context.name) {
    return replacementCallable;
  }
  return undefined;
}

function inferredFallthroughDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
) {
  if (context.name) {
    return replacementCallable;
  }
}

function inferredBareReturnDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
) {
  if (context.name) {
    return replacementCallable;
  }
  return;
}

function inferredCallableDecorator<This>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
) {
  return replacementCallable;
}

const inferredConciseDecorator = <This,>(
  value: IncomingCallable,
  context: ClassMethodDecoratorContext<This, IncomingCallable>,
) => context.name ? replacementCallable : undefined;

export class StandardMethodDecoratorUndefinedFallbackNonStrict {
  @replacementDecorator
  replacement(value: number): number {
    return value;
  }

  @directDecorator
  direct(value: number): number {
    return value;
  }

  @aliasedDecorator
  aliased(value: number): number {
    return value;
  }

  @genericAliasedDecorator
  genericAliased(value: number): number {
    return value;
  }

  @preserveStage
  @aliasedDecorator
  stacked(value: number): number {
    return value;
  }

  @invalidDecorator
  invalid(value: number): number {
    return value;
  }

  @identityDecorator
  identity(value: number): number {
    return value;
  }

  @multiHopDecorator
  multiHop(value: number): number {
    return value;
  }

  @preserveStage
  @selectedDecorator
  selectedStack(value: number): number {
    return value;
  }

  @genericSelectedIdentityDecorator
  genericSelectedIdentity(value: number): number {
    return value;
  }

  @genericSelectedIdentityDecorator<unknown, ReplacementCallable>
  genericExplicitIdentity(value: number): number {
    return value;
  }

  @conditionalAliasDecorator
  conditionalAlias(value: number): number {
    return value;
  }

  @branchingAliasDecorator
  branchingAlias(value: number): number {
    return value;
  }

  @ignoredUndefinedDecorator
  ignoredUndefined(value: number): number {
    return value;
  }

  @undefinedParameterDecorator
  undefinedParameter(value: number): number {
    return value;
  }

  @indexedAccessDecorator
  indexedAccess(value: number): number {
    return value;
  }

  @mixedInstantiationDecorator
  mixedInstantiation(value: number): number {
    return value;
  }

  @conditionalIdentityNoneFirstDecorator
  conditionalIdentityNoneFirst(value: number): number {
    return value;
  }

  @conditionalIdentityExplicitFirstDecorator
  conditionalIdentityExplicitFirst(value: number): number {
    return value;
  }

  @recursiveIgnoredDecorator
  recursiveIgnored(value: number): number {
    return value;
  }

  @inferredConditionalDecorator
  inferredConditional(value: number): number {
    return value;
  }

  @inferredIdentifierConditionalDecorator
  inferredIdentifierConditional(value: number): number {
    return value;
  }

  @inferredReturnStatementsDecorator
  inferredReturnStatements(value: number): number {
    return value;
  }

  @inferredFallthroughDecorator
  inferredFallthrough(value: number): number {
    return value;
  }

  @inferredBareReturnDecorator
  inferredBareReturn(value: number): number {
    return value;
  }

  @inferredCallableDecorator
  inferredCallable(value: number): number {
    return value;
  }

  @preserveStage
  @inferredConciseDecorator
  inferredConciseStack(value: number): number {
    return value;
  }
}

const instance = new StandardMethodDecoratorUndefinedFallbackNonStrict();

export const replacement = instance.replacement;
export const direct = instance.direct;
export const aliased = instance.aliased;
export const genericAliased = instance.genericAliased;
export const stacked = instance.stacked;
export const invalid = instance.invalid;
export const identity = instance.identity;
export const multiHop = instance.multiHop;
export const selectedStack = instance.selectedStack;
export const genericSelectedIdentity = instance.genericSelectedIdentity;
export const genericExplicitIdentity = instance.genericExplicitIdentity;
export const conditionalAlias = instance.conditionalAlias;
export const branchingAlias = instance.branchingAlias;
export const ignoredUndefined = instance.ignoredUndefined;
export const undefinedParameter = instance.undefinedParameter;
export const indexedAccess = instance.indexedAccess;
export const mixedInstantiation = instance.mixedInstantiation;
export const conditionalIdentityNoneFirst = instance.conditionalIdentityNoneFirst;
export const conditionalIdentityExplicitFirst = instance.conditionalIdentityExplicitFirst;
export const recursiveIgnored = instance.recursiveIgnored;
export const inferredConditional = instance.inferredConditional;
export const inferredIdentifierConditional = instance.inferredIdentifierConditional;
export const inferredReturnStatements = instance.inferredReturnStatements;
export const inferredFallthrough = instance.inferredFallthrough;
export const inferredBareReturn = instance.inferredBareReturn;
export const inferredCallable = instance.inferredCallable;
export const inferredConciseStack = instance.inferredConciseStack;
