"use strict";

import { arrayUtilities } from "necessary";
import { FileContext, nominalUtilities } from "occam-languages";

import NominalLexer from "../../nominal/lexer";
import NominalParser from "../../nominal/parser";

import { isolate } from "../../utilities/context";
import { verifyFile } from "../../process/verify";
import { findType, findTypes } from "../../utilities/type";
import { findMetaTypeByMetaTypeName } from "../../metaTypes";
import { typesFromJSON,
         rulesFromJSON,
         lemmasFromJSON,
         axiomsFromJSON,
         schemasFromJSON,
         typesToTypesJSON,
         theoremsFromJSON,
         rulesToRulesJSON,
         lemmasToLemmasJSON,
         axiomsToAxiomsJSON,
         generatorsFromJSON,
         conjecturesFromJSON,
         combinatorsFromJSON,
         typeAliasesFromJSON,
         typePrefixesFromJSON,
         constructorsFromJSON,
         schemasToSchemasJSON,
         theoremsToTheoremsJSON,
         typePropertiesFromJSON,
         declaredVariablesFromJSON,
         generatorsToGeneratorsJSON,
         conjecturesToConjecturesJSON,
         combinatorsToCombinatorsJSON,
         typeAliasesToTypeAliasesJSON,
         declaredMetavariablesFromJSON,
         typePrefixesToTypePrefixesJSON,
         constructorsToConstructorsJSON,
         declaredVariablesToDeclaredVariablesJSON,
         declaredMetavariablesToDeclaredMetavariablesJSON } from "../../utilities/json";

const { push } = arrayUtilities,
      { nominalLexerFromCombinedCustomGrammar, nominalParserFromCombinedCustomGrammar } = nominalUtilities;

export default class NominalFileContext extends FileContext {
  constructor(context, fileContent, filePath, tokens, node, json, lexer, parser, types, rules, axioms, lemmas, schemas, theorems, generators, conjectures, combinators, typeAliases, typePrefixes, constructors, declaredVariables, declaredMetavariables) {
    super(context, fileContent, filePath, tokens, node, json);

    this.lexer = lexer;
    this.parser = parser;
    this.context = context;
    this.filePath = filePath;
    this.tokens = tokens;
    this.node = node;
    this.types = types;
    this.rules = rules;
    this.axioms = axioms;
    this.lemmas = lemmas;
    this.schemas = schemas;
    this.theorems = theorems;
    this.generators = generators;
    this.conjectures = conjectures;
    this.combinators = combinators;
    this.typeAliases = typeAliases;
    this.typePrefixes = typePrefixes;
    this.constructors = constructors;
    this.declaredVariables = declaredVariables;
    this.declaredMetavariables = declaredMetavariables;
  }

  getLexer() {
    return this.lexer;
  }

  getParser() {
    return this.parser;
  }

  getLabels(includeRelease = true) {
    const labels = [];

    if (includeRelease) {
      const releaseContextLabels = this.context.getLabels();

      push(labels, releaseContextLabels);
    } else {
      this.rules.forEach((rule) => {
        const ruleLabels = rule.getLabels();

        push(labels, ruleLabels);
      });

      this.axioms.forEach((axiom) => {
        const axiomLabels = axiom.getLabels();

        push(labels, axiomLabels);
      });

      this.lemmas.forEach((lemma) => {
        const lemmaLabels = lemma.getLabels();

        push(labels, lemmaLabels);
      });

      this.theorems.forEach((theorem) => {
        const theoremLabels = theorem.getLabels();

        push(labels, theoremLabels);
      });

      this.conjectures.forEach((conjecture) => {
        const conjectureLabels = conjecture.getLabels();

        push(labels, conjectureLabels);
      });

      this.schemas.forEach((schema) => {
        const schemaLabel = schema.getLabel();

        labels.push(schemaLabel);
      });
    }

    return labels;
  }

  getTypes(includeRelease = true, includeDependencies = true) {
    const types = includeRelease ?
                    this.context.getTypes(includeDependencies) :
                      this.types;

    return types;
  }

  getRules(includeRelease = true) {
    const rules = includeRelease ?
                    this.context.getRules() :
                      this.rules;

    return rules;
  }

