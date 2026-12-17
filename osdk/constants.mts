export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6201" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-620-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isic6201" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6201" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC-6201 Canonical Taxonomy" as const;
export const ONTOLOGY_SUMMARY = "ISIC-6201: cloud-itonami-isic-6201" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.BunruiTaikeiScheme" as const;
export const CANONICAL_PARENT_INTERFACE = "oac.SangyoKeizaiBunrui" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.BunruiTaikeiScheme)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "isic6201ToRepositoryAnchor",
    "fromObject": "Isic6201SchemeEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "isic6201ToCanonicalParent",
    "fromObject": "Isic6201SchemeEntry",
    "targetObject": "oac.BunruiTaikeiScheme",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 12 as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-6201-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Isic6201SchemeEntry": "schemeEntryId",
  "Isic6201ConceptNode": "conceptNodeId",
  "Isic6201CrosswalkEdge": "crosswalkEdgeId",
  "Isic6201Receipt": "receiptId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-taxonomy-scheme": {
    "objectType": "Isic6201SchemeEntry",
    "primaryKey": "schemeEntryId"
  },
  "register-concept-node": {
    "objectType": "Isic6201ConceptNode",
    "primaryKey": "conceptNodeId"
  },
  "record-crosswalk-edge": {
    "objectType": "Isic6201CrosswalkEdge",
    "primaryKey": "crosswalkEdgeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
