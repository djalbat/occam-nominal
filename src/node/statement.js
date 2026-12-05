"use strict";

import { nodeMixins } from "occam-languages";
import { NonTerminalNode } from "occam-languages";

import { TERM_RULE_NAME,
         FRAME_RULE_NAME,
         EQUALITY_RULE_NAME,
         METAVARIABLE_RULE_NAME,
         META_ARGUMENT_RULE_NAME,
         TYPE_ASSERTION_RULE_NAME,
         DEFINED_ASSERTION_RULE_NAME,
         TERM_SUBSTITUTION_RULE_NAME,
         PROPERTY_ASSERTION_RULE_NAME,
         SUBPROOF_ASSERTION_RULE_NAME,
         SIGNATURE_ASSERTION_RULE_NAME,
         CONTAINED_ASSERTION_RULE_NAME,
         STATEMENT_SUBSTITUTION_RULE_NAME } from "../ruleNames";

class StatementNode extends NonTerminalNode {
  isSimple() {
    let simple = false;

    const metavariableNode = this.getMetavariableNode();

    if (metavariableNode !== null) {
      const substitutionNode = this.getSubstitutionNode();

      if (substitutionNode === null) {
        simple = true;
      }
    }

    return simple;
  }

  isComplex() {
    let complex = false;

    const metavariableNode = this.getMetavariableNode();

    if (metavariableNode !== null) {
      const substitutionNode = this.getSubstitutionNode();

      if (substitutionNode !== null) {
        complex = true;
      }
    }

    return complex;
  }

  isCompound() {
    let compound = false;

    const metavariableNode = this.getMetavariableNode();

    if (metavariableNode === null) {
      compound = true;
    }

    return compound;
  }

  getSubstitutionNode() {
    const termSubstitutionNode = this.getTermSubstitutionNode(),
          substitutionNode = termSubstitutionNode;  ///

    return substitutionNode;
  }

  getSoleStatementNode() {
    let soleStatementNode = null;

    const soleMetaArgumentNode = this.getSoleMetaArgumentNode();

    if (soleMetaArgumentNode !== null) {
      soleStatementNode = soleMetaArgumentNode.getStatementNode();
    }

    return soleStatementNode;
  }

  getTermNodes() {
    const ruleName = TERM_RULE_NAME,
          termNodes = this.getDescendantNodesByRuleName(ruleName);

    return termNodes;
  }

  getFrameNodes() {
    const ruleName = FRAME_RULE_NAME,
          frameNodes = this.getDescendantNodesByRuleName(ruleName);

    return frameNodes;
  }

  getEqualityNode() {
    const ruleName = EQUALITY_RULE_NAME,
          equalityNode = this.getNodeByRuleName(ruleName);

    return equalityNode;
  }

  getMetavariableNode() {
    const ruleName = METAVARIABLE_RULE_NAME,
          metavariableNode = this.getNodeByRuleName(ruleName);

    return metavariableNode;
  }

  getTypeAssertionNode() {
    const ruleName = TYPE_ASSERTION_RULE_NAME,
          typeAssertionNode = this.getNodeByRuleName(ruleName);

    return typeAssertionNode;
  }

  getDefinedAssertionNode() {
    const ruleName = DEFINED_ASSERTION_RULE_NAME,
          definedAssertionNode = this.getNodeByRuleName(ruleName);

    return definedAssertionNode;
  }

  getTermSubstitutionNode() {
    const ruleName = TERM_SUBSTITUTION_RULE_NAME,
          termSubstitutionNode = this.getNodeByRuleName(ruleName);

    return termSubstitutionNode;
  }

  getSoleMetaArgumentNode() {
    const ruleName = META_ARGUMENT_RULE_NAME,
          soleArgumentNode = this.getSoleNodeByRuleName(ruleName);

    return soleArgumentNode;
  }

  getSubproofAssertionNode() {
    const ruleName = SUBPROOF_ASSERTION_RULE_NAME,
          subproofAssertionNode = this.getNodeByRuleName(ruleName);

    return subproofAssertionNode;
  }

  getPropertyAssertionNode() {
    const ruleName = PROPERTY_ASSERTION_RULE_NAME,
          propertyAssertionNode = this.getNodeByRuleName(ruleName);

    return propertyAssertionNode;
  }

  getContainedAssertionNode() {
    const ruleName = CONTAINED_ASSERTION_RULE_NAME,
          containedAssertionNode = this.getNodeByRuleName(ruleName);

    return containedAssertionNode;
  }

  getSignatureAssertionNode() {
    const ruleName = SIGNATURE_ASSERTION_RULE_NAME,
          signatureAssertionNode = this.getNodeByRuleName(ruleName);

    return signatureAssertionNode;
  }

  getStatementSubstitutionNode() {
    const ruleName = STATEMENT_SUBSTITUTION_RULE_NAME,
          statementSubstitutionNode = this.getNodeByRuleName(ruleName);

    return statementSubstitutionNode;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(StatementNode, ruleName, childNodes, precedence, opacity); }
}

Object.assign(StatementNode.prototype, nodeMixins);

export default StatementNode;
