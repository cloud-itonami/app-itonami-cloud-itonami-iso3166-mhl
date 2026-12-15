export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mhl" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mhlmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mhl" as const;
export const ONTOLOGY_DISPLAY_NAME = "Marshall Islands Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the dual-track registration structure (offshore RMI registries vs. domestic business license), procurement legal basis, and COFA trade privileges for market-entry compliance in the Marshall Isl" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mhl-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegistrationTrack": "entityId",
  "MarketEntryEntity": "entityId",
  "ProcurementLegalBasis": "basisId",
  "CompliancePhase": "phaseId",
  "StatutoryFact": "factId",
  "CultureRecord": "recordId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "verify-statutory-fact": {
    "objectType": "StatutoryFact",
    "primaryKey": "factId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "deactivate-procurement-basis": {
    "objectType": "ProcurementLegalBasis",
    "primaryKey": "basisId"
  },
  "review-culture-record": {
    "objectType": "CultureRecord",
    "primaryKey": "recordId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
