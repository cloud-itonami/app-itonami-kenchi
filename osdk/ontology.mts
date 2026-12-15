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
  description: "Common governed interface for cloud-itonami/app-itonami-kenchi under ADR-2608130100 and ADR-0093.",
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

export const objParcel = defineObject({
  apiName: "Parcel",
  displayName: "Parcel",
  pluralDisplayName: "Parcels",
  description: "A real-estate parcel under valuation, identified by canonical registry ID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    landAreaSquareMeters: dbl(),
    buildingAreaSquareMeters: dbl(),
    lastSurveyTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservation = defineObject({
  apiName: "Observation",
  displayName: "Observation",
  pluralDisplayName: "Observations",
  description: "A single valuation data point from an independent authority source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceAuthority: str(),
    reportedValue: dbl(),
    confidenceScore: dbl(),
    observedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValuationResult = defineObject({
  apiName: "ValuationResult",
  displayName: "Valuation Result",
  pluralDisplayName: "Valuation Results",
  description: "The fused, uncertainty-quantified valuation output for a parcel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pointEstimate: dbl(),
    bandLower: dbl(),
    bandUpper: dbl(),
    refusalReason: str(),
    computedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceGovernor = defineObject({
  apiName: "ProvenanceGovernor",
  displayName: "Provenance Governor",
  pluralDisplayName: "Provenance Governors",
  description: "The governance layer that gates valuation outputs based on evidence sufficiency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    minSourceCount: int(),
    maxDisagreementRatio: dbl(),
    governorActive: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceRegistry = defineObject({
  apiName: "SourceRegistry",
  displayName: "Source Registry",
  pluralDisplayName: "Source Registrys",
  description: "A registered data source with its provenance contract and trust profile.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    provenanceContract: str(),
    ingestFrequency: str(),
    trustLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionReport = defineObject({
  apiName: "RegionReport",
  displayName: "Region Report",
  pluralDisplayName: "Region Reports",
  description: "An aggregated valuation report for a geographic region.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    medianValue: dbl(),
    parcelCount: int(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkGovernorEvaluates = defineLink({
  apiName: "governorEvaluates",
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
      apiName: "evaluatedResults",
      displayName: "evaluatedResults",
      pluralDisplayName: "evaluatedResults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceProvides = defineLink({
  apiName: "sourceProvides",
  one: {
    object: objSourceRegistry,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservation,
    metadata: {
      apiName: "observationsRef4",
      displayName: "observationsRef4",
      pluralDisplayName: "observationsRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegionContains = defineLink({
  apiName: "regionContains",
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
    object: objParcel,
    metadata: {
      apiName: "parcels",
      displayName: "parcels",
      pluralDisplayName: "parcels",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestObservation = defineCreateObjectAction({
  objectType: objObservation,
  apiName: "ingest-observation",
  displayName: "Ingest Observation",
  description: "Record a new observation from a registered source authority against a parcel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceAuthority: reqStr(),
    reportedValue: reqDbl(),
    confidenceScore: reqDbl(),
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
  description: "Trigger the multi-source fusion pipeline to produce a valuation for a parcel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pointEstimate: reqDbl(),
    bandLower: reqDbl(),
    bandUpper: reqDbl(),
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
  description: "Re-evaluate a governor rule against current evidence to check sufficiency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    minSourceCount: reqInt(),
    maxDisagreementRatio: reqDbl(),
    governorActive: reqBool(),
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
  description: "Add a new data source to the registry with its provenance contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceName: reqStr(),
    provenanceContract: reqStr(),
    ingestFrequency: reqStr(),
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
  description: "Aggregate and publish a valuation report for a geographic region.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionCode: reqStr(),
    medianValue: reqDbl(),
    parcelCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
