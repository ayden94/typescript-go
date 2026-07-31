package checker_test

import (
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

func TestStandardMethodDecoratorGenericClassInstantiationQueryOrder(t *testing.T) {
	t.Parallel()

	const source = `
type OriginalCallable = (value: number) => number;

declare function introduceClassType<This extends Box<unknown>>(
	value: OriginalCallable,
	context: ClassMethodDecoratorContext<This, OriginalCallable>,
): This extends Box<infer U> ? (value: U) => U : never;

class Box<T> {
	@introduceClassType
	method(value: number): number {
		return value;
	}
}

declare const stringBox: Box<string>;
declare const numberBox: Box<number>;
stringBox.method;
numberBox.method;
`

	type decoratorObservation struct {
		valueType   string
		contextType string
	}
	type observation struct {
		stringMethodType string
		numberMethodType string
		decorator        decoratorObservation
		diagnosticCount  int
	}
	type fixture struct {
		program            *compiler.Program
		file               *ast.SourceFile
		decorator          *ast.Node
		stringMethodAccess *ast.Node
		numberMethodAccess *ast.Node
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
		}, false /*useCaseSensitiveFileNames*/))
		host := compiler.NewCompilerHost("/", fs, bundled.LibPath(), nil, nil)
		parsed, errors := tsoptions.GetParsedCommandLineOfConfigFile("/tsconfig.json", &core.CompilerOptions{}, nil, host, nil)
		assert.Equal(t, len(errors), 0, "Expected no errors in parsed command line")
		program := compiler.NewProgram(compiler.ProgramOptions{Config: parsed, Host: host})
		program.BindSourceFiles()

		file := program.GetSourceFile("/decorators.ts")
		class := file.Statements.Nodes[2]
		if !ast.IsClassDeclaration(class) {
			t.Fatalf("Expected class declaration, got %s", class.KindString())
		}
		method := class.AsClassDeclaration().Members.Nodes[0]
		if !ast.IsMethodDeclaration(method) {
			t.Fatalf("Expected method declaration, got %s", method.KindString())
		}
		decorators := method.Decorators()
		if len(decorators) != 1 {
			t.Fatalf("Expected one decorator, got %d", len(decorators))
		}
		stringMethodAccess := file.Statements.Nodes[5].Expression()
		numberMethodAccess := file.Statements.Nodes[6].Expression()
		if !ast.IsPropertyAccessExpression(stringMethodAccess) || !ast.IsPropertyAccessExpression(numberMethodAccess) {
			t.Fatal("Expected property access expressions for instantiated methods")
		}
		return fixture{
			program:            program,
			file:               file,
			decorator:          decorators[0],
			stringMethodAccess: stringMethodAccess,
			numberMethodAccess: numberMethodAccess,
		}
	}
	withChecker := func(t *testing.T, fixture fixture, query func(*checker.Checker)) {
		c, done := fixture.program.GetTypeCheckerForFileExclusive(t.Context(), fixture.file)
		defer done()
		query(c)
	}
	observeDecorator := func(c *checker.Checker, fixture fixture) decoratorObservation {
		signature := c.GetResolvedSignature(fixture.decorator)
		return decoratorObservation{
			valueType:   c.TypeToString(c.GetTypeAtPosition(signature, 0)),
			contextType: c.TypeToString(c.GetTypeAtPosition(signature, 1)),
		}
	}
	observeMethod := func(t *testing.T, c *checker.Checker, access *ast.Node) string {
		symbol := c.GetSymbolAtLocation(access.Name())
		if symbol == nil {
			t.Fatal("Expected instantiated method symbol")
		}
		return c.TypeToString(c.GetTypeOfSymbolAtLocation(symbol, access.Name()))
	}
	runSemanticDiagnostics := func(t *testing.T, fixture fixture) int {
		return len(fixture.program.GetSemanticDiagnostics(t.Context(), fixture.file))
	}

	expected := observation{
		stringMethodType: "(value: string) => string",
		numberMethodType: "(value: number) => number",
		decorator: decoratorObservation{
			valueType:   "OriginalCallable",
			contextType: "ClassMethodDecoratorContext<Box<T>, OriginalCallable>",
		},
		diagnosticCount: 0,
	}
	queryOrders := []struct {
		name  string
		query func(*testing.T, fixture) observation
	}{
		{
			name: "decorator-first",
			query: func(t *testing.T, fixture fixture) observation {
				var result observation
				withChecker(t, fixture, func(c *checker.Checker) {
					result.decorator = observeDecorator(c, fixture)
					result.stringMethodType = observeMethod(t, c, fixture.stringMethodAccess)
					result.numberMethodType = observeMethod(t, c, fixture.numberMethodAccess)
				})
				result.diagnosticCount = runSemanticDiagnostics(t, fixture)
				return result
			},
		},
		{
			name: "string-instance-first",
			query: func(t *testing.T, fixture fixture) observation {
				var result observation
				withChecker(t, fixture, func(c *checker.Checker) {
					result.stringMethodType = observeMethod(t, c, fixture.stringMethodAccess)
					result.decorator = observeDecorator(c, fixture)
					result.numberMethodType = observeMethod(t, c, fixture.numberMethodAccess)
				})
				result.diagnosticCount = runSemanticDiagnostics(t, fixture)
				return result
			},
		},
		{
			name: "number-instance-first",
			query: func(t *testing.T, fixture fixture) observation {
				var result observation
				withChecker(t, fixture, func(c *checker.Checker) {
					result.numberMethodType = observeMethod(t, c, fixture.numberMethodAccess)
					result.decorator = observeDecorator(c, fixture)
					result.stringMethodType = observeMethod(t, c, fixture.stringMethodAccess)
				})
				result.diagnosticCount = runSemanticDiagnostics(t, fixture)
				return result
			},
		},
		{
			name: "semantic-diagnostics-first",
			query: func(t *testing.T, fixture fixture) observation {
				result := observation{diagnosticCount: runSemanticDiagnostics(t, fixture)}
				withChecker(t, fixture, func(c *checker.Checker) {
					result.decorator = observeDecorator(c, fixture)
					result.stringMethodType = observeMethod(t, c, fixture.stringMethodAccess)
					result.numberMethodType = observeMethod(t, c, fixture.numberMethodAccess)
				})
				return result
			},
		},
	}

	for _, queryOrder := range queryOrders {
		t.Run(queryOrder.name, func(t *testing.T) {
			t.Parallel()

			result := queryOrder.query(t, newFixture(t))
			assert.Equal(t, result.stringMethodType, expected.stringMethodType)
			assert.Equal(t, result.numberMethodType, expected.numberMethodType)
			assert.Equal(t, result.decorator.valueType, expected.decorator.valueType)
			assert.Equal(t, result.decorator.contextType, expected.decorator.contextType)
			assert.Equal(t, result.diagnosticCount, expected.diagnosticCount, "Expected no semantic diagnostics")
		})
	}
}
