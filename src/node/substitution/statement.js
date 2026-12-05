"use strict";

import { arrayUtilities } from "necessary";

import SubstitutionNode from "../../node/substitution";

import { STATEMENT_RULE_NAME } from "../../ruleNames";

const { first, last } = arrayUtilities;

export default class StatementSubstitutionNode extends SubstitutionNode {
  isSolved() {
    let solved = true;

    const substitutionNode = this.getSubstitutionNode();

    if (substitutionNode !== null) {
      solved = false;
    }

    return solved;
  }

  getSubstitutionNode() {
    const targetStatementNode = this.getTargetStatementNode(),
          substitutionNode = targetStatementNode.getSubstitutionNode();

    return substitutionNode;
  }

  getTermSubstitutionNode() {
    const targetStatementNode = this.getTargetStatementNode(),
          termSubstitutionNode = targetStatementNode.getTermSubstitutionNode();

    return termSubstitutionNode;
  }

  getTargetStatementNode() {
    const lastStatementNode = this.getLastStatementNode(),
          targetStatementNode = lastStatementNode; ///

    return targetStatementNode;
  }

  getReplacementStatementNode() {
    const firstStatementNode = this.getFirstStatementNode(),
          replacementStatementNode = firstStatementNode; ///

    return replacementStatementNode;
  }

  getLastStatementNode() {
    const ruleName = STATEMENT_RULE_NAME,
          statementNodes = this.getNodesByRuleName(ruleName),
          lastStatementNode = last(statementNodes);

    return lastStatementNode;
  }

  getFirstStatementNode() {
    const ruleName = STATEMENT_RULE_NAME,
          statementNodes = this.getNodesByRuleName(ruleName),
          firstStatementNode = first(statementNodes);

    return firstStatementNode;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return SubstitutionNode.fromRuleNameChildNodesPrecedenceAndOpacity(StatementSubstitutionNode, ruleName, childNodes, precedence, opacity); }
}
