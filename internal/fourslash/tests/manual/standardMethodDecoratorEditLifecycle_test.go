package fourslash_test

import (
	"testing"

	"github.com/microsoft/typescript-go/internal/fourslash"
	"github.com/microsoft/typescript-go/internal/testutil"
)

func TestStandardMethodDecoratorEditLifecycle(t *testing.T) {
	t.Parallel()
	defer testutil.RecoverAndFail(t, "Panic on fourslash test")

	const content = `// @Filename: /tsconfig.json
{
    "compilerOptions": {
        "target": "es2022",
        "lib": ["es2022", "esnext.decorators"],
        "strict": true
    },
    "files": ["decorators.ts"]
}

// @Filename: /decorators.ts
type OriginalCallable = (value: number) => number;
type ReplacementA = (value: string) => "a";
type ReplacementB = (value: boolean) => "b";
type RecoveryCallable = (value: Date) => "recovered";
type RecoverableCallable = OriginalCallable | ReplacementA | ReplacementB;
type EditableReturn = /*returnType*/ReplacementA;

declare function editable<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): EditableReturn;

declare function recover<This>(
    value: RecoverableCallable,
    context: ClassMethodDecoratorContext<This, RecoverableCallable>,
): RecoveryCallable;

declare function generic<This, Value>(
    value: (value: Value) => Value,
    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,
): (values: readonly Value[]) => Value | undefined;

class Example {
    @editable
    edited(value: number): number {
        return value;
    }

    @recover
    @editable
    recovered(value: number): number {
        return value;
    }
}

declare const example: Example;
example.edi/*edited*/ted;
example.rec/*recovered*/overed;

class Box<T> {
    @generic
    method(value: T): T {
        return value;
    }
}

declare const stringBox: Box<string>;
declare const dateBox: Box<Date>;
stringBox.me/*stringMethod*/thod;
dateBox.me/*dateMethod*/thod;
`

	f, done := fourslash.NewFourslash(t, nil, content)
	defer done()

	f.VerifyQuickInfoAt(t, "edited", `(method) Example.edited(value: string): "a"`, "")
	f.VerifyQuickInfoAt(t, "stringMethod", "(method) Box<string>.method(values: readonly string[]): string | undefined", "")
	f.VerifyQuickInfoAt(t, "dateMethod", "(method) Box<Date>.method(values: readonly Date[]): Date | undefined", "")
	f.VerifyNumberOfErrorsInCurrentFile(t, 0)

	returnType := f.MarkerByName(t, "returnType")
	f.Replace(t, returnType.Position, len("ReplacementA"), "ReplacementB")
	f.VerifyNumberOfErrorsInCurrentFile(t, 0)
	f.VerifyQuickInfoAt(t, "edited", `(method) Example.edited(value: boolean): "b"`, "")
	f.VerifyQuickInfoAt(t, "stringMethod", "(method) Box<string>.method(values: readonly string[]): string | undefined", "")
	f.VerifyQuickInfoAt(t, "dateMethod", "(method) Box<Date>.method(values: readonly Date[]): Date | undefined", "")

	f.Replace(t, returnType.Position, len("ReplacementB"), "{ readonly invalid: true }")
	f.VerifyQuickInfoAt(t, "recovered", `(method) Example.recovered(value: Date): "recovered"`, "")
	f.VerifyQuickInfoAt(t, "stringMethod", "(method) Box<string>.method(values: readonly string[]): string | undefined", "")
	f.VerifyQuickInfoAt(t, "dateMethod", "(method) Box<Date>.method(values: readonly Date[]): Date | undefined", "")
	f.VerifyNumberOfErrorsInCurrentFile(t, 2)

	f.Replace(t, returnType.Position, len("{ readonly invalid: true }"), "void")
	f.VerifyNumberOfErrorsInCurrentFile(t, 0)
	f.VerifyQuickInfoAt(t, "edited", "(method) Example.edited(value: number): number", "")
	f.VerifyQuickInfoAt(t, "stringMethod", "(method) Box<string>.method(values: readonly string[]): string | undefined", "")
	f.VerifyQuickInfoAt(t, "dateMethod", "(method) Box<Date>.method(values: readonly Date[]): Date | undefined", "")
}
