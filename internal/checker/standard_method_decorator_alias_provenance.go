package checker

import (
	"maps"
	"strconv"
	"strings"

	"github.com/microsoft/typescript-go/internal/ast"
)

const standardMethodDecoratorFallbackTraversalBudget = 128

type standardMethodDecoratorAliasInstantiation struct {
	symbol    *ast.Symbol
	arguments string
}

type standardMethodDecoratorFallbackTraversal struct {
	checker   *Checker
	seen      map[standardMethodDecoratorAliasInstantiation]struct{}
	remaining int
}

func newStandardMethodDecoratorFallbackTraversal(checker *Checker) standardMethodDecoratorFallbackTraversal {
	return standardMethodDecoratorFallbackTraversal{
		checker:   checker,
		seen:      make(map[standardMethodDecoratorAliasInstantiation]struct{}),
		remaining: standardMethodDecoratorFallbackTraversalBudget,
	}
}

func (t *standardMethodDecoratorFallbackTraversal) consume() bool {
	if t.remaining == 0 {
		return false
	}
	t.remaining--
	return true
}

func (t *standardMethodDecoratorFallbackTraversal) provenance(reference standardMethodDecoratorTypeNodeReference) StandardMethodDecoratorFallbackProvenance {
	if !t.consume() {
		return StandardMethodDecoratorFallbackProvenanceIndeterminate
	}
	typeNode := reference.node
	for ast.IsParenthesizedTypeNode(typeNode) {
		typeNode = typeNode.Type()
	}
	if typeNode.Kind == ast.KindUndefinedKeyword {
		return StandardMethodDecoratorFallbackProvenanceExplicit
	}
	if ast.IsUnionTypeNode(typeNode) {
		result := StandardMethodDecoratorFallbackProvenanceNone
		for _, constituent := range typeNode.AsUnionTypeNode().Types.Nodes {
			result = combineStandardMethodDecoratorFallbackProvenance(result, t.provenance(standardMethodDecoratorTypeNodeReference{node: constituent, substitutions: reference.substitutions}))
			if result == StandardMethodDecoratorFallbackProvenanceExplicit {
				return result
			}
		}
		return result
	}
	if ast.IsConditionalTypeNode(typeNode) {
		conditional := typeNode.AsConditionalTypeNode()
		return combineStandardMethodDecoratorFallbackProvenance(
			t.provenance(standardMethodDecoratorTypeNodeReference{node: conditional.TrueType, substitutions: reference.substitutions}),
			t.provenance(standardMethodDecoratorTypeNodeReference{node: conditional.FalseType, substitutions: reference.substitutions}),
		)
	}
	if ast.IsIndexedAccessTypeNode(typeNode) {
		return StandardMethodDecoratorFallbackProvenanceIndeterminate
	}
	if !ast.IsTypeReferenceNode(typeNode) {
		return StandardMethodDecoratorFallbackProvenanceNone
	}
	symbol := t.checker.resolveTypeReferenceName(typeNode, ast.SymbolFlagsType, true)
	if substitution, ok := reference.substitutions[symbol]; ok {
		return t.provenance(substitution)
	}
	if symbol == nil || symbol.Flags&ast.SymbolFlagsTypeAlias == 0 {
		return StandardMethodDecoratorFallbackProvenanceNone
	}
	declaration := t.typeAliasDeclaration(symbol)
	if declaration == nil {
		return StandardMethodDecoratorFallbackProvenanceNone
	}
	substitutions, arguments, complete := t.aliasSubstitutions(typeNode, declaration, reference.substitutions)
	if !complete {
		return StandardMethodDecoratorFallbackProvenanceIndeterminate
	}
	key := standardMethodDecoratorAliasInstantiation{symbol: symbol, arguments: arguments}
	if _, seen := t.seen[key]; seen {
		return StandardMethodDecoratorFallbackProvenanceNone
	}
	t.seen[key] = struct{}{}
	return t.provenance(standardMethodDecoratorTypeNodeReference{node: declaration.Type(), substitutions: substitutions})
}

func combineStandardMethodDecoratorFallbackProvenance(left StandardMethodDecoratorFallbackProvenance, right StandardMethodDecoratorFallbackProvenance) StandardMethodDecoratorFallbackProvenance {
	if left == StandardMethodDecoratorFallbackProvenanceExplicit || right == StandardMethodDecoratorFallbackProvenanceExplicit {
		return StandardMethodDecoratorFallbackProvenanceExplicit
	}
	if left == StandardMethodDecoratorFallbackProvenanceIndeterminate || right == StandardMethodDecoratorFallbackProvenanceIndeterminate {
		return StandardMethodDecoratorFallbackProvenanceIndeterminate
	}
	return StandardMethodDecoratorFallbackProvenanceNone
}

