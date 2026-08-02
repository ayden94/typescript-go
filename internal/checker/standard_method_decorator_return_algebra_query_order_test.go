package checker_test

import (
	"reflect"
	"testing"

	"github.com/microsoft/typescript-go/internal/ast"
	"github.com/microsoft/typescript-go/internal/bundled"
	"github.com/microsoft/typescript-go/internal/checker"
	"github.com/microsoft/typescript-go/internal/compiler"
	"github.com/microsoft/typescript-go/internal/core"
	"github.com/microsoft/typescript-go/internal/tsoptions"
	"github.com/microsoft/typescript-go/internal/vfs/vfstest"
	"gotest.tools/v3/assert"
)

// allow: SIZE_OK - one cohesive return-algebra/query-order regression owns this file.
func TestStandardMethodDecoratorReturnAlgebraQueryOrder(t *testing.T) {
	t.Parallel()

	const source = `
type OriginalCallable = (value: number) => number;
type ReplacementCallable = (value: string) => boolean;
type FinalCallable = (value: Date) => "final";

interface OriginalOverloads {
    (value: string): "string";
    (value: number): "number";
}

declare function fallbackDecorator<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): ReplacementCallable | void;

declare function applicableAnyDecorator<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): any;

declare function recursiveReadDecorator<This extends Example>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): This["applicableAny"] extends OriginalCallable ? ReplacementCallable : FinalCallable;

declare function invalidDecorator<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): { readonly invalid: true };

declare function recoveryDecorator<This>(
    value: OriginalCallable,
    context: ClassMethodDecoratorContext<This, OriginalCallable>,
): FinalCallable;

declare function overloadReplacementDecorator<This>(
    value: OriginalOverloads,
    context: ClassMethodDecoratorContext<This, OriginalOverloads>,
): ReplacementCallable;

declare function overloadOuterDecorator<This>(
    value: ReplacementCallable,
    context: ClassMethodDecoratorContext<This, ReplacementCallable>,
): FinalCallable;

declare function overloadVoidDecorator<This>(
    value: OriginalOverloads,
    context: ClassMethodDecoratorContext<This, OriginalOverloads>,
): void;

declare function genericDecorator<This, Value>(
    value: (value: Value) => Value,
    context: ClassMethodDecoratorContext<This, (value: Value) => Value>,
): (values: readonly Value[]) => Value | undefined;

class Example {
    @fallbackDecorator
    fallback(value: number): number {
        return value;
    }

    @applicableAnyDecorator
    applicableAny(value: number): number {
        return value;
    }

    @recursiveReadDecorator
    recursiveRead(value: number): number {
        return value;
    }

    @recoveryDecorator
    @invalidDecorator
    invalidRecovery(value: number): number {
        return value;
    }

    changedOverload(value: string): "string";
    changedOverload(value: number): "number";
    @overloadOuterDecorator
    @overloadReplacementDecorator
    changedOverload(value: string | number): "string" | "number" {
        return typeof value === "string" ? "string" : "number";
    }

    unchangedOverload(value: string): "string";
    unchangedOverload(value: number): "number";
    @overloadVoidDecorator
    unchangedOverload(value: string | number): "string" | "number" {
        return typeof value === "string" ? "string" : "number";
    }
}

class Box<T> {
    @genericDecorator
    method(value: T): T {
        return value;
    }
}

declare const stringBox: Box<string>;
declare const dateBox: Box<Date>;
stringBox.method;
dateBox.method;
`

	type decoratorObservation struct {
		valueType   string
		contextType string
	}
	type observation struct {
		fallbackMethod                string
		applicableAnyMethod           string
		recursiveReadMethod           string
		invalidRecoveryMethod         string
		changedOverloadMember         string
		changedOverloadImplementation string
		unchangedOverloadMember       string
		stringBoxMethod               string
		dateBoxMethod                 string
		fallbackDecorator             decoratorObservation
		applicableAnyDecorator        decoratorObservation
		recursiveReadDecorator        decoratorObservation
		invalidDecorator              decoratorObservation
		recoveryDecorator             decoratorObservation
		overloadReplacementDecorator  decoratorObservation
		overloadOuterDecorator        decoratorObservation
		overloadVoidDecorator         decoratorObservation
		genericDecorator              decoratorObservation
		diagnosticCodes               []int32
	}
	type fixture struct {
		program                       *compiler.Program
		file                          *ast.SourceFile
		fallbackMethod                *ast.Node
		applicableAnyMethod           *ast.Node
		recursiveReadMethod           *ast.Node
		invalidRecoveryMethod         *ast.Node
		changedOverloadMember         *ast.Node
		changedOverloadImplementation *ast.Node
		unchangedOverloadMember       *ast.Node
		fallbackDecorator             *ast.Node
		applicableAnyDecorator        *ast.Node
		recursiveReadDecorator        *ast.Node
		invalidDecorator              *ast.Node
		recoveryDecorator             *ast.Node
		overloadReplacementDecorator  *ast.Node
		overloadOuterDecorator        *ast.Node
		overloadVoidDecorator         *ast.Node
		genericDecorator              *ast.Node
		stringMethodAccess            *ast.Node
		dateMethodAccess              *ast.Node
	}

	newFixture := func(t *testing.T) fixture {
		fs := bundled.WrapFS(vfstest.FromMap(map[string]string{
			"/decorators.ts": source,
			"/tsconfig.json": `{
                "compilerOptions": {
                    "target": "es2022",
                    "lib": ["es2022", "esnext.decorators"],
                    "strict": true
                },
                "files": ["decorators.ts"]
            }`,
		}, false))
		host := compiler.NewCompilerHost("/", fs, bundled.LibPath(), nil, nil)
		parsed, errors := tsoptions.GetParsedCommandLineOfConfigFile("/tsconfig.json", &core.CompilerOptions{}, nil, host, nil)
		assert.Equal(t, len(errors), 0, "Expected no errors in parsed command line")
		program := compiler.NewProgram(compiler.ProgramOptions{Config: parsed, Host: host})
		program.BindSourceFiles()

		file := program.GetSourceFile("/decorators.ts")
		example := file.Statements.Nodes[13]
		box := file.Statements.Nodes[14]
		if !ast.IsClassDeclaration(example) || !ast.IsClassDeclaration(box) {
			t.Fatal("Expected Example and Box class declarations")
		}
		members := example.AsClassDeclaration().Members.Nodes
		boxMethod := box.AsClassDeclaration().Members.Nodes[0]
		stringMethodAccess := file.Statements.Nodes[17].Expression()
		dateMethodAccess := file.Statements.Nodes[18].Expression()
		if len(members) != 10 || !ast.IsMethodDeclaration(boxMethod) ||
			!ast.IsPropertyAccessExpression(stringMethodAccess) || !ast.IsPropertyAccessExpression(dateMethodAccess) {
			t.Fatal("Unexpected standard method decorator fixture shape")
		}

		return fixture{
			program:                       program,
			file:                          file,
			fallbackMethod:                members[0],
			applicableAnyMethod:           members[1],
			recursiveReadMethod:           members[2],
			invalidRecoveryMethod:         members[3],
			changedOverloadMember:         members[4],
			changedOverloadImplementation: members[6],
			unchangedOverloadMember:       members[7],
			fallbackDecorator:             members[0].Decorators()[0],
			applicableAnyDecorator:        members[1].Decorators()[0],
			recursiveReadDecorator:        members[2].Decorators()[0],
			recoveryDecorator:             members[3].Decorators()[0],
			invalidDecorator:              members[3].Decorators()[1],
			overloadOuterDecorator:        members[6].Decorators()[0],
			overloadReplacementDecorator:  members[6].Decorators()[1],
			overloadVoidDecorator:         members[9].Decorators()[0],
			genericDecorator:              boxMethod.Decorators()[0],
			stringMethodAccess:            stringMethodAccess,
			dateMethodAccess:              dateMethodAccess,
		}
	}
	withChecker := func(t *testing.T, fixture fixture, query func(*checker.Checker)) {
		c, done := fixture.program.GetTypeCheckerForFileExclusive(t.Context(), fixture.file)
		defer done()
		query(c)
	}
	observeDecorator := func(c *checker.Checker, decorator *ast.Node) decoratorObservation {
		signature := c.GetResolvedSignature(decorator)
		return decoratorObservation{
			valueType:   c.TypeToString(c.GetTypeAtPosition(signature, 0)),
			contextType: c.TypeToString(c.GetTypeAtPosition(signature, 1)),
		}
	}
	observeMethod := func(t *testing.T, c *checker.Checker, node *ast.Node) string {
		name := node.Name()
		symbol := c.GetSymbolAtLocation(name)
		if symbol == nil {
			t.Fatal("Expected method symbol")
		}
		return c.TypeToString(c.GetTypeOfSymbolAtLocation(symbol, name))
	}
	observeAll := func(t *testing.T, c *checker.Checker, fixture fixture) observation {
		return observation{
			fallbackMethod:                observeMethod(t, c, fixture.fallbackMethod),
			applicableAnyMethod:           observeMethod(t, c, fixture.applicableAnyMethod),
			recursiveReadMethod:           observeMethod(t, c, fixture.recursiveReadMethod),
			invalidRecoveryMethod:         observeMethod(t, c, fixture.invalidRecoveryMethod),
			changedOverloadMember:         observeMethod(t, c, fixture.changedOverloadMember),
			changedOverloadImplementation: observeMethod(t, c, fixture.changedOverloadImplementation),
			unchangedOverloadMember:       observeMethod(t, c, fixture.unchangedOverloadMember),
			stringBoxMethod:               observeMethod(t, c, fixture.stringMethodAccess),
			dateBoxMethod:                 observeMethod(t, c, fixture.dateMethodAccess),
			fallbackDecorator:             observeDecorator(c, fixture.fallbackDecorator),
			applicableAnyDecorator:        observeDecorator(c, fixture.applicableAnyDecorator),
			recursiveReadDecorator:        observeDecorator(c, fixture.recursiveReadDecorator),
			invalidDecorator:              observeDecorator(c, fixture.invalidDecorator),
			recoveryDecorator:             observeDecorator(c, fixture.recoveryDecorator),
			overloadReplacementDecorator:  observeDecorator(c, fixture.overloadReplacementDecorator),
			overloadOuterDecorator:        observeDecorator(c, fixture.overloadOuterDecorator),
			overloadVoidDecorator:         observeDecorator(c, fixture.overloadVoidDecorator),
			genericDecorator:              observeDecorator(c, fixture.genericDecorator),
		}
	}
	runSemanticDiagnostics := func(t *testing.T, fixture fixture) []int32 {
		diagnostics := fixture.program.GetSemanticDiagnostics(t.Context(), fixture.file)
		codes := make([]int32, len(diagnostics))
		for index, diagnostic := range diagnostics {
			codes[index] = diagnostic.Code()
		}
		return codes
	}

	expected := observation{
		fallbackMethod:                "ReplacementCallable | ((value: number) => number)",
		applicableAnyMethod:           "any",
		recursiveReadMethod:           "ReplacementCallable",
		invalidRecoveryMethod:         "FinalCallable",
		changedOverloadMember:         "FinalCallable",
		changedOverloadImplementation: "FinalCallable",
		unchangedOverloadMember:       `{ (value: string): "string"; (value: number): "number"; }`,
		stringBoxMethod:               "(values: readonly string[]) => string | undefined",
		dateBoxMethod:                 "(values: readonly Date[]) => Date | undefined",
		fallbackDecorator:             decoratorObservation{"OriginalCallable", "ClassMethodDecoratorContext<Example, OriginalCallable>"},
		applicableAnyDecorator:        decoratorObservation{"OriginalCallable", "ClassMethodDecoratorContext<Example, OriginalCallable>"},
		recursiveReadDecorator:        decoratorObservation{"OriginalCallable", "ClassMethodDecoratorContext<Example, OriginalCallable>"},
		invalidDecorator:              decoratorObservation{"OriginalCallable", "ClassMethodDecoratorContext<Example, OriginalCallable>"},
		recoveryDecorator:             decoratorObservation{"OriginalCallable", "ClassMethodDecoratorContext<Example, OriginalCallable>"},
		overloadReplacementDecorator:  decoratorObservation{"OriginalOverloads", "ClassMethodDecoratorContext<Example, OriginalOverloads>"},
		overloadOuterDecorator:        decoratorObservation{"ReplacementCallable", "ClassMethodDecoratorContext<Example, ReplacementCallable>"},
		overloadVoidDecorator:         decoratorObservation{"OriginalOverloads", "ClassMethodDecoratorContext<Example, OriginalOverloads>"},
		genericDecorator:              decoratorObservation{"(value: T) => T", "ClassMethodDecoratorContext<Box<T>, (value: T) => T>"},
		diagnosticCodes:               []int32{1270},
	}
	type queryOrder struct {
		name             string
		diagnosticsFirst bool
		prime            func(*testing.T, *checker.Checker, fixture)
	}
	queryOrders := []queryOrder{
		{
			name: "outer-inner-first",
			prime: func(t *testing.T, c *checker.Checker, fixture fixture) {
				observeDecorator(c, fixture.overloadOuterDecorator)
				observeDecorator(c, fixture.overloadReplacementDecorator)
				observeDecorator(c, fixture.recoveryDecorator)
				observeDecorator(c, fixture.invalidDecorator)
			},
		},
		{
			name: "methods-and-overload-members-first",
			prime: func(t *testing.T, c *checker.Checker, fixture fixture) {
				observeMethod(t, c, fixture.fallbackMethod)
				observeMethod(t, c, fixture.changedOverloadMember)
				observeMethod(t, c, fixture.changedOverloadImplementation)
				observeMethod(t, c, fixture.unchangedOverloadMember)
			},
		},
		{
			name: "invalid-and-any-first",
			prime: func(t *testing.T, c *checker.Checker, fixture fixture) {
				observeDecorator(c, fixture.invalidDecorator)
				observeMethod(t, c, fixture.invalidRecoveryMethod)
				observeDecorator(c, fixture.applicableAnyDecorator)
				observeMethod(t, c, fixture.applicableAnyMethod)
				observeDecorator(c, fixture.recursiveReadDecorator)
			},
		},
		{
			name: "generic-instances-first",
			prime: func(t *testing.T, c *checker.Checker, fixture fixture) {
				observeMethod(t, c, fixture.stringMethodAccess)
				observeMethod(t, c, fixture.dateMethodAccess)
				observeDecorator(c, fixture.genericDecorator)
			},
		},
		{name: "semantic-diagnostics-first", diagnosticsFirst: true},
	}

	for _, order := range queryOrders {
		t.Run(order.name, func(t *testing.T) {
			t.Parallel()
			fixture := newFixture(t)
			var diagnosticCodes []int32
			if order.diagnosticsFirst {
				diagnosticCodes = runSemanticDiagnostics(t, fixture)
			}
			var result observation
			withChecker(t, fixture, func(c *checker.Checker) {
				if order.prime != nil {
					order.prime(t, c, fixture)
				}
				result = observeAll(t, c, fixture)
			})
			if !order.diagnosticsFirst {
				diagnosticCodes = runSemanticDiagnostics(t, fixture)
			}
			result.diagnosticCodes = diagnosticCodes
			assert.Assert(t, reflect.DeepEqual(result, expected), "observations differ:\nactual: %#v\nexpected: %#v", result, expected)
		})
	}
}
