export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kenchi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kenchi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kenchivaluation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKenchi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kenchi Provenance-Gated Valuation" as const;
export const ONTOLOGY_SUMMARY = "A provenance-gated, multi-source real-estate valuation ontology where independent observations are fused under a ProvenanceGovernor that refuses to emit point estimates when evidence is insufficient." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kenchiValuationToRepositoryAnchor",
    "fromObject": "Observation",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kenchiValuationToCanonicalParent",
    "fromObject": "Observation",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/kenchi-valuation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Observation": "entityId",
  "Parcel": "entityId",
  "ProvenanceGovernor": "entityId",
  "SourceRegistry": "entityId",
  "ValuationResult": "entityId",
  "RegionReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-observation": {
    "objectType": "Observation",
    "primaryKey": "entityId"
  },
  "register-source": {
    "objectType": "SourceRegistry",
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
  "publish-region-report": {
    "objectType": "RegionReport",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
