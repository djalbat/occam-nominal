"use strict";

import { nodeMixins } from "occam-languages";
import { NonTerminalNode } from "occam-languages";

import { ARGUMENT_RULE_NAME, VARIABLE_RULE_NAME } from "../ruleNames";

class TermNode extends NonTerminalNode {
  isBare() {
    let bare = false;

    const simple = this.isSimple();

    if (simple) {
      bare = true;
    }

    return bare;
  }

  isSimple() {
    let simple = false;

    const variableNode = this.getVariableNode();

    if (variableNode !== null) {
      simple = true;
    }

    return simple;
  }

  getVariableIdentifier() {
    let variableIdentifier = null;

    const simple = this.isSimple();

    if (simple) {
      const variableNode = this.getVariableNode();

      variableIdentifier = variableNode.getVariableIdentifier();
    }

    return variableIdentifier;
  }

  getSoleTermNode() {
    let soleTermNode = null;

    const soleArgumentNode = this.getSoleArgumenNode();

    if (soleArgumentNode !== null) {
      const termNode = soleArgumentNode.getTermNode();

      soleTermNode = termNode;  ///
    }

    return soleTermNode;
  }

  getVariableNodes() {
    const ruleName = VARIABLE_RULE_NAME,
          variableNodes = this.getNodesByRuleName(ruleName);

    return variableNodes;
  }

  getVariableNode() {
    const ruleName = VARIABLE_RULE_NAME,
          soleVariableNode = this.getNodeByRuleName(ruleName);

    return soleVariableNode;
  }

  getSoleArgumenNode() {
    const ruleName = ARGUMENT_RULE_NAME,
          soleArgumentNode = this.getSoleNodeByRuleName(ruleName);

    return soleArgumentNode;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(TermNode, ruleName, childNodes, precedence, opacity); }
}

Object.assign(TermNode.prototype, nodeMixins);

export default TermNode;
