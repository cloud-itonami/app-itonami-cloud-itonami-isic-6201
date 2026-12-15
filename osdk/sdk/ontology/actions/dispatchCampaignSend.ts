import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCampaignSend {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    campaignId: {
      displayName: 'CampaignId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    channelType: {
      displayName: 'ChannelType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentGatePassed: {
      displayName: 'ConsentGatePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    consentId: {
      displayName: 'ConsentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    doubleSendBlocked: {
      displayName: 'DoubleSendBlocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
      nullable: true;
      type: 'string';
    };
    sendId: {
      displayName: 'SendId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sentAt: {
      displayName: 'SentAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    stageId: {
      displayName: 'StageId';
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
   * Creates a new campaign send event after validating consent-revoked-send-gate and double-send-gate checks.
   */
  export interface Params {
    readonly campaignId: ActionParam.PrimitiveType<'string'>;

    readonly channelType?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentGatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly consentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contactId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly doubleSendBlocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly historyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sendId: ActionParam.PrimitiveType<'string'>;

    readonly sentAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly stageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new campaign send event after validating consent-revoked-send-gate and double-send-gate checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCampaignSend.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCampaignSend.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new campaign send event after validating consent-revoked-send-gate and double-send-gate checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} campaignId
 * @param {ActionParam.PrimitiveType<"string">} [channelType]
 * @param {ActionParam.PrimitiveType<"boolean">} [consentGatePassed]
 * @param {ActionParam.PrimitiveType<"string">} [consentId]
 * @param {ActionParam.PrimitiveType<"string">} contactId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [doubleSendBlocked]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [historyId]
 * @param {ActionParam.PrimitiveType<"string">} sendId
 * @param {ActionParam.PrimitiveType<"timestamp">} sentAt
 * @param {ActionParam.PrimitiveType<"string">} [stageId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchCampaignSend extends ActionDefinition<dispatchCampaignSend.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCampaignSend';
    description: 'Creates a new campaign send event after validating consent-revoked-send-gate and double-send-gate checks.';
    displayName: 'Dispatch Campaign Send';
    modifiedEntities: {
      CampaignSend: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCampaignSend.ParamsDefinition;
    rid: 'ri.action.dispatch-campaign-send';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-campaign-send';

    signatures: dispatchCampaignSend.Signatures;
  };
  apiName: 'dispatchCampaignSend';
  type: 'action';
  unsanitizedApiName: 'dispatch-campaign-send';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCampaignSend: dispatchCampaignSend = {
  apiName: 'dispatchCampaignSend',
  type: 'action',
  unsanitizedApiName: 'dispatch-campaign-send',
  osdkMetadata: $osdkMetadata,
};
