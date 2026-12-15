import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6201 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCampaignSend = defineObject({
  apiName: "CampaignSend",
  displayName: "Campaign Send",
  pluralDisplayName: "Campaign Sends",
  description: "A governed marketing campaign send event that records whether a campaign was dispatched to a contact, gated by consent and double-send checks.",
  primaryKeyPropertyApiName: "sendId",
  titlePropertyApiName: "sendId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sendId: str(),
    campaignId: str(),
    contactId: str(),
    sentAt: ts(),
    consentGatePassed: bool(),
    doubleSendBlocked: bool(),
    channelType: str(),
    consentId: str(),
    historyId: str(),
    stageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeadLifecycleStage = defineObject({
  apiName: "LeadLifecycleStage",
  displayName: "Lead Lifecycle Stage",
  pluralDisplayName: "Lead Lifecycle Stages",
  description: "A stage in the lead lifecycle progression (e.g., new, engaged, qualified, opportunity, closed-won) with sequence validation.",
  primaryKeyPropertyApiName: "stageId",
  titlePropertyApiName: "stageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stageId: str(),
    leadId: str(),
    stageName: str(),
    enteredAt: ts(),
    sequenceIndex: int(),
    isValidTransition: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentRecord = defineObject({
  apiName: "ConsentRecord",
  displayName: "Consent Record",
  pluralDisplayName: "Consent Records",
  description: "A record of marketing consent status for a contact, including revocation state and timestamp.",
  primaryKeyPropertyApiName: "consentId",
  titlePropertyApiName: "consentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consentId: str(),
    contactId: str(),
    grantedAt: ts(),
    revokedAt: ts(),
    isRevoked: bool(),
    consentSource: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable entry in the audit ledger recording governed operations and their outcomes.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    operationType: str(),
    actorId: str(),
    occurredAt: ts(),
    outcome: str(),
    payloadHash: str(),
    stageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngagementHistory = defineObject({
  apiName: "EngagementHistory",
  displayName: "Engagement History",
  pluralDisplayName: "Engagement Historys",
  description: "Aggregated engagement metrics for a contact used to validate lead scoring against ground truth.",
  primaryKeyPropertyApiName: "historyId",
  titlePropertyApiName: "historyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    historyId: str(),
    contactId: str(),
    openRate: dbl(),
    clickRate: dbl(),
    replyCount: int(),
    lastEngagedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCampaignDefinition = defineObject({
  apiName: "CampaignDefinition",
  displayName: "Campaign Definition",
  pluralDisplayName: "Campaign Definitions",
  description: "A marketing campaign definition containing targeting criteria, content, and scheduling parameters.",
  primaryKeyPropertyApiName: "campaignId",
  titlePropertyApiName: "campaignId",
  implementsInterfaces: interfaceMapping,
  properties: {
    campaignId: str(),
    campaignName: str(),
    targetSegment: str(),
    scheduledAt: ts(),
    isActive: bool(),
    contentTemplate: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignSends = defineLink({
  apiName: "campaignSends",
  one: {
    object: objCampaignDefinition,
    metadata: {
      apiName: "sends",
      displayName: "sends",
      pluralDisplayName: "sends",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaignSend,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "campaignId",
});

export const linkContactConsent = defineLink({
  apiName: "contactConsent",
  one: {
    object: objConsentRecord,
    metadata: {
      apiName: "gatedSends",
      displayName: "gatedSends",
      pluralDisplayName: "gatedSends",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaignSend,
    metadata: {
      apiName: "consentRecord",
      displayName: "consentRecord",
      pluralDisplayName: "consentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "consentId",
});

export const linkLeadStageHistory = defineLink({
  apiName: "leadStageHistory",
  one: {
    object: objLeadLifecycleStage,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "stageRecord",
      displayName: "stageRecord",
      pluralDisplayName: "stageRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stageId",
});

export const linkEngagementForContact = defineLink({
  apiName: "engagementForContact",
  one: {
    object: objEngagementHistory,
    metadata: {
      apiName: "relatedSends",
      displayName: "relatedSends",
      pluralDisplayName: "relatedSends",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaignSend,
    metadata: {
      apiName: "engagementHistory",
      displayName: "engagementHistory",
      pluralDisplayName: "engagementHistory",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "historyId",
});

export const linkStageAuditTrail = defineLink({
  apiName: "stageAuditTrail",
  one: {
    object: objLeadLifecycleStage,
    metadata: {
      apiName: "triggeringSends",
      displayName: "triggeringSends",
      pluralDisplayName: "triggeringSends",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaignSend,
    metadata: {
      apiName: "stageRecord",
      displayName: "stageRecord",
      pluralDisplayName: "stageRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stageId",
});

export const actionDispatchCampaignSend = defineCreateObjectAction({
  objectType: objCampaignSend,
  apiName: "dispatch-campaign-send",
  displayName: "Dispatch Campaign Send",
  description: "Creates a new campaign send event after validating consent-revoked-send-gate and double-send-gate checks.",
  status: "active",
  parameterConfiguration: {
    sendId: reqStr(),
    campaignId: reqStr(),
    contactId: reqStr(),
    sentAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceLeadStage = defineCreateObjectAction({
  objectType: objLeadLifecycleStage,
  apiName: "advance-lead-stage",
  displayName: "Advance Lead Stage",
  description: "Transitions a lead to the next lifecycle stage, enforcing stage-sequence-gate validation for valid forward steps only.",
  status: "active",
  parameterConfiguration: {
    stageId: reqStr(),
    leadId: reqStr(),
    stageName: reqStr(),
    enteredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeContactConsent = defineCreateObjectAction({
  objectType: objConsentRecord,
  apiName: "revoke-contact-consent",
  displayName: "Revoke Contact Consent",
  description: "Marks a consent record as revoked, which blocks all future campaign sends to the associated contact.",
  status: "active",
  parameterConfiguration: {
    consentId: reqStr(),
    contactId: reqStr(),
    grantedAt: reqTs(),
    revokedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger recording the outcome of a governed operation.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    operationType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateLeadScore = defineCreateObjectAction({
  objectType: objEngagementHistory,
  apiName: "validate-lead-score",
  displayName: "Validate Lead Score",
  description: "Compares a proposed lead score against engagement-history ground truth to detect scoring anomalies.",
  status: "active",
  parameterConfiguration: {
    historyId: reqStr(),
    contactId: reqStr(),
    openRate: reqDbl(),
    clickRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
