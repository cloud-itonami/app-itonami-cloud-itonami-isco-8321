export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8321" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-832-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.motorcyclecourierdispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8321" as const;
export const ONTOLOGY_DISPLAY_NAME = "Motorcycle Courier Dispatch Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent motorcycle courier dispatch practice covering rider rosters, delivery records, maintenance orders, and governor-gated dispatch decisions under ISCO-08 8321." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/motorcycle-courier-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RiderRoster": "entityId",
  "DeliveryRecord": "entityId",
  "MaintenanceOrder": "entityId",
  "DispatchDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-rider-to-shift": {
    "objectType": "RiderRoster",
    "primaryKey": "entityId"
  },
  "log-delivery-completion": {
    "objectType": "DeliveryRecord",
    "primaryKey": "entityId"
  },
  "open-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  },
  "submit-dispatch-decision": {
    "objectType": "DispatchDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
