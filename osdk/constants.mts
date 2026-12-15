export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6201" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-620-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketingautomationcampaignlead" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6201" as const;
export const ONTOLOGY_DISPLAY_NAME = "Marketing Automation Campaign & Lead Lifecycle" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.4 6201 marketing-automation SaaS covering campaign sends, lead lifecycle transitions, consent gating, and append-only audit ledger." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marketing-automation-campaign-lead-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CampaignSend": "sendId",
  "LeadLifecycleStage": "stageId",
  "ConsentRecord": "consentId",
  "AuditLedgerEntry": "ledgerEntryId",
  "EngagementHistory": "historyId",
  "CampaignDefinition": "campaignId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-campaign-send": {
    "objectType": "CampaignSend",
    "primaryKey": "sendId"
  },
  "advance-lead-stage": {
    "objectType": "LeadLifecycleStage",
    "primaryKey": "stageId"
  },
  "revoke-contact-consent": {
    "objectType": "ConsentRecord",
    "primaryKey": "consentId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "validate-lead-score": {
    "objectType": "EngagementHistory",
    "primaryKey": "historyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
