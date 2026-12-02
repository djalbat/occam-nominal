"use strict";

import { NonTerminalNode } from "occam-languages";

import { TYPE_RULE_NAME, PREFIXED_TYPE_RULE_NAME } from "../ruleNames";

export default class TypeAliasNode extends NonTerminalNode {
  isImplicit() {
    const prefixedTypeNode = this.getPrefixedTypeNode(),
          implicit = (prefixedTypeNode === null);

    return implicit;
  }

  isExplicit() {
    const prefixedTypeNode = this.getPrefixedTypeNode(),
          explicit = (prefixedTypeNode !== null);

    return explicit;
  }

  getTypeName() {
    const typeNode = this.getTypeNode(),
          typeName = typeNode.getTypeName();

    return typeName;
  }

  getPrefixedTypeName() {
    let prefixedTypeName = null;

    const explicit = this.isExplicit();

    if (explicit) {
      const prefixedTypeNode = this.getPrefixedTypeNode(),
            typeName = prefixedTypeNode.getTypeName();

      prefixedTypeName = typeName;  ///
    }

    return prefixedTypeName;
  }

  getPrefixedTypePrefix() {
    let prefixedTypePrefix = null;

    const explicit = this.isExplicit();

    if (explicit) {
      const prefixedTypeNode = this.getPrefixedTypeNode(),
            typePrefix = prefixedTypeNode.getTypePrefix();

      prefixedTypePrefix = typePrefix;  ///
    }

    return prefixedTypePrefix;
  }

  getTypeNode() {
    const ruleName = TYPE_RULE_NAME,
          typeNode = this.getNodeByRuleName(ruleName);

    return typeNode;
  }

  getPrefixedTypeNode() {
    const ruleName = PREFIXED_TYPE_RULE_NAME,
          prefixedTypeNode = this.getNodeByRuleName(ruleName);

    return prefixedTypeNode;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(TypeAliasNode, ruleName, childNodes, precedence, opacity); }
}