  getAxioms(includeRelease = true) {
    const axioms = includeRelease ?
                     this.context.getAxioms() :
                       this.axioms;

    return axioms;
  }

  getLemmas(includeRelease = true) {
    const lemmas = includeRelease ?
                     this.context.getLemmas() :
                       this.lemmas;

    return lemmas;
  }

  getSchemas(includeRelease = true) {
    const schemas = includeRelease ?
                      this.context.getSchemas() :
                        this.schemas;

    return schemas;
  }

  getTheorems(includeRelease = true) {
    const theorems = includeRelease ?
                       this.context.getTheorems() :
                         this.theorems;

    return theorems;
  }

  getGenerators(includeRelease = true) {
    const generators = includeRelease ?
                         this.context.getGenerators() :
                           this.generators;

    return generators;
  }

  getConjectures(includeRelease = true) {
    const conjectures = includeRelease ?
                          this.context.getConjectures() :
                            this.conjectures;

    return conjectures;
  }

  getCombinators(includeRelease = true) {
    const combinators = includeRelease ?
                          this.context.getCombinators() :
                            this.combinators;

    return combinators;
  }

  getTypeAliases(includeRelease = true) {
    const typeAliases = includeRelease ?
                          this.context.getTypeAliases() :
                            this.typeAliases;

    return typeAliases;
  }

  getTypePrefixes(includeRelease = true, includeDependencies = true) {
    const typePrefixes = includeRelease ?
                           this.context.getTypePrefixes(includeDependencies) :
                             this.typePrefixes;

    return typePrefixes;
  }

  getConstructors(includeRelease = true) {
    const constructors = includeRelease ?
                           this.context.getConstructors() :
                             this.constructors;

    return constructors;
  }

  getProcedures(includeRelease = true) {
    const procedures = includeRelease ?
                          this.context.getProcedures() :
                            null;  ///

    return procedures;
  }

  getClaims(includeRelease = true) {
    const lemmas = this.getLemmas(includeRelease),
          axioms = this.getAxioms(includeRelease),
          theorems = this.getTheorems(includeRelease),
          conjectures = this.getConjectures(includeRelease),
          claims = [
            ...lemmas,
            ...axioms,
            ...theorems,
            ...conjectures
          ];

    return claims;
  }

  getDeclaredVariables(declaredVariables = []) {
    push(declaredVariables, this.declaredVariables);

    return declaredVariables;
  }

  getDeclaredMetavariables() {
    return this.declaredMetavariables;
  }

  getTerms(terms = []) {
    return terms;
  }

  getLinks(links = []) {
    return links;
  }

  getFrames(frames = []) {
    return frames;
  }

  getEqualities(equalities = []) {
    return equalities;
  }

  getAssertions(assertions = []) {
    return assertions;
  }

  getStatements(statements = []) {
    return statements;
  }

  getParameters(parameters = []) {
    return parameters;
  }

  getSignatures(signatures = []) {
    return signatures;
  }

  getReferences(references = []) {
    return references;
  }

  getAssumptions(assumptions = []) {
    return assumptions;
  }

  getMetavariables(metavariables = []) {
    return metavariables;
  }

  getSubstitutions(substitutions = []) {
    return substitutions;
  }

  getProcedureReferences(procedureReferences = []) {
    return procedureReferences;
  }

  getDerivedSubstitutions(derivedSubstitutions = []) {
    return derivedSubstitutions;
  }

  getEquivalences() {
    const equivalences = [];

    return equivalences;
  }

  getFactOrSubproofs() {
    const factOrSubproofs = [];

    return factOrSubproofs;
  }

  addType(type) {
    this.types.push(type);

    const filePath = this.getFilePath(),
          typeString = type.getString();

    this.trace(`Added the '${typeString}' type to the '${filePath}' file context.`)
  }

  addRule(rule) {
    this.rules.push(rule);

    const filePath = this.getFilePath(),
          ruleString = rule.getString();

    this.trace(`Added the '${ruleString}' rule to the '${filePath}' file context.`)
  }

  addAxiom(axiom) {
    this.axioms.push(axiom);

    const filePath = this.getFilePath(),
          axiomString = axiom.getString();

    this.trace(`Added the '${axiomString}' axiom to the '${filePath}' file context.`)
  }

