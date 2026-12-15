"use strict";

import elements from "../elements";

export function mergeEquivalences(equivalencesA, equivalencesB, context) {
  equivalencesA = [  ///
    ...equivalencesA
  ];

  equivalencesB.forEach((equivalenceB) => {
    equivalencesA = mergeEquivalence(equivalencesA, equivalenceB, context);
  });

  return equivalencesA;
}

export function equivalencesFromEquality(equality, context) {
  const { Equivalence } = elements,
        eaulivalence = Equivalence.fromEquality(equality, context),
        equivalences = [
          eaulivalence
        ];

  return equivalences;
}

export function findEquivalenceByTermNode(equivalences, termNode) {
  const equivalence = equivalences.find((equivalence) => {
    const termEquates = equivalence.matchTermNode(termNode);

    if (termEquates) {
      return true;
    }
  }) || null;

  return equivalence;
}

function mergeEquivalence(equivalencesA, equivalenceB, context) {
  const mergedEquivalences = [];

  equivalencesA.forEach((equivalenceA) => {
    const equivalenceBDisjointFromEquivalenceA = equivalenceB.isDisjointFrom(equivalenceA);

    if (equivalenceBDisjointFromEquivalenceA) {
      const mergedEquivalence = equivalenceA;  ///

      mergedEquivalences.push(mergedEquivalence);
    } else {
      equivalenceB = equivalenceB.mergedWith(equivalenceA, context);
    }
  });

  const mergedEquivalence = equivalenceB;  ///

  mergedEquivalences.push(mergedEquivalence);

  equivalencesA = mergedEquivalences;  ///

  return equivalencesA;
}
