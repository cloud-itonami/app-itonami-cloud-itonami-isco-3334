export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3334" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-333-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.realestatepropertymanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3334" as const;
export const ONTOLOGY_DISPLAY_NAME = "Real Estate & Property Management Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent real estate and property management practice covering property listings, tenancy records, condition documentation, and governor-gated actor decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/real-estate-property-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PropertyListing": "listingId",
  "TenancyRecord": "tenancyId",
  "ConditionReport": "reportId",
  "GovernorDecision": "decisionId",
  "ActorPipelineRun": "runId"
} as const;
export const ACTION_BINDINGS = {
  "create-property-listing": {
    "objectType": "PropertyListing",
    "primaryKey": "listingId"
  },
  "generate-condition-report": {
    "objectType": "ConditionReport",
    "primaryKey": "reportId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "escalate-pipeline-run": {
    "objectType": "ActorPipelineRun",
    "primaryKey": "runId"
  },
  "activate-tenancy": {
    "objectType": "TenancyRecord",
    "primaryKey": "tenancyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