  addLemma(lemma) {
    this.lemmas.push(lemma);

    const filePath = this.getFilePath(),
      lemmaString = lemma.getString();

    this.trace(`Added the '${lemmaString}' lemma to the '${filePath}' file context.`)
  }

  addSchema(schema) {
    this.schemas.push(schema);

    const filePath = this.getFilePath(),
          schemaString = schema.getString();

    this.trace(`Added the '${schemaString}' schema to the '${filePath}' file context.`)
  }

  addTheorem(theorem) {
    this.theorems.push(theorem);

    const filePath = this.getFilePath(),
          theoremString = theorem.getString();

    this.trace(`Added the '${theoremString}' theorem to the '${filePath}' file context.`)
  }

  addGenerator(generator) {
    this.generators.push(generator);

    const filePath = this.getFilePath(),
          generatorString = generator.getString();

    this.trace(`Added the '${generatorString}' generator to the '${filePath}' file context.`)
  }

  addConjecture(conjecture) {
    this.conjectures.push(conjecture);

    const filePath = this.getFilePath(),
          ocnjectureString = conjecture.getString();

    this.trace(`Added the '${ocnjectureString}' ocnjecture to the '${filePath}' file context.`)
  }

  addCombinator(combinator) {
    this.combinators.push(combinator);

    const filePath = this.getFilePath(),
          combinatorString = combinator.getString();

    this.trace(`Added the '${combinatorString}' combinator to the '${filePath}' file context.`)
  }

  addTypeAlias(typeAlias) {
    this.typeAliases.push(typeAlias);

    const filePath = this.getFilePath(),
          typeAliasString = typeAlias.getString();

    this.trace(`Added the '${typeAliasString}' type alias to the '${filePath}' file context.`)
  }

  addTypePrefix(typePrefix) {
    this.typePrefixes.push(typePrefix);

    const filePath = this.getFilePath(),
          typePrefixString = typePrefix.getString();

    this.trace(`Added the '${typePrefixString}' type prefix to the '${filePath}' file context.`)
  }

  addConstructor(constructor) {
    this.constructors.push(constructor);

    const filePath = this.getFilePath(),
          constructorString = constructor.getString();

    this.trace(`Added the '${constructorString}' constructor to the '${filePath}' file context.`)
  }

  addDeclaredVariable(declaredVariable) {
    this.declaredVariables.push(declaredVariable);

    const filePath = this.getFilePath(),
          declaredVariableString = declaredVariable.getString();

    this.trace(`Added the '${declaredVariableString}' declared variable to the '${filePath}' file context.`)
  }

  addDeclaredMetavariable(declaredMetavariable) {
    this.declaredMetavariables.push(declaredMetavariable);

    const filePath = this.getFilePath(),
          declaredMetavariableString = declaredMetavariable.getString();

    this.trace(`Added the '${declaredMetavariableString}' declared metavariable to the '${filePath}' file context.`)
  }

  findRuleByReference(reference) {
    const rules = this.getRules(),
          metavariableNode = reference.getMetavariableNode(),
          rule = rules.find((rule) => {
            const metavariableNodeMatches = rule.matchMetavariableNode(metavariableNode);

            if (metavariableNodeMatches) {
              return true;
            }
          }) || null;

    return rule;
  }

  findAxiomByLink(link) {
    const axioms = this.getAxioms(),
          metavariableNode = link.getMetavariableNode(),
          axiom = axioms.find((axiom) => {
            const metavariableNodeMatches = axiom.matchMetavariableNode(metavariableNode);

            if (metavariableNodeMatches) {
              return true;
            }
          }) || null;

    return axiom;
  }

  findClaimByReference(reference) {
    const claims = this.getClaims(),
          metavariableNode = reference.getMetavariableNode(),
          claim = claims.find((claim) => {
            const metavariableNodeMatches = claim.matchMetavariableNode(metavariableNode);

            if (metavariableNodeMatches) {
              return true;
            }
          }) || null;

    return claim;
  }

  findaliasedTypeByTypeName(typeName, includeRelease = true) {
    let aliasedType = null;

    const typeAliases = this.getTypeAliases(includeRelease);

    typeAliases.some((typeAlias) => {
      const typeNameCompares = typeAlias.compareTypeName(typeName);

      if (typeNameCompares) {
        aliasedType = typeAlias.getAliasedType();

        return true;
      }
    });

    return aliasedType;
  }

