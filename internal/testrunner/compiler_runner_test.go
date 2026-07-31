package testrunner

import (
	"path/filepath"
	"testing"

	"github.com/microsoft/typescript-go/internal/bundled"
	"github.com/microsoft/typescript-go/internal/collections"
	"github.com/microsoft/typescript-go/internal/repo"
	"github.com/microsoft/typescript-go/internal/testutil/jstest"
	"github.com/microsoft/typescript-go/internal/tspath"
	"gotest.tools/v3/assert"
)

// Runs the new compiler tests and produces baselines (e.g. `test1.symbols`).
func TestLocal(t *testing.T) { runCompilerTests(t, false) } //nolint:paralleltest

// Runs the old compiler tests, and produces new baselines (e.g. `test1.symbols`)
// and a diff between the new and old baselines (e.g. `test1.symbols.diff`).
func TestSubmodule(t *testing.T) { runCompilerTests(t, true) } //nolint:paralleltest

func TestStandardMethodDecoratorAdapterRuntime(t *testing.T) {
	t.Parallel()
	jstest.SkipIfNoNodeJS(t)

	filename := filepath.Join(repo.TestDataPath(), "tests", "cases", "compiler", "standardMethodDecoratorAdapter.ts")
	test := getCompilerFileBasedTest(t, filename)
	payload := makeUnitsFromTest(test.content, test.filename)
	assert.Equal(t, 1, len(payload.testUnitData))

	sourceUnit := payload.testUnitData[0]
	compilerTest := newCompilerTest(t, tspath.GetBaseFileName(filename), filename, &payload, nil)
	output := compilerTest.result.GetOutput(sourceUnit.name, "js")
	assert.Assert(t, output != nil, "missing JavaScript output for %s", sourceUnit.name)

	result, err := jstest.EvalNodeScript[string](t, output.Content, t.TempDir())
	assert.NilError(t, err)
	assert.Equal(t, "12|outputOnly:12|combined:28", result)
}

func TestStandardMethodDecoratorFactoryRuntime(t *testing.T) {
	t.Parallel()
	jstest.SkipIfNoNodeJS(t)

	filename := filepath.Join(repo.TestDataPath(), "tests", "cases", "compiler", "standardMethodDecoratorFactory.ts")
	test := getCompilerFileBasedTest(t, filename)
	payload := makeUnitsFromTest(test.content, test.filename)
	assert.Equal(t, 1, len(payload.testUnitData))

	sourceUnit := payload.testUnitData[0]
	compilerTest := newCompilerTest(t, tspath.GetBaseFileName(filename), filename, &payload, nil)
	output := compilerTest.result.GetOutput(sourceUnit.name, "js")
	assert.Assert(t, output != nil, "missing JavaScript output for %s", sourceUnit.name)

	result, err := jstest.EvalNodeScript[string](t, output.Content, t.TempDir())
	assert.NilError(t, err)
	assert.Equal(t, "48|abc:outputChanged:12|outer:stacked:true:3|outer:stacked:true:4", result)
}

func TestStandardMethodDecoratorStaticAndPrivateRuntime(t *testing.T) {
	t.Parallel()
	jstest.SkipIfNoNodeJS(t)

	filename := filepath.Join(repo.TestDataPath(), "tests", "cases", "compiler", "standardMethodDecoratorStaticAndPrivateRuntime.ts")
	test := getCompilerFileBasedTest(t, filename)
	payload := makeUnitsFromTest(test.content, test.filename)
	assert.Equal(t, 1, len(payload.testUnitData))

	sourceUnit := payload.testUnitData[0]
	compilerTest := newCompilerTest(t, tspath.GetBaseFileName(filename), filename, &payload, nil)
	output := compilerTest.result.GetOutput(sourceUnit.name, "js")
	assert.Assert(t, output != nil, "missing JavaScript output for %s", sourceUnit.name)

	result, err := jstest.EvalNodeScript[string](t, output.Content, t.TempDir())
	assert.NilError(t, err)
	assert.Equal(t, "staticOuter:staticMethod:true:false:constructor:staticInner:staticMethod:true:false:constructor:10|protectedMethod:false:false:instance:4|typeScriptPrivateMethod:false:false:instance:6|#hashPrivateMethod:false:true:instance:8|staticInner:protectedStaticMethod:true:false:constructor:12|staticInner:typeScriptPrivateStaticMethod:true:false:constructor:14|staticInner:#hashPrivateStaticMethod:true:true:constructor:16", result)
}

func runCompilerTests(t *testing.T, isSubmodule bool) {
	t.Parallel()

	if isSubmodule {
		repo.SkipIfNoTypeScriptSubmodule(t)
	}

	if !bundled.Embedded {
		// Without embedding, we'd need to read all of the lib files out from disk into the MapFS.
		// Just skip this for now.
		t.Skip("bundled files are not embedded")
	}

	runners := []*CompilerBaselineRunner{
		NewCompilerBaselineRunner(TestTypeRegression, isSubmodule),
		NewCompilerBaselineRunner(TestTypeConformance, isSubmodule),
	}

	var seenTests collections.Set[string]
	for _, runner := range runners {
		for _, test := range runner.EnumerateTestFiles() {
			test = tspath.GetBaseFileName(test)
			assert.Assert(t, !seenTests.Has(test), "Duplicate test file: %s", test)
			seenTests.Add(test)
		}
	}

	for _, runner := range runners {
		runner.RunTests(t)
	}
}
