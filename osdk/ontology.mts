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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3334 under ADR-2608130100 and ADR-0093.",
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

export const objPropertyListing = defineObject({
  apiName: "PropertyListing",
  displayName: "Property Listing",
  pluralDisplayName: "Property Listings",
  description: "A real estate listing record managed by the property-condition documentation robot, containing property details, pricing, and availability status.",
  primaryKeyPropertyApiName: "listingId",
  titlePropertyApiName: "listingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    listingId: str(),
    address: str(),
    askingPrice: dbl(),
    floorArea: dbl(),
    bedroomCount: int(),
    isAvailable: bool(),
    listedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenancyRecord = defineObject({
  apiName: "TenancyRecord",
  displayName: "Tenancy Record",
  pluralDisplayName: "Tenancy Records",
  description: "A lease or tenancy agreement record linking a property to a tenant, tracking occupancy and contractual terms.",
  primaryKeyPropertyApiName: "tenancyId",
  titlePropertyApiName: "tenancyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenancyId: str(),
    tenantName: str(),
    monthlyRent: dbl(),
    leaseStart: ts(),
    leaseEnd: ts(),
    isActive: bool(),
    listingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConditionReport = defineObject({
  apiName: "ConditionReport",
  displayName: "Condition Report",
  pluralDisplayName: "Condition Reports",
  description: "A property condition documentation record produced by the robotics pipeline, capturing inspection findings and maintenance needs.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    inspectionDate: ts(),
    overallCondition: str(),
    defectCount: int(),
    estimatedRepairCost: dbl(),
    isRobotGenerated: bool(),
    listingId: str(),
    runId: str(),
    tenancyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A governor-gated decision record from the RealEstateGovernor, capturing approval, escalation, or hold outcomes in the actor pipeline.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresHumanApproval: bool(),
    isHardInvariant: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorPipelineRun = defineObject({
  apiName: "ActorPipelineRun",
  displayName: "Actor Pipeline Run",
  pluralDisplayName: "Actor Pipeline Runs",
  description: "A record of a single execution of the RealEstateActor state graph, tracking the progression through intake, advise, govern, decide, and commit stages.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    currentStage: str(),
    startedAt: ts(),
    completedAt: ts(),
    isCommitted: bool(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPropertyHasListing = defineLink({
  apiName: "propertyHasListing",
  one: {
    object: objPropertyListing,
    metadata: {
      apiName: "conditionReports",
      displayName: "conditionReports",
      pluralDisplayName: "conditionReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConditionReport,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "listingId",
});

export const linkListingHasTenancy = defineLink({
  apiName: "listingHasTenancy",
  one: {
    object: objPropertyListing,
    metadata: {
      apiName: "tenancyRecords",
      displayName: "tenancyRecords",
      pluralDisplayName: "tenancyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenancyRecord,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "listingId",
});

export const linkPipelineRunProducedReport = defineLink({
  apiName: "pipelineRunProducedReport",
  one: {
    object: objActorPipelineRun,
    metadata: {
      apiName: "producedReports",
      displayName: "producedReports",
      pluralDisplayName: "producedReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConditionReport,
    metadata: {
      apiName: "pipelineRun",
      displayName: "pipelineRun",
      pluralDisplayName: "pipelineRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkPipelineRunTriggeredDecision = defineLink({
  apiName: "pipelineRunTriggeredDecision",
  one: {
    object: objActorPipelineRun,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "pipelineRun",
      displayName: "pipelineRun",
      pluralDisplayName: "pipelineRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkTenancyHasConditionReport = defineLink({
  apiName: "tenancyHasConditionReport",
  one: {
    object: objTenancyRecord,
    metadata: {
      apiName: "conditionReports",
      displayName: "conditionReports",
      pluralDisplayName: "conditionReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConditionReport,
    metadata: {
      apiName: "tenancy",
      displayName: "tenancy",
      pluralDisplayName: "tenancy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenancyId",
});

export const actionCreatePropertyListing = defineCreateObjectAction({
  objectType: objPropertyListing,
  apiName: "create-property-listing",
  displayName: "Create Property Listing",
  description: "Creates a new property listing record with initial availability status and pricing information.",
  status: "active",
  parameterConfiguration: {
    listingId: reqStr(),
    address: reqStr(),
    askingPrice: reqDbl(),
    floorArea: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateConditionReport = defineCreateObjectAction({
  objectType: objConditionReport,
  apiName: "generate-condition-report",
  displayName: "Generate Condition Report",
  description: "Triggers the robotics pipeline to produce a new property condition documentation report for a listing.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    inspectionDate: reqTs(),
    overallCondition: reqStr(),
    defectCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Approves a governor decision that is pending human-in-the-loop review, allowing the pipeline to proceed to commit.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalatePipelineRun = defineCreateObjectAction({
  objectType: objActorPipelineRun,
  apiName: "escalate-pipeline-run",
  displayName: "Escalate Pipeline Run",
  description: "Escalates an in-progress actor pipeline run to human review when the governor flags an escalation condition.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    currentStage: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateTenancy = defineCreateObjectAction({
  objectType: objTenancyRecord,
  apiName: "activate-tenancy",
  displayName: "Activate Tenancy",
  description: "Activates a tenancy record, marking it as currently occupied and linking it to the associated property listing.",
  status: "active",
  parameterConfiguration: {
    tenancyId: reqStr(),
    tenantName: reqStr(),
    monthlyRent: reqDbl(),
    leaseStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
