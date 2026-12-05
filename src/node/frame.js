"use strict";

import { NonTerminalNode } from "occam-languages";

import { ASSUMPTION_RULE_NAME, METAVARIABLE_RULE_NAME } from "../ruleNames";

export default class FrameNode extends NonTerminalNode {
  isUnassuming() {
    let unassuming = false;

    const metavariableNode = this.getMetavariableNode();

    if (metavariableNode !== null) {
      const assumptionNodes = this.getAssumptionNodes(),
            assumptionNodesLength = assumptionNodes.length;

      if (assumptionNodesLength === 0) {
        unassuming = true;
      }
    }

    return unassuming;
  }

  getAssumptionNodes() {
    const ruleName = ASSUMPTION_RULE_NAME,
          declarationNodes = this.getNodesByRuleName(ruleName);

    return declarationNodes;
  }

  getMetavariableNode() {
    const ruleName = METAVARIABLE_RULE_NAME,
          metavariableNode = this.getNodeByRuleName(ruleName);

    return metavariableNode;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(FrameNode, ruleName, childNodes, precedence, opacity); }
}
