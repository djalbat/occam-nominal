"use strict";

import { NonTerminalNode } from "occam-languages";

import { TYPE_RULE_NAME, PREFIXED_TYPE_RULE_NAME } from "../ruleNames";

export default class TypesNode extends NonTerminalNode {
  getTypeNodes() {
    const ruleNames = [
            TYPE_RULE_NAME,
            PREFIXED_TYPE_RULE_NAME
          ],
          typeNodes = this.getNodesByRuleName(...ruleNames);

    return typeNodes;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(TypesNode, ruleName, childNodes, precedence, opacity); }
}