  findTypeByTypeName(typeName, includeRelease = true, includeDependencies = true) {
    const types = this.getTypes(includeRelease, includeDependencies),
          type = findType(types, (type) => {
            const typeComparesToTypeName = type.compareTypeName(typeName);

            if (typeComparesToTypeName) {
              return true;
            }
          });

    return type;
  }

  findTypesByTypeName(typeName, includeRelease = true, includeDependencies = true) {
    let types;

    types = this.getTypes(includeRelease, includeDependencies);

    types = findTypes(types, (type) => {  ///
      const typeComparesToTypeName = type.compareTypeName(typeName);

      if (typeComparesToTypeName) {
        return true;
      }
    });

    return types;
  }

  findTypeAliasByTypeName(typeName, includeRelease = true) {
    const typeAliases = this.getTypeAliases(includeRelease),
          typeAlias = typeAliases.find((typeAlias) => {
            const typeAliasComparesToTypeName = typeAlias.compareTypeName(typeName);

            if (typeAliasComparesToTypeName) {
              return true;
            }
          }) || null;

    return typeAlias;
  }

  findTypeByPrefixedTypeName(prefixedTypeName, includeRelease = true, includeDependencies = true) {
    const types = this.getTypes(includeRelease, includeDependencies),
          type = findType(types, (type) => {
            const typeComparesToPrefixedTypeName = type.comparePrefixedTypeName(prefixedTypeName);

            if (typeComparesToPrefixedTypeName) {
              return true;
            }
          }) || null;

    return type;
  }

  findTypesByPrefixedTypeName(prefixedTypeName, includeRelease = true, includeDependencies = true) {
    let types;

    types = this.getTypes(includeRelease, includeDependencies);

    types = findTypes(types, (type) => {  ///
      const typeComparesToTypeName = type.comparePrefixedTypeName(prefixedTypeName);

      if (typeComparesToTypeName) {
        return true;
      }
    });

    return types;
  }

  findTypePrefixByTypePrefixName(typePrefixName, includeRelease = true, includeDependencies = true) {
    const typePrefixes = this.getTypePrefixes(includeRelease, includeDependencies),
          typePrefix = typePrefixes.find((typePrefix) => {
            const typePrefixComparesToTypePrefixName = typePrefix.compareTypePrefixName(typePrefixName);

            if (typePrefixComparesToTypePrefixName) {
              return true;
            }
          }) || null;

    return typePrefix;
  }

  findDeclaredVariableByVariableIdentifier(VariableIdentitifer) {
    const declaredVariables = this.getDeclaredVariables(),
          declaredVariable = declaredVariables.find((declaredVariable) => {
            const declaredVariableComparesToVariableIdentitifer = declaredVariable.compareVariableIdentifier(VariableIdentitifer);

            if (declaredVariableComparesToVariableIdentitifer) {
              return true;
            }
          }) || null;

    return declaredVariable;
  }

  findDeclaredVariablesByVariableIdentifier(variableIdentifier) {
    let declaredVariables;

    declaredVariables = this.getDeclaredVariables();

    declaredVariables = declaredVariables.filter((declaredVariable) => {
      const variableComparesToVariableIdentifier = declaredVariable.compareVariableIdentifier(variableIdentifier);

      if (variableComparesToVariableIdentifier) {
        return true;
      }
    });

    return declaredVariables;
  }

  findDeclaredMetavariableByMetavariableName(metavariableName) {
    const declaredMetavariables = this.getDeclaredMetavariables(),
          declaredMetavariable = declaredMetavariables.find((declaredMetavariable) => {
            const declaredMetavariableComparesToMetavariableName = declaredMetavariable.compareMetavariableName(metavariableName);

            if (declaredMetavariableComparesToMetavariableName) {
              return true;
            }
          }) || null;

    return declaredMetavariable;
  }

  findProcedureByProcedureName(procedureName) {
    const procedures = this.getProcedures(),
          procedure = procedures.find((procedure) => {
            const procedureComparesToProcedureName = procedure.compareProcedureName(procedureName);

            if (procedureComparesToProcedureName) {
              return true;
            }
          }) || null;

    return procedure;
  }

