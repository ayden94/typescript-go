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

// allow: SIZE_OK - one cohesive atomic/query-order regression owns this file.
func TestStandardMethodDecoratorStackQueryOrder(t *testing.T) {
	t.Parallel()

	const source = `
function inner<This>(
	value: (value: number) => number,
	context: ClassMethodDecoratorContext<This, (value: number) => number>,
): (value: string) => boolean {
	return (_value: string) => true;
}

function outer<This, Value extends (this: This, ...args: any[]) => unknown>(
	value: Value,
	context: ClassMethodDecoratorContext<This, Value>,
): (value: Date) => "final" {
	return (_value: Date) => "final";
}

function staticInner<This>(
	value: (value: boolean) => boolean,
	context: ClassMethodDecoratorContext<This, (value: boolean) => boolean>,
): (value: number) => string {
	return (value: number) => value.toString();
}

function staticOuter<This>(
	value: (value: number) => string,
	context: ClassMethodDecoratorContext<This, (value: number) => string>,
): (value: RegExp) => "static-final" {
	return (_value: RegExp) => "static-final";
}

class Example {
	@staticOuter
	@staticInner
	static staticMethod(value: boolean): boolean {
		return value;
	}

	@outer
	@inner
	method(value: number): number {
		return value;
	}
}
`

	type decoratorStage struct {
		valueType   string
		contextType string
	}
	type observation struct {
		methodType       string
		inner            decoratorStage
		outer            decoratorStage
		staticMethodType string
		staticInner      decoratorStage
		staticOuter      decoratorStage
		diagnosticCount  int
	}
	type fixture struct {
		program      *compiler.Program
		file         *ast.SourceFile
		method       *ast.Node
		outer        *ast.Node
		inner        *ast.Node
		staticMethod *ast.Node
		staticOuter  *ast.Node
		staticInner  *ast.Node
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
		class := file.Statements.Nodes[4]
		if !ast.IsClassDeclaration(class) {
			t.Fatalf("Expected class declaration, got %s", class.KindString())
		}
		staticMethod := class.AsClassDeclaration().Members.Nodes[0]
		method := class.AsClassDeclaration().Members.Nodes[1]
		if !ast.IsMethodDeclaration(staticMethod) || !ast.IsMethodDeclaration(method) {
			t.Fatal("Expected static and instance method declarations")
		}
		staticDecorators := staticMethod.Decorators()
		decorators := method.Decorators()
		if len(staticDecorators) != 2 || len(decorators) != 2 {
			t.Fatalf("Expected two decorators on each method, got %d and %d", len(staticDecorators), len(decorators))
		}
		return fixture{
			program:      program,
			file:         file,
			method:       method,
			outer:        decorators[0],
			inner:        decorators[1],
			staticMethod: staticMethod,
			staticOuter:  staticDecorators[0],
			staticInner:  staticDecorators[1],
		}
	}
	withChecker := func(t *testing.T, fixture fixture, query func(*checker.Checker)) {
		c, done := fixture.program.GetTypeCheckerForFileExclusive(t.Context(), fixture.file)
		defer done()
		query(c)
	}
	observeDecorator := func(c *checker.Checker, decorator *ast.Node) decoratorStage {
		signature := c.GetResolvedSignature(decorator)
		return decoratorStage{
			valueType:   c.TypeToString(c.GetTypeAtPosition(signature, 0)),
			contextType: c.TypeToString(c.GetTypeAtPosition(signature, 1)),
		}
	}
	observeMethod := func(t *testing.T, c *checker.Checker, method *ast.Node) string {
		symbol := c.GetSymbolAtLocation(method.Name())
		if symbol == nil {
			t.Fatal("Expected method symbol")
		}
		return c.TypeToString(c.GetTypeOfSymbolAtLocation(symbol, method.Name()))
	}
	runSemanticDiagnostics := func(t *testing.T, fixture fixture) int {
		return len(fixture.program.GetSemanticDiagnostics(t.Context(), fixture.file))
	}

	expected := observation{
		methodType: `(value: Date) => "final"`,
		inner: decoratorStage{
			valueType:   "(value: number) => number",
			contextType: "ClassMethodDecoratorContext<Example, (value: number) => number>",
		},
		outer: decoratorStage{
			valueType:   "(value: string) => boolean",
			contextType: "ClassMethodDecoratorContext<Example, (value: string) => boolean>",
		},
		staticMethodType: `(value: RegExp) => "static-final"`,
		staticInner: decoratorStage{
			valueType:   "(value: boolean) => boolean",
			contextType: "ClassMethodDecoratorContext<typeof Example, (value: boolean) => boolean>",
		},
		staticOuter: decoratorStage{
			valueType:   "(value: number) => string",
			contextType: "ClassMethodDecoratorContext<typeof Example, (value: number) => string>",
		},
		diagnosticCount: 0,
	}
	queryOrders := []struct {
		name  string
		query func(*testing.T, fixture) observation
	}{
		{
			name: "outer-first",
			query: func(t *testing.T, fixture fixture) observation {
				var result observation
				withChecker(t, fixture, func(c *checker.Checker) {
					result.outer = observeDecorator(c, fixture.outer)
					result.inner = observeDecorator(c, fixture.inner)
					result.methodType = observeMethod(t, c, fixture.method)
					result.staticOuter = observeDecorator(c, fixture.staticOuter)
					result.staticInner = observeDecorator(c, fixture.staticInner)
					result.staticMethodType = observeMethod(t, c, fixture.staticMethod)
				})
				result.diagnosticCount = runSemanticDiagnostics(t, fixture)
				return result
			},
		},
		{
			name: "static-stack-first",
			query: func(t *testing.T, fixture fixture) observation {
				var result observation
				withChecker(t, fixture, func(c *checker.Checker) {
					result.staticOuter = observeDecorator(c, fixture.staticOuter)
					result.staticInner = observeDecorator(c, fixture.staticInner)
					result.staticMethodType = observeMethod(t, c, fixture.staticMethod)
					result.outer = observeDecorator(c, fixture.outer)
					result.inner = observeDecorator(c, fixture.inner)
					result.methodType = observeMethod(t, c, fixture.method)
				})
				result.diagnosticCount = runSemanticDiagnostics(t, fixture)
				return result
			},
		},
		{
			name: "inner-first",
			query: func(t *testing.T, fixture fixture) observation {
				var result observation
				withChecker(t, fixture, func(c *checker.Checker) {
					result.inner = observeDecorator(c, fixture.inner)
					result.outer = observeDecorator(c, fixture.outer)
					result.methodType = observeMethod(t, c, fixture.method)
					result.staticInner = observeDecorator(c, fixture.staticInner)
					result.staticOuter = observeDecorator(c, fixture.staticOuter)
					result.staticMethodType = observeMethod(t, c, fixture.staticMethod)
				})
				result.diagnosticCount = runSemanticDiagnostics(t, fixture)
				return result
			},
		},
		{
			name: "method-types-first",
			query: func(t *testing.T, fixture fixture) observation {
				var result observation
				withChecker(t, fixture, func(c *checker.Checker) {
					result.methodType = observeMethod(t, c, fixture.method)
					result.staticMethodType = observeMethod(t, c, fixture.staticMethod)
					result.outer = observeDecorator(c, fixture.outer)
					result.inner = observeDecorator(c, fixture.inner)
					result.staticOuter = observeDecorator(c, fixture.staticOuter)
					result.staticInner = observeDecorator(c, fixture.staticInner)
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
					result.outer = observeDecorator(c, fixture.outer)
					result.inner = observeDecorator(c, fixture.inner)
					result.methodType = observeMethod(t, c, fixture.method)
					result.staticOuter = observeDecorator(c, fixture.staticOuter)
					result.staticInner = observeDecorator(c, fixture.staticInner)
					result.staticMethodType = observeMethod(t, c, fixture.staticMethod)
				})
				return result
			},
		},
	}

	for _, queryOrder := range queryOrders {
		t.Run(queryOrder.name, func(t *testing.T) {
			t.Parallel()

			result := queryOrder.query(t, newFixture(t))
			assert.Equal(t, result.methodType, expected.methodType)
			assert.Equal(t, result.inner.valueType, expected.inner.valueType)
			assert.Equal(t, result.inner.contextType, expected.inner.contextType)
			assert.Equal(t, result.outer.valueType, expected.outer.valueType)
			assert.Equal(t, result.outer.contextType, expected.outer.contextType)
			assert.Equal(t, result.staticMethodType, expected.staticMethodType)
			assert.Equal(t, result.staticInner.valueType, expected.staticInner.valueType)
			assert.Equal(t, result.staticInner.contextType, expected.staticInner.contextType)
			assert.Equal(t, result.staticOuter.valueType, expected.staticOuter.valueType)
			assert.Equal(t, result.staticOuter.contextType, expected.staticOuter.contextType)
			assert.Equal(t, result.diagnosticCount, expected.diagnosticCount, "Expected no semantic diagnostics")
		})
	}
}
