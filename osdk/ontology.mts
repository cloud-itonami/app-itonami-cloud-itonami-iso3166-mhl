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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mhl under ADR-2608130100 and ADR-0093.",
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

export const objRegistrationTrack = defineObject({
  apiName: "RegistrationTrack",
  displayName: "Registration Track",
  pluralDisplayName: "Registration Tracks",
  description: "Represents one of the two independent registration tracks in the Marshall Islands: offshore (IRI-administered RMI Corporate/Ships Registries) or domestic (Ministry of Finance busin",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackCode: str(),
    administeringAuthority: str(),
    statutoryBasis: str(),
    isDualTrackEligible: bool(),
    processingDaysEstimate: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryEntity = defineObject({
  apiName: "MarketEntryEntity",
  displayName: "Market-Entry Entity",
  pluralDisplayName: "Market-Entry Entitys",
  description: "A foreign or domestic entity seeking to conduct business within or from the Marshall Islands, tracked through its registration status across both tracks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    jurisdictionOfOrigin: str(),
    entityType: str(),
    registrationStatus: str(),
    lastUpdated: ts(),
    phaseId: str(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementLegalBasis = defineObject({
  apiName: "ProcurementLegalBasis",
  displayName: "Procurement Legal Basis",
  pluralDisplayName: "Procurement Legal Basises",
  description: "A legal instrument (statute, regulation, or COFA treaty provision) that governs public procurement eligibility and bidding rights in the Marshall Islands.",
  primaryKeyPropertyApiName: "basisId",
  titlePropertyApiName: "basisId",
  implementsInterfaces: interfaceMapping,
  properties: {
    basisId: str(),
    instrumentName: str(),
    isCurrent: bool(),
    cofaEligibility: bool(),
    effectiveDate: ts(),
    scopeDescription: str(),
    entityId: str(),
    factId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance workflow, modeled from the phase.cljk state-graph nodes (e.g., intake, eligibility-check, document-collection, approval, issuance).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    requiresApproval: bool(),
    estimatedDurationHours: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryFact = defineObject({
  apiName: "StatutoryFact",
  displayName: "Statutory Fact",
  pluralDisplayName: "Statutory Facts",
  description: "A verified legal fact encoded from MHL statutes and regulations, used as the authoritative reference data for compliance determinations.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factText: str(),
    sourceCitation: str(),
    isVerified: bool(),
    verificationDate: ts(),
    repealStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureRecord = defineObject({
  apiName: "CultureRecord",
  displayName: "Culture Record",
  pluralDisplayName: "Culture Records",
  description: "A cultural or contextual record from the culture-tx.edn data set, providing localized context for market-entry interactions in the Marshall Islands.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    culturalTerm: str(),
    englishGloss: str(),
    contextCategory: str(),
    usageFrequency: int(),
    lastReviewed: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityRegistrationTrack = defineLink({
  apiName: "entityRegistrationTrack",
  one: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "registrationTracks",
      displayName: "registrationTracks",
      pluralDisplayName: "registrationTracks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrationTrack,
    metadata: {
      apiName: "registeredEntities",
      displayName: "registeredEntities",
      pluralDisplayName: "registeredEntities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrackProcurementBasis = defineLink({
  apiName: "trackProcurementBasis",
  one: {
    object: objRegistrationTrack,
    metadata: {
      apiName: "applicableBases",
      displayName: "applicableBases",
      pluralDisplayName: "applicableBases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementLegalBasis,
    metadata: {
      apiName: "governingTrack",
      displayName: "governingTrack",
      pluralDisplayName: "governingTrack",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseComplianceEntity = defineLink({
  apiName: "phaseComplianceEntity",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "phasedEntities",
      displayName: "phasedEntities",
      pluralDisplayName: "phasedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "currentPhase",
      displayName: "currentPhase",
      pluralDisplayName: "currentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkStatutoryFactBasis = defineLink({
  apiName: "statutoryFactBasis",
  one: {
    object: objStatutoryFact,
    metadata: {
      apiName: "supportingFacts",
      displayName: "supportingFacts",
      pluralDisplayName: "supportingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementLegalBasis,
    metadata: {
      apiName: "referencedBy",
      displayName: "referencedBy",
      pluralDisplayName: "referencedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const linkCultureRecordEntity = defineLink({
  apiName: "cultureRecordEntity",
  one: {
    object: objCultureRecord,
    metadata: {
      apiName: "culturalContexts",
      displayName: "culturalContexts",
      pluralDisplayName: "culturalContexts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryEntity,
    metadata: {
      apiName: "associatedRecords",
      displayName: "associatedRecords",
      pluralDisplayName: "associatedRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objMarketEntryEntity,
  apiName: "register-market-entry-entity",
  displayName: "Register Market-Entry Entity",
  description: "Creates a new market-entry entity record and initiates the dual-track registration assessment, determining whether offshore, domestic, or both tracks apply.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    jurisdictionOfOrigin: reqStr(),
    entityType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStatutoryFact = defineCreateObjectAction({
  objectType: objStatutoryFact,
  apiName: "verify-statutory-fact",
  displayName: "Verify Statutory Fact",
  description: "Marks a statutory fact as verified against the official MHL source, updating the verification timestamp and confirming repeal status.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factText: reqStr(),
    sourceCitation: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transitions an entity's compliance workflow to the next phase, enforcing the interrupt-before-approval gate when the target phase requires approval.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    requiresApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateProcurementBasis = defineCreateObjectAction({
  objectType: objProcurementLegalBasis,
  apiName: "deactivate-procurement-basis",
  displayName: "Deactivate Procurement Basis",
  description: "Flags a procurement legal basis as repealed or superseded, preventing its use in active compliance determinations.",
  status: "active",
  parameterConfiguration: {
    basisId: reqStr(),
    instrumentName: reqStr(),
    isCurrent: reqBool(),
    cofaEligibility: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewCultureRecord = defineCreateObjectAction({
  objectType: objCultureRecord,
  apiName: "review-culture-record",
  displayName: "Review Culture Record",
  description: "Updates the last-reviewed timestamp and usage frequency for a cultural record after a periodic review cycle.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    culturalTerm: reqStr(),
    englishGloss: reqStr(),
    contextCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
