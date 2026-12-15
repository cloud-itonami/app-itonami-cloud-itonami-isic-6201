import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateLeadScore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clickRate: {
      displayName: 'ClickRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    contactId: {
      displayName: 'ContactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    historyId: {
      displayName: 'HistoryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastEngagedAt: {
      displayName: 'LastEngagedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    openRate: {
      displayName: 'OpenRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    replyCount: {
      displayName: 'ReplyCount';
      multiplicity: false;
      nullable: true;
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
   * Compares a proposed lead score against engagement-history ground truth to detect scoring anomalies.
   */
  export interface Params {
    readonly clickRate: ActionParam.PrimitiveType<'double'>;

    readonly contactId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly historyId: ActionParam.PrimitiveType<'string'>;

    readonly lastEngagedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly openRate: ActionParam.PrimitiveType<'double'>;

    readonly replyCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compares a proposed lead score against engagement-history ground truth to detect scoring anomalies.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateLeadScore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateLeadScore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compares a proposed lead score against engagement-history ground truth to detect scoring anomalies.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} clickRate
 * @param {ActionParam.PrimitiveType<"string">} contactId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} historyId
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEngagedAt]
 * @param {ActionParam.PrimitiveType<"double">} openRate
 * @param {ActionParam.PrimitiveType<"integer">} [replyCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateLeadScore extends ActionDefinition<validateLeadScore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateLeadScore';
    description: 'Compares a proposed lead score against engagement-history ground truth to detect scoring anomalies.';
    displayName: 'Validate Lead Score';
    modifiedEntities: {
      EngagementHistory: {
        created: true;
        modified: false;
      };
    };
    parameters: validateLeadScore.ParamsDefinition;
    rid: 'ri.action.validate-lead-score';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-lead-score';

    signatures: validateLeadScore.Signatures;
  };
  apiName: 'validateLeadScore';
  type: 'action';
  unsanitizedApiName: 'validate-lead-score';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateLeadScore: validateLeadScore = {
  apiName: 'validateLeadScore',
  type: 'action',
  unsanitizedApiName: 'validate-lead-score',
  osdkMetadata: $osdkMetadata,
};