func (t *standardMethodDecoratorFallbackTraversal) typeAliasDeclaration(symbol *ast.Symbol) *ast.Node {
	for _, declaration := range symbol.Declarations {
		if ast.IsTypeOrJSTypeAliasDeclaration(declaration) {
			return declaration
		}
	}
	return nil
}

func (t *standardMethodDecoratorFallbackTraversal) aliasSubstitutions(typeNode *ast.Node, declaration *ast.Node, outer map[*ast.Symbol]standardMethodDecoratorTypeNodeReference) (map[*ast.Symbol]standardMethodDecoratorTypeNodeReference, string, bool) {
	substitutions := make(map[*ast.Symbol]standardMethodDecoratorTypeNodeReference, len(outer)+len(declaration.TypeParameters()))
	maps.Copy(substitutions, outer)
	typeArguments := typeNode.TypeArguments()
	argumentKeys := make([]string, 0, len(declaration.TypeParameters()))
	for index, parameter := range declaration.TypeParameters() {
		var argument *ast.Node
		if index < len(typeArguments) {
			argument = typeArguments[index]
		} else {
			argument = parameter.AsTypeParameterDeclaration().DefaultType
		}
		if argument == nil {
			argumentKeys = append(argumentKeys, "-")
			continue
		}
		reference := standardMethodDecoratorTypeNodeReference{node: argument, substitutions: substitutions}
		substitutions[t.checker.getSymbolOfDeclaration(parameter)] = reference
		key, complete := t.instantiationKey(reference, make(map[*ast.Symbol]struct{}))
		if !complete {
			return nil, "", false
		}
		argumentKeys = append(argumentKeys, key)
	}
	return substitutions, strings.Join(argumentKeys, ","), true
}

func (t *standardMethodDecoratorFallbackTraversal) instantiationKey(reference standardMethodDecoratorTypeNodeReference, resolving map[*ast.Symbol]struct{}) (string, bool) {
	if !t.consume() {
		return "", false
	}
	typeNode := reference.node
	for ast.IsParenthesizedTypeNode(typeNode) {
		typeNode = typeNode.Type()
	}
	if ast.IsTypeReferenceNode(typeNode) {
		symbol := t.checker.resolveTypeReferenceName(typeNode, ast.SymbolFlagsType, true)
		if symbol == nil {
			return "n" + strconv.FormatUint(uint64(ast.GetNodeId(typeNode)), 10), true
		}
		if substitution, ok := reference.substitutions[symbol]; ok {
			if _, active := resolving[symbol]; active {
				return "p" + strconv.FormatUint(uint64(ast.GetSymbolId(symbol)), 10), true
			}
			resolving[symbol] = struct{}{}
			key, complete := t.instantiationKey(substitution, resolving)
			delete(resolving, symbol)
			return key, complete
		}
		argumentKeys := make([]string, len(typeNode.TypeArguments()))
		for index, argument := range typeNode.TypeArguments() {
			key, complete := t.instantiationKey(standardMethodDecoratorTypeNodeReference{node: argument, substitutions: reference.substitutions}, resolving)
			if !complete {
				return "", false
			}
			argumentKeys[index] = key
		}
		return "r" + strconv.FormatUint(uint64(ast.GetSymbolId(symbol)), 10) + "<" + strings.Join(argumentKeys, ",") + ">", true
	}
	if ast.IsUnionTypeNode(typeNode) {
		constituentKeys := make([]string, len(typeNode.AsUnionTypeNode().Types.Nodes))
		for index, constituent := range typeNode.AsUnionTypeNode().Types.Nodes {
			key, complete := t.instantiationKey(standardMethodDecoratorTypeNodeReference{node: constituent, substitutions: reference.substitutions}, resolving)
			if !complete {
				return "", false
			}
			constituentKeys[index] = key
		}
		return "u<" + strings.Join(constituentKeys, ",") + ">", true
	}
	if ast.IsConditionalTypeNode(typeNode) {
		conditional := typeNode.AsConditionalTypeNode()
		typeNodes := []*ast.Node{conditional.CheckType, conditional.ExtendsType, conditional.TrueType, conditional.FalseType}
		keys := make([]string, len(typeNodes))
		for index, node := range typeNodes {
			key, complete := t.instantiationKey(standardMethodDecoratorTypeNodeReference{node: node, substitutions: reference.substitutions}, resolving)
			if !complete {
				return "", false
			}
			keys[index] = key
		}
		return "c<" + strings.Join(keys, ",") + ">", true
	}
	return "n" + strconv.FormatUint(uint64(ast.GetNodeId(typeNode)), 10), true
}
