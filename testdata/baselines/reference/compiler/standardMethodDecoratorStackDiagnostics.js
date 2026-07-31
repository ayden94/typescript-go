//// [tests/cases/compiler/standardMethodDecoratorStackDiagnostics.ts] ////

//// [standardMethodDecoratorStackDiagnostics.ts]
type OriginalCallable = (value: number) => number;
type InnerCallable = (value: string) => boolean;
type InvalidStageCallable = (value: bigint) => symbol;
type FinalCallable = (value: boolean) => "final";
type MismatchedOuterCallable = (value: Date) => Date;
type UnsupportedInnerOutput = { readonly unsupported: true };

function validInnerDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): InnerCallable {
  return (value) => value.length > 0;
}

function mismatchedOuterTargetDecorator<This>(
  value: MismatchedOuterCallable,
  context: ClassMethodDecoratorContext<This, MismatchedOuterCallable>,
): FinalCallable {
  return () => "final";
}

function mismatchedOuterContextDecorator<This>(
  value: InnerCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): FinalCallable {
  return () => "final";
}

function voidOuterDecorator<This>(
  value: InnerCallable,
  context: ClassMethodDecoratorContext<This, InnerCallable>,
): void {
}

function unsupportedInnerDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): UnsupportedInnerOutput {
  return { unsupported: true };
}

function unsupportedRecoveryOuterDecorator<This>(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<This, OriginalCallable>,
): FinalCallable {
  return () => "final";
}

function invalidStageDecorator<This>(
  value: MismatchedOuterCallable,
  context: ClassMethodDecoratorContext<This, MismatchedOuterCallable>,
): InvalidStageCallable {
  return (value) => Symbol(value.toString());
}

function recoveryOuterDecorator<This>(
  value: InnerCallable,
  context: ClassMethodDecoratorContext<This, InnerCallable>,
): FinalCallable {
  return () => "final";
}

export class StandardMethodDecoratorStackDiagnostics {
  @mismatchedOuterTargetDecorator
  @validInnerDecorator
  targetMismatch(value: number): number {
    return value;
  }

  @mismatchedOuterContextDecorator
  @validInnerDecorator
  contextMismatch(value: number): number {
    return value;
  }

  @voidOuterDecorator
  @validInnerDecorator
  changedPublicType(value: number): number {
    return value;
  }

  @unsupportedRecoveryOuterDecorator
  @unsupportedInnerDecorator
  unsupportedRecovery(value: number): number {
    return value;
  }

  @invalidStageDecorator
  @validInnerDecorator
  invalidFinal(value: number): number {
    return value;
  }

  @recoveryOuterDecorator
  @invalidStageDecorator
  @validInnerDecorator
  recovery(value: number): number {
    return value;
  }
}

const instance = new StandardMethodDecoratorStackDiagnostics();

instance.changedPublicType(1);
export const invalidFinalCallable: InnerCallable = instance.invalidFinal;
export const recoveredCallable: FinalCallable = instance.recovery;
export const recoveredCall: "final" = instance.recovery(true);




//// [standardMethodDecoratorStackDiagnostics.d.ts]
type InnerCallable = (value: string) => boolean;
type FinalCallable = (value: boolean) => "final";
export declare class StandardMethodDecoratorStackDiagnostics {
    targetMismatch(value: string): boolean;
    contextMismatch(value: string): boolean;
    changedPublicType(value: string): boolean;
    unsupportedRecovery(value: boolean): "final";
    invalidFinal(value: string): boolean;
    recovery(value: boolean): "final";
}
export declare const invalidFinalCallable: InnerCallable;
export declare const recoveredCallable: FinalCallable;
export declare const recoveredCall: "final";
export {};
