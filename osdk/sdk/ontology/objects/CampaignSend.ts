import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CampaignDefinition } from './CampaignDefinition.js';
import type { ConsentRecord } from './ConsentRecord.js';
import type { EngagementHistory } from './EngagementHistory.js';
import type { LeadLifecycleStage } from './LeadLifecycleStage.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CampaignSend {
  export type PropertyKeys =
    | 'campaignId'
    | 'channelType'
    | 'consentGatePassed'
    | 'consentId'
    | 'contactId'
    | 'createdAt'
    | 'doubleSendBlocked'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'historyId'
    | 'sendId'
    | 'sentAt'
    | 'stageId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly campaign: $SingleLinkAccessor<CampaignDefinition>;
    readonly consentRecord: $SingleLinkAccessor<ConsentRecord>;
    readonly engagementHistory: $SingleLinkAccessor<EngagementHistory>;
    readonly stageRecord: $SingleLinkAccessor<LeadLifecycleStage>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CampaignId'
     */
    readonly campaignId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChannelType'
     */
    readonly channelType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentGatePassed'
     */
    readonly consentGatePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentId'
     */
    readonly consentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContactId'
     */
    readonly contactId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DoubleSendBlocked'
     */
    readonly doubleSendBlocked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HistoryId'
     */
    readonly historyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SendId'
     */
    readonly sendId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SentAt'
     */
    readonly sentAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StageId'
     */
    readonly stageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CampaignSend, CampaignSend.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CampaignSend.Props = keyof CampaignSend.Props,
  > = $Osdk.Instance<CampaignSend, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CampaignSend.Props = keyof CampaignSend.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CampaignSend extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CampaignSend';
  primaryKeyApiName: 'sendId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CampaignSend.ObjectSet;
    props: CampaignSend.Props;
    linksType: CampaignSend.Links;
    strictProps: CampaignSend.StrictProps;
    requiredProps: 'sendId';
    apiName: 'CampaignSend';
    description: 'A governed marketing campaign send event that records whether a campaign was dispatched to a contact, gated by consent and double-send checks.';
    displayName: 'Campaign Send';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      campaign: $ObjectMetadata.Link<CampaignDefinition, false>;
      consentRecord: $ObjectMetadata.Link<ConsentRecord, false>;
      engagementHistory: $ObjectMetadata.Link<EngagementHistory, false>;
      stageRecord: $ObjectMetadata.Link<LeadLifecycleStage, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sendId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CampaignId'
       */
      campaignId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChannelType'
       */
      channelType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentGatePassed'
       */
      consentGatePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentId'
       */
      consentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContactId'
       */
      contactId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DoubleSendBlocked'
       */
      doubleSendBlocked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HistoryId'
       */
      historyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SendId'
       */
      sendId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SentAt'
       */
      sentAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StageId'
       */
      stageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CampaignSend';
    status: 'ACTIVE';
    titleProperty: 'sendId';
    type: 'object';
    visibility: undefined;
  };
}

export const CampaignSend = {
  type: 'object',
  apiName: 'CampaignSend',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sendId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CampaignSend',
  },
} satisfies CampaignSend & { internalDoNotUseMetadata: { rid: string } } as CampaignSend;
