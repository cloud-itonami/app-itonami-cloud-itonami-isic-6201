import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CampaignSend } from './CampaignSend.js';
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

export namespace EngagementHistory {
  export type PropertyKeys =
    | 'clickRate'
    | 'contactId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'historyId'
    | 'lastEngagedAt'
    | 'openRate'
    | 'replyCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly relatedSends: CampaignSend.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClickRate'
     */
    readonly clickRate: $PropType['double'] | undefined;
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
    readonly historyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LastEngagedAt'
     */
    readonly lastEngagedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpenRate'
     */
    readonly openRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReplyCount'
     */
    readonly replyCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EngagementHistory, EngagementHistory.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngagementHistory.Props = keyof EngagementHistory.Props,
  > = $Osdk.Instance<EngagementHistory, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngagementHistory.Props = keyof EngagementHistory.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EngagementHistory extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EngagementHistory';
  primaryKeyApiName: 'historyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EngagementHistory.ObjectSet;
    props: EngagementHistory.Props;
    linksType: EngagementHistory.Links;
    strictProps: EngagementHistory.StrictProps;
    requiredProps: 'historyId';
    apiName: 'EngagementHistory';
    description: 'Aggregated engagement metrics for a contact used to validate lead scoring against ground truth.';
    displayName: 'Engagement History';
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
      relatedSends: $ObjectMetadata.Link<CampaignSend, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'historyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClickRate'
       */
      clickRate: $PropertyDef<'double', 'nullable', 'single'>;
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
      historyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastEngagedAt'
       */
      lastEngagedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpenRate'
       */
      openRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReplyCount'
       */
      replyCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.EngagementHistory';
    status: 'ACTIVE';
    titleProperty: 'historyId';
    type: 'object';
    visibility: undefined;
  };
}

export const EngagementHistory = {
  type: 'object',
  apiName: 'EngagementHistory',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'historyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EngagementHistory',
  },
} satisfies EngagementHistory & { internalDoNotUseMetadata: { rid: string } } as EngagementHistory;
