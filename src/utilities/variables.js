"use strict";

import { arrayUtilities } from "necessary";

import { variablesFromTerm } from "../utilities/equivalence";

const { compress } = arrayUtilities;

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

function definedVariablesFromGroundedTerms(groundedTerms, definedVariables, context) {
  groundedTerms.forEach((groundedTerm) => {
    const term = groundedTerm,  ///
          variables = variablesFromTerm(term, context);

    variables.forEach((variable) => {
      const variableEqualToDefinedVariable = definedVariables.some((definedVariable) => {
        const variableEqualToDefinedVariable = variable.isEqualTo(definedVariable);

        if (variableEqualToDefinedVariable) {
          return true;
        }
      });

      if (!variableEqualToDefinedVariable) {
        const definedVariable = variable;  ///

        definedVariables.push(definedVariable);
      }
    });
  });
}

function getGroundedTerms(definedVariables, context) {
  const groundedTerms = [],
        equivalences = context.getEquivalences();

  equivalences.forEach((equivalence) => {
    equivalence.getGroundedTerms(definedVariables, groundedTerms, context);
  });

  compressTerms(groundedTerms);

  return groundedTerms;
}

function compressTerms(terms) {
  compress(terms, (termA, termB) => {
    const termAEqualToTermB = termA.isEqualTo(termB);

    if (!termAEqualToTermB) {
      return true;
    }
  });
}