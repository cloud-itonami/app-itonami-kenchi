import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runFusion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bandLower: {
      displayName: 'BandLower';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    bandUpper: {
      displayName: 'BandUpper';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    pointEstimate: {
      displayName: 'PointEstimate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    refusalReason: {
      displayName: 'RefusalReason';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Trigger the multi-source fusion pipeline to produce a valuation for a parcel.
   */
  export interface Params {
    readonly bandLower: ActionParam.PrimitiveType<'double'>;

    readonly bandUpper: ActionParam.PrimitiveType<'double'>;

    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly pointEstimate: ActionParam.PrimitiveType<'double'>;

    readonly refusalReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger the multi-source fusion pipeline to produce a valuation for a parcel.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runFusion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runFusion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger the multi-source fusion pipeline to produce a valuation for a parcel.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bandLower
 * @param {ActionParam.PrimitiveType<"double">} bandUpper
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} pointEstimate
 * @param {ActionParam.PrimitiveType<"string">} [refusalReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runFusion extends ActionDefinition<runFusion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runFusion';
    description: 'Trigger the multi-source fusion pipeline to produce a valuation for a parcel.';
    displayName: 'Run Fusion';
    modifiedEntities: {
      ValuationResult: {
        created: true;
        modified: false;
      };
    };
    parameters: runFusion.ParamsDefinition;
    rid: 'ri.action.run-fusion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-fusion';

    signatures: runFusion.Signatures;
  };
  apiName: 'runFusion';
  type: 'action';
  unsanitizedApiName: 'run-fusion';
  osdkMetadata: typeof $osdkMetadata;
}

export const runFusion: runFusion = {
  apiName: 'runFusion',
  type: 'action',
  unsanitizedApiName: 'run-fusion',
  osdkMetadata: $osdkMetadata,
};
