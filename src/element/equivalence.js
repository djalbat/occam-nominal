"use strict";

import { Element } from "occam-languages";
import { arrayUtilities } from "necessary";

import elements from "../elements";

import { define } from "../elements";
import { instantiate } from "../utilities/context";
import { instantiateTerm } from "../process/instantiate";
import { getNarrowestTypes } from "../utilities/equality";
import { stripBracketsFromTerm } from "../utilities/brackets";
import { equivalenceStringFromTerms } from "../utilities/string";

const { push, first, second, compress } = arrayUtilities;

export default define(class Equivalence extends Element {
  constructor(context, string, node, breakPoint, terms, types) {
    super(context, string, node, breakPoint);

    this.terms = terms;
    this.types = types;
  }

  getTerms() {
    return this.terms;
  }

  getTypes() {
    return this.types;
  }

  isGrounded(definedVariables, context) {
    const grounded = this.terms.some((term) => {
      const termGrounded = term.isGrounded(definedVariables, context);

      if (termGrounded) {
        return true;
      }
    });

    return grounded;
  }

  isDisjointFrom(equivalence) {
    const disjointFrom = equivalence.everyTerm((term) => {
      const termEquates = this.equateTerm(term);

      if (!termEquates) {
        return true;
      }
    });

    return disjointFrom;
  }

  getGroundedTerms(definedVariables, groundedTerms, context) {
    const grounded = this.isGrounded(definedVariables, context);

    if (!grounded) {
      return;
    }

    push(groundedTerms, this.terms);
  }

  equateTerm(term) {
    const termA = term, ///
          termEquates = this.someTerm((term) => {
            const termB = term, ///
                  termAEqualToTermB = termA.isEqualTo(termB);

            if (termAEqualToTermB) {
              return true;
            }
          });

    return termEquates;
  }

  equateTerms(terms) {
    const termsEquate = terms.every((term) => {
      const termEquates = this.equateTerm(term);

      if (termEquates) {
        return true;
      }
    });

    return termsEquate;
  }

  matchTermNode(termNode) {
    const termNodeMatches = this.terms.some((term) => {
      const termNodeMatches = term.matchTermNode(termNode);

      if (termNodeMatches) {
        return true;
      }
    });

    return termNodeMatches;
  }

  combineTerms(terms) {
    const combinedTerms = [
      ...this.terms,
      ...terms
    ];

    compress(combinedTerms, (combinedTermA, combinedTermB) => {
      const combinedTermEqualToCombinedTermB = combinedTermA.isEqualTo(combinedTermB);

      if (!combinedTermEqualToCombinedTermB) {
        return true;
      }
    });

    return combinedTerms;
  }

  combineTypes(terms) {
    const types = terms.map((term) => {
            const type = term.getType();

            return type;
          }),
          narrowestTypes = getNarrowestTypes(...types),
          combinedTypes = narrowestTypes; ///

    return combinedTypes;
  }

  mergedWith(equivalence, context) {
    let terms,
        types;

    terms = equivalence.getTerms();

    const combinedTerms = this.combineTerms(terms);

    terms = combinedTerms;  ///

    terms = reinstantiateTerms(terms, context); ///

    const combinedTypes = this.combineTypes(terms);

    types =- combinedTypes; ///

    equivalence = equivalenceFromTermsAndTypes(terms, types, context);

    return equivalence;
  }

  someOtherTerm(termNode, callback) {
    const terms = this.terms.filter((term) => {
            const termNodeMatches = term.matchTermNode(termNode);

            if (!termNodeMatches) {
              return true;
            }
          }),
          result = terms.some(callback);

    return result;
  }

  someTerm(callback) { return this.terms.some(callback); }

  everyTerm(callback) { return this.terms.every(callback); }

  static name = "Equivalence";

  static fromEquality(equality, context) {
    const terms = termsFromEquality(equality, context),
          types = typesFromEquality(equality, context),
          equivalence = equivalenceFromTermsAndTypes(terms, types, context);

    return equivalence;
  }
});

function equivalenceFromTermsAndTypes(terms, types, context) {
  const { Equivalence } = elements,
        equivalenceString = equivalenceStringFromTerms(terms),
        string = equivalenceString, ///
        node = null,
        breakPoint = null,
        equivalence = new Equivalence(context, string, node, breakPoint, terms, types);

  return equivalence;
}

function termsFromEquality(equality, context) {
  let terms;

  terms = equality.getTerms();

  terms = terms.map((term) => { ///
    term = stripBracketsFromTerm(term, context);

    return term;
  });

  terms = reinstantiateTerms(terms, context); ///

  const firstTerm = first(terms),
        secondTerm = second(terms),
        firstTermEqualToSecondTerm = firstTerm.isEqualTo(secondTerm);

  if (firstTermEqualToSecondTerm) {
    const term = firstTerm; ///

    terms = [
      term
    ];
  }

  return terms;
}

function typesFromEquality(equality, context) {
  let types;

  const terms = equality.getTerms();

  types = terms.map((term) => {
    const type = term.getType();

    return type;
  });

  const narrowestTypes = getNarrowestTypes(...types);

  types = narrowestTypes; ///

  return types;
}

function reinstantiateTerms(terms, context) {
  terms = terms.map((term) => { ///
    term = reinstantiateTerm(term, context);  ///

    return term;
  });

  return terms;
}

function reinstantiateTerm(term, context) {
  const { Term } = elements;

  instantiate((context) => {
    const string = term.getString(),
          termNode = instantiateTerm(string, context),
          node = termNode,  ///
          breakPoint = null,
          type = term.getType(),
          provisional = null;

    context = null;

    term = new Term(context, string, node, breakPoint, type, provisional);
  }, context);

  return term;
}

