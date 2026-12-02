"use strict";

import { NonTerminalNode } from "occam-languages";

import { TYPE_TOKEN_TYPE } from "../tokenTypes";
import { TYPE_NAME_INDEX, TYPE_PREFIX_INDEX } from "../constants";

export default class PrefixedTypeNode extends NonTerminalNode {
  getString() {
    const typePrefix = this.getTypePrefix(),
          typeName = this.getTypeName(),
          string = `${typePrefix}${typeName}`;

    return string;
  }

  getTypeName() {
    let typeName;

    const tokenType = TYPE_TOKEN_TYPE;

    this.someTerminalNode((terminalNode, index) => {
      if (index === TYPE_NAME_INDEX) {
        const content = terminalNode.getContent();

        typeName = content; ///

        return true;
      }
    }, tokenType);

    return typeName;
  }

  getTypePrefix() {
    let typePrefix;

    const tokenType = TYPE_TOKEN_TYPE;

    this.someTerminalNode((terminalNode, index) => {
      if (index === TYPE_PREFIX_INDEX) {
        const content = terminalNode.getContent();

        typePrefix = content; ///

        return true;
      }
    }, tokenType);

    return typePrefix;
  }

  static fromRuleNameChildNodesPrecedenceAndOpacity(ruleName, childNodes, precedence, opacity) { return NonTerminalNode.fromRuleNameChildNodesPrecedenceAndOpacity(PrefixedTypeNode, ruleName, childNodes, precedence, opacity); }
}