  findMetaTypeByMetaTypeName(metaTypeName) { return findMetaTypeByMetaTypeName(metaTypeName); }

  isLabelPresentByLabelNode(labelNode) {
    const labels = this.getLabels(),
          labelPresent = labels.some((label) => {
            const labelNodeMatches = label.matchLabelNode(labelNode);

            if (labelNodeMatches) {
              return true;
            }
          });

    return labelPresent;
  }

  isTypePresentByTypeName(typeName, includeRelease = true, includeDependencies = true) {
    const type = this.findTypeByTypeName(typeName, includeRelease, includeDependencies),
          typePresent = (type !== null);

    return typePresent;
  }

  isTypeAliasPresentByTypeName(typeName, includeRelease = true) {
    const typeAlias = this.findTypeAliasByTypeName(typeName, includeRelease),
          typeAlisPresent = (typeAlias !== null);

    return typeAlisPresent;
  }

  isTypePresentByPrefixedTypeName(prefixedTypeName, includeRelease = true, includeDependencies = true) {
    const type = this.findTypeByPrefixedTypeName(prefixedTypeName, includeRelease, includeDependencies),
          typePresent = (type !== null);

    return typePresent;
  }

  isTypePrefixPresentByTypePrefixName(typePrefixName, includeRelease = true) {
    const typePrefix = this.findTypePrefixByTypePrefixName(typePrefixName, includeRelease),
          typePrefixPresent = (typePrefix !== null);

    return typePrefixPresent;
  }

  isDeclaredVariablePresentByVariableIdentifier(variableIdentifier) {
    const declaredVariable = this.findDeclaredVariableByVariableIdentifier(variableIdentifier),
          declaredVariablePresent = (declaredVariable !== null);

    return declaredVariablePresent;
  }

  isDeclaredMetavariablePresentByMetavariableName(metavariableName) {
    const declaredMetavariable = this.findDeclaredMetavariableByMetavariableName(metavariableName),
          declaredMetavariablePresent = (declaredMetavariable !== null);

    return declaredMetavariablePresent;
  }

  isProcedurePresentByProcedureName(procedureName) {
    const procedure = this.findProcedureByProcedureName(procedureName),
          procedurePresent = (procedure !== null);

    return procedurePresent;
  }

  isMetaLevel() {
    const metaLEvel = false;

    return metaLEvel;
  }

  clear() {
    this.types = [];
    this.rules = [];
    this.axioms = [];
    this.lemmas = [];
    this.schemas = [];
    this.theorems = [];
    this.generators = [];
    this.conjectures = [];
    this.combinators = [];
    this.typeAliases = [];
    this.typePrefixes = [];
    this.constructors = [];
    this.declaredVariables = [];
    this.declaredMetavariables = [];
  }

  complete() {
    ///
  }

  verifyFile(forward, back) {
    return isolate((forward, back) => {
      const node = this.getNode(),
            context = this, ///
            fileNode = node;  ///

      return verifyFile(fileNode, context, forward, back);
    }, forward, back);
  }

  initialise() {
    const json = this.getJSON();

    if (json === null) {
      super.initialise();

      return;
    }

    const fileContext = this; ///

    this.types = [];

    typesFromJSON(json, this.types, fileContext);

    typePropertiesFromJSON(json, this.types, fileContext);

    this.lemmas = lemmasFromJSON(json, fileContext);
    this.typeAliases = typeAliasesFromJSON(json, fileContext);
    this.typePrefixes = typePrefixesFromJSON(json, fileContext);

    this.declaredMetavariables = declaredMetavariablesFromJSON(json, fileContext);
    this.declaredVariables = declaredVariablesFromJSON(json, fileContext);
    this.generators = generatorsFromJSON(json, fileContext);
    this.combinators = combinatorsFromJSON(json, fileContext);
    this.constructors = constructorsFromJSON(json, fileContext);

    this.rules = rulesFromJSON(json, fileContext);
    this.axioms = axiomsFromJSON(json, fileContext);
    this.schemas = schemasFromJSON(json, fileContext);
    this.theorems = theoremsFromJSON(json, fileContext);
    this.conjectures = conjecturesFromJSON(json, fileContext);
  }

