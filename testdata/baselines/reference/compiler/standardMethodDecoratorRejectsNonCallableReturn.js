//// [tests/cases/compiler/standardMethodDecoratorRejectsNonCallableReturn.ts] ////

//// [standardMethodDecoratorRejectsNonCallableReturn.ts]
type OriginalCallable = (value: number) => number;

type NonCallableDecoratorReturn = {
  readonly decorated: true;
};

function standardMethodDecorator(
  value: OriginalCallable,
  context: ClassMethodDecoratorContext<StandardMethodDecoratorRejectsNonCallableReturn, OriginalCallable>,
): NonCallableDecoratorReturn {
  return { decorated: true };
}

export class StandardMethodDecoratorRejectsNonCallableReturn {
  @standardMethodDecorator
  public publicCallable(value: number): number {
    return value;
  }
}

const instance = new StandardMethodDecoratorRejectsNonCallableReturn();

export const publicCallable = instance.publicCallable;
publicCallable(1);




//// [standardMethodDecoratorRejectsNonCallableReturn.d.ts]
export declare class StandardMethodDecoratorRejectsNonCallableReturn {
    publicCallable(value: number): number;
}
export declare const publicCallable: (value: number) => number;
