import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorActive: {
      displayName: 'GovernorActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxDisagreementRatio: {
      displayName: 'MaxDisagreementRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    minSourceCount: {
      displayName: 'MinSourceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Re-evaluate a governor rule against current evidence to check sufficiency.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxDisagreementRatio: ActionParam.PrimitiveType<'double'>;

    readonly minSourceCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-evaluate a governor rule against current evidence to check sufficiency.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-evaluate a governor rule against current evidence to check sufficiency.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} governorActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"double">} maxDisagreementRatio
 * @param {ActionParam.PrimitiveType<"integer">} minSourceCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateGovernor extends ActionDefinition<evaluateGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGovernor';
    description: 'Re-evaluate a governor rule against current evidence to check sufficiency.';
    displayName: 'Evaluate Governor';
    modifiedEntities: {
      ProvenanceGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGovernor.ParamsDefinition;
    rid: 'ri.action.evaluate-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-governor';

    signatures: evaluateGovernor.Signatures;
  };
  apiName: 'evaluateGovernor';
  type: 'action';
  unsanitizedApiName: 'evaluate-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGovernor: evaluateGovernor = {
  apiName: 'evaluateGovernor',
  type: 'action',
  unsanitizedApiName: 'evaluate-governor',
  osdkMetadata: $osdkMetadata,
};
