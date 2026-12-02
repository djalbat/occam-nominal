"use strict";

import { arrayUtilities } from "necessary";
import { Element, breakPointUtilities, continuationUtilities } from "occam-languages";

import { define } from "../elements";
import { instantiate } from "../utilities/context";
import { instantiateTypeAlias } from "../process/instantiate";
import { typeFromJSON, typeToTypeJSON, aliasedTypeFromJSON, aliasedTypeToAliasedTypeJSON } from "../utilities/json";

const { all } = continuationUtilities,
      { first } = arrayUtilities,
      { unbreakable } = breakPointUtilities;

export default define(class TypeAlias extends Element {
  constructor(context, string, node, breakPoint, type, prefixedType, aliasedType) {
    super(context, string, node, breakPoint);

    this.type = type;
    this.prefixedType = prefixedType;
    this.aliasedType = aliasedType;
  }

  getType() {
    return this.type;
  }

  getPrefixedType() {
    return this.prefixedType;
  }

  getAliasedType() {
    return this.aliasedType;
  }

  getTypeAliasNode() {
    const node = this.getNode(),
          typeAliasNode = node;  ///

    return typeAliasNode;
  }

  isImplicit() {
    const typeAliasNode = this.getTypeAliasNode(),
          implicit = typeAliasNode.isImplicit();

    return implicit;
  }

  isExplicit() {
    const typeAliasNode = this.getTypeAliasNode(),
          explicit = typeAliasNode.isExplicit();

    return explicit;
  }

  getTypeName() {
    const typeName = this.type.getName();

    return typeName;
  }

  getPrefixedTypeName() {
    let prefixedTypeName = null;

    const expolicit = this.isExplicit();

    if (expolicit) {
      const typeAliasNode = this.getTypeAliasNode();

      prefixedTypeName = typeAliasNode.getPrefixedTypeName();
    }

    return prefixedTypeName;
  }

  getPrefixedTypePrefix() {
    let prefixedTypePrefix = null;

    const expolicit = this.isExplicit();

    if (expolicit) {
      const typeAliasNode = this.getTypeAliasNode();

      prefixedTypePrefix = typeAliasNode.getPrefixedTypePrefix();
    }

    return prefixedTypePrefix;
  }

  getAliasedTypeName() {
    let aliasedTypeName = null;

    const implicit = this.isImplicit();

    if (implicit) {
      const typeName = this.getTypeName();

      aliasedTypeName = typeName; ///
    }

    return aliasedTypeName;
  }

  getPrefixedAliasedTypeName() {
    let prefixedAliasedTypeName = null;

    const expolicit = this.isExplicit();

    if (expolicit) {
      const prefixedTypeName = this.getPrefixedTypeName(),
            prefixedTypePrefix = this.getPrefixedTypePrefix();

      prefixedAliasedTypeName = `${prefixedTypePrefix}${prefixedTypeName}`;
    }

    return prefixedAliasedTypeName;
  }

  compareTypeName(typeName) {
    const typeNameA = typeName; ///

    typeName = this.getTypeName();

    const typeNameB = typeName, ///
          typeNameCompares = (typeNameA === typeNameB);

    return typeNameCompares;
  }

  verify = unbreakable(function (context, forward, back) {
    const typeAliasString = this.getString();  ///

    context.trace(`Verifying the '${typeAliasString}' type alias...`);

    const implicit = this.isImplicit(),
          verifyType = this.verifyType.bind(this),
          verifyImplicitAliasedType = this.verifyImplicitAliasedType.bind(this),
          verifyExplicitAliasedType = this.verifyExplicitAliasedType.bind(this);

    return all([
      verifyType,
      verifyImplicitAliasedType,
      verifyExplicitAliasedType
    ], implicit, context, (implicit, context, back) => {
      context.debug(`...verified the '${typeAliasString}' type alias.`);

      return forward(context, back);
    }, (exception) => {
      if (exception) {
        return back(exception);
      }

      context.trace(`Unable to verify the '${typeAliasString}' type alias.`);

      return back();
    });
  });

  verifyType(implicit, context, forward, back) {
    const typeAliasString = this.getString();  ///

    context.trace(`Verifying the '${typeAliasString}' type alias's type...`);

    const typeName = this.getTypeName(),
          includeRelease = true,
          typeAliasPresent = context.isTypeAliasPresentByTypeName(typeName, includeRelease);

    if (typeAliasPresent) {
      context.trace(`The '${typeName}' type alias is present locally.`);

      return back();
    }

    const includeDependencies = false,
          typePresent = context.isTypePresentByTypeName(typeName, includeRelease, includeDependencies);

    if (typePresent) {
      context.trace(`The '${typeName}' type is present locally.`);

      return back();
    }

    context.debug(`...verified the '${typeAliasString}' type alias's type.`);

    return forward(implicit, context, back);
  }

  verifyImplicitAliasedType(implicit, context, forward, back) {
    if (!implicit) {
      return forward(implicit, context, back);
    }

    const aliasedTypeName = this.getAliasedTypeName(),
          typeAliasString = this.getString(),  ///
          aliasedTypeString = aliasedTypeName;  ///

    context.trace(`Verifying the '${typeAliasString}' type alias's '${aliasedTypeString}' implicit aliased type...`);

    const includeRelease = true,
          includeDependencies = true,
          aliasedTypes = context.findTypesByTypeName(aliasedTypeName, includeRelease, includeDependencies),
          aliasedTypesLength = aliasedTypes.length;

    if (aliasedTypesLength === 0) {
      context.trace(`The '${typeAliasString}' type alias's '${aliasedTypeString}' implicit aliased type is notn present.`);

      return back();
    }

    if (aliasedTypesLength > 1) {
      context.trace(`The '${typeAliasString}' type alias's '${aliasedTypeString}' implicit aliased type is ambiguous.`);

      return back();
    }

    const firstAliasedType = first(aliasedTypes);

    this.aliasedType = firstAliasedType;  ///

    context.debug(`...verified the '${typeAliasString}' type alias's '${aliasedTypeString}' implicit aliased type.`);

    return forward(implicit, context, back);
  }

  verifyExplicitAliasedType(implicit, context, forward, back) {
    if (implicit) {
      return forward(implicit, context, back);
    }

    const prefixedAliasedTypeName = this.getPrefixedAliasedTypeName(),
          typeAliasString = this.getString(),  ///
          aliasedTypeString = prefixedAliasedTypeName;  ///

    context.trace(`Verifying the '${typeAliasString}' type alias's '${aliasedTypeString}' explicit aliased type...`);

    const includeRelease = true,
          includeDependencies = true,
          aliasedType = context.findTypeByPrefixedTypeName(prefixedAliasedTypeName, includeRelease, includeDependencies);

    if (aliasedType === null) {
      context.trace(`The '${typeAliasString}' type alias's '${aliasedTypeString}' explicit aliased type is not present.`);

      return back();
    }

    this.aliasedType = aliasedType;

    context.debug(`...verified the '${typeAliasString}' type alias's '${aliasedTypeString}' expliti aliased type.`);

    return forward(implicit, context, back);
  }

  toJSON() {
    let json;

    const string = this.getString(),
          typeJSON = typeToTypeJSON(this.type),
          aliasedTypeJSON = aliasedTypeToAliasedTypeJSON(this.aliasedType),
          type = typeJSON,  ///
          aliasedType = aliasedTypeJSON;  ///

    json = {
      string,
      type,
      aliasedType
    };

    return json;
  }

  static name = "TypeAlias";

  static fromJSON(json, context) {
    let typeAlias;

    instantiate((context) => {
      const { string } = json,
            typeAliasNode = instantiateTypeAlias(string, context),
            node = typeAliasNode, ///
            breakPoint = null,
            type = typeFromJSON(json, context),
            prefixedType = null,
            aliasedType = aliasedTypeFromJSON(json, context);

      context = null; ///

      typeAlias = new TypeAlias(context, string, node, breakPoint, type, prefixedType, aliasedType);
    }, context);

    return typeAlias;
  }
});
