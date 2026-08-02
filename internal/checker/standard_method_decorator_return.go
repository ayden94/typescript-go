package checker

import "github.com/microsoft/typescript-go/internal/ast"

type StandardMethodDecoratorFallbackProvenance byte

const (
	StandardMethodDecoratorFallbackProvenanceNone StandardMethodDecoratorFallbackProvenance = iota
	StandardMethodDecoratorFallbackProvenanceExplicit
	StandardMethodDecoratorFallbackProvenanceIndeterminate
)

type StandardMethodDecoratorSignatureCacheKey struct {
	signature *Signature
	decorator *ast.Node
}

type standardMethodDecoratorTypeNodeReference struct {
	node          *ast.Node
	substitutions map[*ast.Symbol]standardMethodDecoratorTypeNodeReference
}

func (c *Checker) standardMethodDecoratorSignatureFallbackProvenance(signature *Signature, decorator *ast.Node) StandardMethodDecoratorFallbackProvenance {
	if c.strictNullChecks || signature == nil {
		return StandardMethodDecoratorFallbackProvenanceNone
	}
	key := StandardMethodDecoratorSignatureCacheKey{signature: signature, decorator: decorator}
	links := c.standardMethodDecoratorSignatureLinks.Get(key)
	if links.fallbackProvenanceComputed {
		return links.fallbackProvenance
	}
	links.fallbackProvenance = c.standardMethodDecoratorSignatureFallbackProvenanceWorker(signature, decorator)
	links.fallbackProvenanceComputed = true
	return links.fallbackProvenance
}

func (c *Checker) standardMethodDecoratorSignatureFallbackProvenanceWorker(signature *Signature, decorator *ast.Node) StandardMethodDecoratorFallbackProvenance {
	for signature != nil {
		declaration := signature.Declaration()
		if declaration != nil {
			if declaration.Type() != nil {
				traversal := newStandardMethodDecoratorFallbackTraversal(c)
				return traversal.provenance(standardMethodDecoratorTypeNodeReference{
					node:          declaration.Type(),
					substitutions: c.standardMethodDecoratorSignatureSubstitutions(signature, declaration, decorator),
				})
			}
			return c.standardMethodDecoratorFunctionFallbackProvenance(declaration)
		}
		signature = signature.Target()
	}
	return StandardMethodDecoratorFallbackProvenanceNone
}

func (c *Checker) standardMethodDecoratorSignatureSubstitutions(signature *Signature, declaration *ast.Node, decorator *ast.Node) map[*ast.Symbol]standardMethodDecoratorTypeNodeReference {
	explicitTypeArguments := standardMethodDecoratorExplicitTypeArguments(decorator)
	if signature.mapper == nil && len(explicitTypeArguments) == 0 {
		return nil
	}
	substitutions := make(map[*ast.Symbol]standardMethodDecoratorTypeNodeReference)
	for index, parameter := range declaration.TypeParameters() {
		symbol := c.getSymbolOfDeclaration(parameter)
		if index < len(explicitTypeArguments) {
			substitutions[symbol] = standardMethodDecoratorTypeNodeReference{node: explicitTypeArguments[index], substitutions: substitutions}
			continue
		}
		defaultTypeNode := parameter.AsTypeParameterDeclaration().DefaultType
		if defaultTypeNode == nil || signature.mapper == nil {
			continue
		}
		typeParameter := c.getDeclaredTypeOfTypeParameter(symbol)
		if c.standardMethodDecoratorTypeParameterIsInferred(typeParameter, declaration) ||
			!c.isTypeIdenticalTo(c.instantiateType(typeParameter, signature.mapper), c.getTypeFromTypeNode(defaultTypeNode)) {
			continue
		}
		substitutions[symbol] = standardMethodDecoratorTypeNodeReference{node: defaultTypeNode, substitutions: substitutions}
	}
	return substitutions
}

func standardMethodDecoratorExplicitTypeArguments(decorator *ast.Node) []*ast.Node {
	if decorator == nil || !ast.IsDecorator(decorator) {
		return nil
	}
	expression := ast.SkipParentheses(decorator.Expression())
	switch expression.Kind {
	case ast.KindCallExpression, ast.KindExpressionWithTypeArguments:
		return expression.TypeArguments()
	default:
		return nil
	}
}

func (c *Checker) standardMethodDecoratorTypeParameterIsInferred(typeParameter *Type, declaration *ast.Node) bool {
	for _, parameter := range declaration.Parameters() {
		if c.isTypeParameterPossiblyReferenced(typeParameter, parameter) {
			return true
		}
	}
	return false
}

func (c *Checker) standardMethodDecoratorFunctionFallbackProvenance(declaration *ast.Node) StandardMethodDecoratorFallbackProvenance {
	body := declaration.Body()
	if body == nil {
		return StandardMethodDecoratorFallbackProvenanceNone
	}
	if !ast.IsBlock(body) {
		if c.standardMethodDecoratorExpressionProducesUndefined(body) {
			return StandardMethodDecoratorFallbackProvenanceExplicit
		}
		return StandardMethodDecoratorFallbackProvenanceNone
	}
	if c.functionHasImplicitReturn(declaration) {
		return StandardMethodDecoratorFallbackProvenanceExplicit
	}
	if ast.ForEachReturnStatement(body, func(statement *ast.Node) bool {
		return statement.Expression() == nil || c.standardMethodDecoratorExpressionProducesUndefined(statement.Expression())
	}) {
		return StandardMethodDecoratorFallbackProvenanceExplicit
	}
	return StandardMethodDecoratorFallbackProvenanceNone
}

func (c *Checker) standardMethodDecoratorExpressionProducesUndefined(expression *ast.Node) bool {
	expression = ast.SkipParentheses(expression)
	if ast.IsIdentifier(expression) && c.getResolvedSymbol(expression) == c.undefinedSymbol {
		return true
	}
	if ast.IsVoidExpression(expression) {
		return true
	}
	if ast.IsConditionalExpression(expression) {
		conditional := expression.AsConditionalExpression()
		return c.standardMethodDecoratorExpressionProducesUndefined(conditional.WhenTrue) ||
			c.standardMethodDecoratorExpressionProducesUndefined(conditional.WhenFalse)
	}
	return c.getTypeOfExpression(expression).flags == TypeFlagsUndefined
}
