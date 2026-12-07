"use strict";

import { arrayUtilities } from "necessary";

const { compress } = arrayUtilities;

export function variableFromTerm(term, context) {
  let variable = null;

  const termNode = term.getNode(),
        variableNode = termNode.getVariableNode();

  if (variableNode !== null) {
    variable = variableFromVariableNode(variableNode, context);
  }

  return variable;
}

export function variablesFromTerm(term, context) {
  const termNode = term.getNode(),
        variableNodes = termNode.getVariableNodes(),
        variables = variableNodes.map((variableNode) => {
          const variable = variableFromVariableNode(variableNode, context);

          return variable;
        });

  compress(variables, (variableA, variableB) => {
    if (variableA !== variableB) {
      return true;
    }
  });

  return variables;
}

function variableFromVariableNode(variableNode, context) {
  const variableIdentifier = variableNode.getVariableIdentifier(),
        declaredVariable = context.findDeclaredVariableByVariableIdentifier(variableIdentifier),
        variable = declaredVariable;  ///

  return variable;
}
