import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceLeadStage {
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
    enteredAt: {
      displayName: 'EnteredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isValidTransition: {
      displayName: 'IsValidTransition';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    leadId: {
      displayName: 'LeadId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequenceIndex: {
      displayName: 'SequenceIndex';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    stageId: {
      displayName: 'StageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stageName: {
      displayName: 'StageName';
      multiplicity: false;
      nullable: false;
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
   * Transitions a lead to the next lifecycle stage, enforcing stage-sequence-gate validation for valid forward steps only.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enteredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValidTransition?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly leadId: ActionParam.PrimitiveType<'string'>;

    readonly sequenceIndex?: ActionParam.PrimitiveType<'integer'> | null;

    readonly stageId: ActionParam.PrimitiveType<'string'>;

    readonly stageName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a lead to the next lifecycle stage, enforcing stage-sequence-gate validation for valid forward steps only.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceLeadStage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceLeadStage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a lead to the next lifecycle stage, enforcing stage-sequence-gate validation for valid forward steps only.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enteredAt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValidTransition]
 * @param {ActionParam.PrimitiveType<"string">} leadId
 * @param {ActionParam.PrimitiveType<"integer">} [sequenceIndex]
 * @param {ActionParam.PrimitiveType<"string">} stageId
 * @param {ActionParam.PrimitiveType<"string">} stageName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceLeadStage extends ActionDefinition<advanceLeadStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceLeadStage';
    description: 'Transitions a lead to the next lifecycle stage, enforcing stage-sequence-gate validation for valid forward steps only.';
    displayName: 'Advance Lead Stage';
    modifiedEntities: {
      LeadLifecycleStage: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceLeadStage.ParamsDefinition;
    rid: 'ri.action.advance-lead-stage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-lead-stage';

    signatures: advanceLeadStage.Signatures;
  };
  apiName: 'advanceLeadStage';
  type: 'action';
  unsanitizedApiName: 'advance-lead-stage';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceLeadStage: advanceLeadStage = {
  apiName: 'advanceLeadStage',
  type: 'action',
  unsanitizedApiName: 'advance-lead-stage',
  osdkMetadata: $osdkMetadata,
};
