"use strict";

import { arrayUtilities } from "necessary";

import SubstitutionNode from "../../node/substitution";

import { TERM_RULE_NAME } from "../../ruleNames";

const { first, last } = arrayUtilities;

export default class TermSubstitutionNode extends SubstitutionNode {
  getTargetTermNode() {
    const lastTermNode = this.getLastTermNode(),
          targetTermNode = lastTermNode; ///

    return targetTermNode;
  }

  getReplacementTermNode() {
    const firstTermNode = this.getFirstTermNode(),
          replacementTermNode = firstTermNode; ///

    return replacementTermNode;
  }

  getLastTermNode() {
    const ruleName = TERM_RULE_NAME,
          termNodes = this.getNodesByRuleName(ruleName),
          lastTermNode = last(termNodes);

    return lastTermNode;
  }

  getFirstTermNode() {
    const ruleName = TERM_RULE_NAME,
          termNodes = this.getNodesByRuleName(ruleName),
          firstTermNode = first(termNodes);

    return firstTermNode;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return SubstitutionNode.fromRuleNameChildNodesPrecedenceAndOpacity(TermSubstitutionNode, ruleName, childNodes, precedence, opacity); }
}

