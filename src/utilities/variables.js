"use strict";

import { arrayUtilities } from "necessary";

import { variablesFromTerm } from "../utilities/equivalence";

const { first, compress } = arrayUtilities;

export function getDefinedVariables(context) {
  const definedVariables = [];

  let changed;

  do {
    changed = getDefinedVariablesPass(definedVariables, context);
  } while (changed);

  return definedVariables;
}

function getDefinedVariablesPass(definedVariables, context) {
  let definedVariablesLength;

  definedVariablesLength = definedVariables.length;

  const previousDefinedVariablesLength = definedVariablesLength,  ///
        groundedTerms = getGroundedTerms(definedVariables, context);

  definedVariablesFromGroundedTerms(groundedTerms, definedVariables, context);

  definedVariablesLength = definedVariables.length;

  const changed = (definedVariablesLength !== previousDefinedVariablesLength);

  return changed;
}

function getGroundedTerms(definedVariables, context) {
  const groundedTerms = [],
        equivalences = context.getEquivalences();

  equivalences.forEach((equivalence) => {
    equivalence.getGroundedTerms(definedVariables, groundedTerms, context);
  });

  compress(groundedTerms, (groundedTermA, groundedTermB) => {
    const groundedTermAEqualToGroundedTermB = groundedTermA.isEqualTo(groundedTermB);

    if (!groundedTermAEqualToGroundedTermB) {
      return true;
    }
  });

  return groundedTerms;
}

function definedVariablesFromGroundedTerms(groundedTerms, definedVariables, context) {
  groundedTerms.forEach((groundedTerm) => {
    const term = groundedTerm,  ///
          undefinedVariables = undefinedVariablesFromTermAndDefinedVariables(term, definedVariables, context),
          undefinedVariablesLength = undefinedVariables.length;

    if (undefinedVariablesLength === 1) {
      const firstUndefinedVariable = first(undefinedVariables),
            definedVariable = firstUndefinedVariable; ///

      definedVariables.push(definedVariable);
    }
  });
}

function undefinedVariablesFromTermAndDefinedVariables(term, definedVariables, context) {
  const variables = variablesFromTerm(term, context),
        undefinedVariables = variables.filter((variable) => {
          const variableUndefined = isVariableUndefined(variable, definedVariables);

          if (variableUndefined) {
            return true;
          }
        });

  compress(undefinedVariables, (undefinedVariableA, undefinedVariableB) => {
    const undefinedVariableAEqualToUndefinedVariableB = undefinedVariableA.isEqualTo(undefinedVariableB);

    if (!undefinedVariableAEqualToUndefinedVariableB) {
      return true;
    }
  });

  return undefinedVariables;
}

function isVariableUndefined(variable, definedVariables) {
  const variableUndefined = definedVariables.every((definedVariable) => {
    const variableEqualToDefinedVariable = variable.isEqualTo(definedVariable);

    if (!variableEqualToDefinedVariable) {
      return true;
    }
  });

  return variableUndefined;
}
