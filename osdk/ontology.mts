import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objObservation = defineObject({
  apiName: "Observation",
  displayName: "Observation",
  pluralDisplayName: "Observations",
  description: "A single data point gathered from an independent authority (e.g., a land registry, OECD HPI, or commercial broker feed). Observations are never trusted in isolation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUri: str(),
    observedValue: dbl(),
    observedAt: ts(),
    confidenceBand: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParcel = defineObject({
  apiName: "Parcel",
  displayName: "Parcel",
  pluralDisplayName: "Parcels",
  description: "A real-estate parcel under valuation — the subject of the fusion pipeline. Each parcel aggregates observations from multiple disagreeing authorities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    landAreaTsubo: dbl(),
    buildingAreaM2: dbl(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceGovernor = defineObject({
  apiName: "ProvenanceGovernor",
  displayName: "ProvenanceGovernor",
  pluralDisplayName: "ProvenanceGovernors",
  description: "The governance authority that gates valuation outputs. It enforces evidence sufficiency, disagreement tolerance, and egress policy before any result is published.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    minSourceCount: int(),
    maxDisagreementRatio: dbl(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceRegistry = defineObject({
  apiName: "SourceRegistry",
  displayName: "SourceRegistry",
  pluralDisplayName: "SourceRegistrys",
  description: "A registry of independent data authorities contributing observations. Tracks source health, freshness, and trust posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    sourceType: str(),
    lastSyncedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValuationResult = defineObject({
  apiName: "ValuationResult",
  displayName: "ValuationResult",
  pluralDisplayName: "ValuationResults",
  description: "The fused, uncertainty-quantified output of the valuation pipeline. May be a point estimate with confidence bounds or a refusal (wide band / insufficient evidence).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pointEstimate: dbl(),
    lowerBound: dbl(),
    upperBound: dbl(),
    refusalReason: str(),
    fusedAt: ts(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionReport = defineObject({
  apiName: "RegionReport",
  displayName: "RegionReport",
  pluralDisplayName: "RegionReports",
  description: "An aggregated valuation summary for a geographic region, compiled from multiple parcel-level results under governor oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    medianValuePerTsubo: dbl(),
    parcelCount: int(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkParcelObservations = defineLink({
  apiName: "parcelObservations",
  one: {
    object: objParcel,
    metadata: {
      apiName: "parcel",
      displayName: "parcel",
      pluralDisplayName: "parcel",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservation,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceObservations = defineLink({
  apiName: "sourceObservations",
  one: {
    object: objSourceRegistry,
    metadata: {
      apiName: "sourceRegistry",
      displayName: "sourceRegistry",
      pluralDisplayName: "sourceRegistry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservation,
    metadata: {
      apiName: "observationsRef2",
      displayName: "observationsRef2",
      pluralDisplayName: "observationsRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParcelValuations = defineLink({
  apiName: "parcelValuations",
  one: {
    object: objParcel,
    metadata: {
      apiName: "parcelViaParcelValuations",
      displayName: "parcelViaParcelValuations",
      pluralDisplayName: "parcelViaParcelValuations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValuationResult,
    metadata: {
      apiName: "valuations",
      displayName: "valuations",
      pluralDisplayName: "valuations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorValuations = defineLink({
  apiName: "governorValuations",
  one: {
    object: objProvenanceGovernor,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValuationResult,
    metadata: {
      apiName: "valuationsRef4",
      displayName: "valuationsRef4",
      pluralDisplayName: "valuationsRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegionValuations = defineLink({
  apiName: "regionValuations",
  one: {
    object: objRegionReport,
    metadata: {
      apiName: "regionReport",
      displayName: "regionReport",
      pluralDisplayName: "regionReport",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValuationResult,
    metadata: {
      apiName: "valuationsRef5",
      displayName: "valuationsRef5",
      pluralDisplayName: "valuationsRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kenchiValuationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kenchiValuationGovernedRecords",
      displayName: "kenchiValuationGovernedRecords",
      pluralDisplayName: "kenchiValuationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservation,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kenchiValuationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kenchiValuationDomainItems",
      displayName: "kenchiValuationDomainItems",
      pluralDisplayName: "kenchiValuationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestObservation = defineCreateObjectAction({
  objectType: objObservation,
  apiName: "ingest-observation",
  displayName: "Ingest Observation",
  description: "Registers a new observation from an independent authority, validating source URI and confidence band before admission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUri: reqStr(),
    observedValue: reqDbl(),
    observedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSource = defineCreateObjectAction({
  objectType: objSourceRegistry,
  apiName: "register-source",
  displayName: "Register Source",
  description: "Adds a new data authority to the source registry, establishing its trust posture and sync schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceName: reqStr(),
    sourceType: reqStr(),
    lastSyncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunFusion = defineCreateObjectAction({
  objectType: objValuationResult,
  apiName: "run-fusion",
  displayName: "Run Fusion",
  description: "Executes the multi-source fusion pipeline for a parcel, producing an uncertainty-quantified valuation or a refusal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pointEstimate: reqDbl(),
    lowerBound: reqDbl(),
    upperBound: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernor = defineCreateObjectAction({
  objectType: objProvenanceGovernor,
  apiName: "evaluate-governor",
  displayName: "Evaluate Governor",
  description: "Re-evaluates a governor's evidence sufficiency and disagreement thresholds against current observation data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    minSourceCount: reqInt(),
    maxDisagreementRatio: reqDbl(),
    activatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRegionReport = defineCreateObjectAction({
  objectType: objRegionReport,
  apiName: "publish-region-report",
  displayName: "Publish Region Report",
  description: "Compiles and publishes an aggregated regional valuation report from eligible parcel-level results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionCode: reqStr(),
    medianValuePerTsubo: reqDbl(),
    parcelCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