  toJSON() {
    let json;

    const typesJSON = typesToTypesJSON(this.types),
          rulesJSON = rulesToRulesJSON(this.rules),
          lemmasJSON = lemmasToLemmasJSON(this.lemmas),
          axiomsJSON = axiomsToAxiomsJSON(this.axioms),
          schemasJSON = schemasToSchemasJSON(this.schemas),
          theoremsJSON = theoremsToTheoremsJSON(this.theorems),
          generatorsJSON = generatorsToGeneratorsJSON(this.generators),
          conjecturesJSON = conjecturesToConjecturesJSON(this.conjectures),
          combinatorsJSON = combinatorsToCombinatorsJSON(this.combinators),
          typeAliasesJSON = typeAliasesToTypeAliasesJSON(this.typeAliases),
          typePrefixesJSON = typePrefixesToTypePrefixesJSON(this.typePrefixes),
          constructorsJSON = constructorsToConstructorsJSON(this.constructors),
          declaredVariablesJSON = declaredVariablesToDeclaredVariablesJSON(this.declaredVariables),
          declaredMetavariablesJSON = declaredMetavariablesToDeclaredMetavariablesJSON(this.declaredMetavariables),
          fileContent = this.getFileContent(),
          filePath = this.getFilePath(),
          types = typesJSON,  ///
          rules = rulesJSON,  ///
          lemmas = lemmasJSON,  ///
          axioms = axiomsJSON,  ///
          schemas = schemasJSON,  ///
          theorems = theoremsJSON,  ///
          generators = generatorsJSON,  ///
          conjectures = conjecturesJSON,  ///
          combinators = combinatorsJSON,  ///
          typeAliases = typeAliasesJSON,  ///
          typePrefixes = typePrefixesJSON,  ///
          constructors = constructorsJSON,  ///
          declaredVariables = declaredVariablesJSON,  ///
          declaredMetavariables = declaredMetavariablesJSON;  ///

    json = {
      fileContent,
      filePath,
      types,
      rules,
      lemmas,
      axioms,
      schemas,
      theorems,
      generators,
      conjectures,
      combinators,
      typeAliases,
      typePrefixes,
      constructors,
      declaredVariables,
      declaredMetavariables
    };

    return json;
  }

  static fromFile(file, context) {
    const releaseContext = context, ///
          combinedCustomGrammar = releaseContext.getCombinedCustomGrammar(),
          nominalLexer = nominalLexerFromCombinedCustomGrammar(NominalLexer, combinedCustomGrammar),
          nominalParser = nominalParserFromCombinedCustomGrammar(NominalParser, combinedCustomGrammar),
          lexer = nominalLexer, ///
          parser = nominalParser, ///
          types = [],
          rules = [],
          axioms = [],
          lemmas = [],
          schemas = [],
          theorems = [],
          generators = [],
          conjectures = [],
          combinators = [],
          typeAliases = [],
          typePrefixes = [],
          constructors = [],
          declaredVariables = [],
          declaredMetavariables = [],
          nominalFileContext = FileContext.fromFile(NominalFileContext, file, lexer, parser, types, rules, axioms, lemmas, schemas, theorems, generators, conjectures, combinators, typeAliases, typePrefixes, constructors, declaredVariables, declaredMetavariables, context);

    return nominalFileContext;
  }

  static fromJSON(json, context) {
    const releaseContext = context, ///
          combinedCustomGrammar = releaseContext.getCombinedCustomGrammar(),
          nominalLexer = nominalLexerFromCombinedCustomGrammar(NominalLexer, combinedCustomGrammar),
          nominalParser = nominalParserFromCombinedCustomGrammar(NominalParser, combinedCustomGrammar),
          lexer = nominalLexer, ///
          parser = nominalParser, ///
          types = null,
          rules = null,
          axioms = null,
          lemmas = null,
          schemas = null,
          theorems = null,
          generators = null,
          conjectures = null,
          combinators = null,
          typeAliases = null,
          typePrefixes = null,
          constructors = null,
          declaredVariables = null,
          declaredMetavariables = null,
          nominalFileContext = FileContext.fromJSON(NominalFileContext, json, lexer, parser, types, rules, axioms, lemmas, schemas, theorems, generators, conjectures, combinators, typeAliases, typePrefixes, constructors, declaredVariables, declaredMetavariables, context);

    return nominalFileContext;
  }
}
