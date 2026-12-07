"use strict";

import { nodeMixins } from "occam-languages";
import { NonTerminalNode } from "occam-languages";

import { ARGUMENT_RULE_NAME, VARIABLE_RULE_NAME } from "../ruleNames";

class TermNode extends NonTerminalNode {
  isSimple() {
    let simple = false;

    const variableNode = this.getVariableNode();

    if (variableNode !== null) {
      simple = true;
    }

    return simple;
  }

  isComplex() {
    const complex = false;

    return complex;
  }

  isCompound() {
    let compound = false;

    const variableNode = this.getVariableNode();

    if (variableNode === null) {
      compound = true;
    }

    return compound;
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

  getVariableNode() {
    const ruleName = VARIABLE_RULE_NAME,
          soleVariableNode = this.getNodeByRuleName(ruleName);

    return soleVariableNode;
  }

  getVariableNodes() {
    const ruleName = VARIABLE_RULE_NAME,
          variableNodes = this.getDescendantNodesByRuleName(ruleName);

    return variableNodes;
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
