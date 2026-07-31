// @target: es2022
// @strict: true
// @declaration: true
// @emitDeclarationOnly: true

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
