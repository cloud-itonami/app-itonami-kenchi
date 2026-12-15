export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kenchi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kenchi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kenchivaluation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKenchi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kenchi Valuation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Provenance-gated, multi-source real-estate valuation ontology that fuses disagreeing authority observations into uncertainty-quantified external-market values." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kenchi-valuation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Parcel": "entityId",
  "Observation": "entityId",
  "ValuationResult": "entityId",
  "ProvenanceGovernor": "entityId",
  "SourceRegistry": "entityId",
  "RegionReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-observation": {
    "objectType": "Observation",
    "primaryKey": "entityId"
  },
  "run-fusion": {
    "objectType": "ValuationResult",
    "primaryKey": "entityId"
  },
  "evaluate-governor": {
    "objectType": "ProvenanceGovernor",
    "primaryKey": "entityId"
  },
  "register-source": {
    "objectType": "SourceRegistry",
    "primaryKey": "entityId"
  },
  "publish-region-report": {
    "objectType": "RegionReport",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
