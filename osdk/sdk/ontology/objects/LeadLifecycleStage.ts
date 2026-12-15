import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace LeadLifecycleStage {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'enteredAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'isValidTransition'
    | 'leadId'
    | 'sequenceIndex'
    | 'stageId'
    | 'stageName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly triggeringSends: CampaignSend.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EnteredAt'
     */
    readonly enteredAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsValidTransition'
     */
    readonly isValidTransition: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeadId'
     */
    readonly leadId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SequenceIndex'
     */
    readonly sequenceIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StageId'
     */
    readonly stageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StageName'
     */
    readonly stageName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LeadLifecycleStage, LeadLifecycleStage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeadLifecycleStage.Props = keyof LeadLifecycleStage.Props,
  > = $Osdk.Instance<LeadLifecycleStage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeadLifecycleStage.Props = keyof LeadLifecycleStage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LeadLifecycleStage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LeadLifecycleStage';
  primaryKeyApiName: 'stageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LeadLifecycleStage.ObjectSet;
    props: LeadLifecycleStage.Props;
    linksType: LeadLifecycleStage.Links;
    strictProps: LeadLifecycleStage.StrictProps;
    requiredProps: 'stageId';
    apiName: 'LeadLifecycleStage';
    description: 'A stage in the lead lifecycle progression (e.g., new, engaged, qualified, opportunity, closed-won) with sequence validation.';
    displayName: 'Lead Lifecycle Stage';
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
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      triggeringSends: $ObjectMetadata.Link<CampaignSend, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stageId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EnteredAt'
       */
      enteredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsValidTransition'
       */
      isValidTransition: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeadId'
       */
      leadId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SequenceIndex'
       */
      sequenceIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StageId'
       */
      stageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StageName'
       */
      stageName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LeadLifecycleStage';
    status: 'ACTIVE';
    titleProperty: 'stageId';
    type: 'object';
    visibility: undefined;
  };
}

export const LeadLifecycleStage = {
  type: 'object',
  apiName: 'LeadLifecycleStage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LeadLifecycleStage',
  },
} satisfies LeadLifecycleStage & { internalDoNotUseMetadata: { rid: string } } as LeadLifecycleStage;
