import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRiderRoster = defineObject({
  apiName: "RiderRoster",
  displayName: "Rider Roster",
  pluralDisplayName: "Rider Rosters",
  description: "A scheduled roster entry assigning a motorcycle rider to a delivery shift.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riderName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    vehiclePlate: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryRecord = defineObject({
  apiName: "DeliveryRecord",
  displayName: "Delivery Record",
  pluralDisplayName: "Delivery Records",
  description: "An auditable log entry for a completed or in-progress motorcycle delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pickupAddress: str(),
    dropoffAddress: str(),
    packageWeightKg: dbl(),
    deliveredAt: ts(),
    isOnTime: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "A work order for motorcycle maintenance or repair tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vehiclePlate: str(),
    issueDescription: str(),
    estimatedCostYen: int(),
    openedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchDecision = defineObject({
  apiName: "DispatchDecision",
  displayName: "Dispatch Decision",
  pluralDisplayName: "Dispatch Decisions",
  description: "A governor-gated decision record produced by the dispatch actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionState: str(),
    governorVerdict: str(),
    decidedAt: ts(),
    requiresApproval: bool(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording state transitions in the dispatch pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    transitionLabel: str(),
    recordedAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRiderAssignedToDelivery = defineLink({
  apiName: "riderAssignedToDelivery",
  one: {
    object: objRiderRoster,
    metadata: {
      apiName: "deliveryRecords",
      displayName: "deliveryRecords",
      pluralDisplayName: "deliveryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRecord,
    metadata: {
      apiName: "riderRoster",
      displayName: "riderRoster",
      pluralDisplayName: "riderRoster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVehicleRequiresMaintenance = defineLink({
  apiName: "vehicleRequiresMaintenance",
  one: {
    object: objRiderRoster,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "riderRoster",
      displayName: "riderRoster",
      pluralDisplayName: "riderRoster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchDecisionGovernsDelivery = defineLink({
  apiName: "dispatchDecisionGovernsDelivery",
  one: {
    object: objDispatchDecision,
    metadata: {
      apiName: "deliveryRecords",
      displayName: "deliveryRecords",
      pluralDisplayName: "deliveryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRecord,
    metadata: {
      apiName: "dispatchDecision",
      displayName: "dispatchDecision",
      pluralDisplayName: "dispatchDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryTracksDecision = defineLink({
  apiName: "auditEntryTracksDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "dispatchDecisions",
      displayName: "dispatchDecisions",
      pluralDisplayName: "dispatchDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchDecision,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignRiderToShift = defineCreateObjectAction({
  objectType: objRiderRoster,
  apiName: "assign-rider-to-shift",
  displayName: "Assign Rider to Shift",
  description: "Assigns a rider and motorcycle to a delivery shift on the roster.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riderName: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogDeliveryCompletion = defineCreateObjectAction({
  objectType: objDeliveryRecord,
  apiName: "log-delivery-completion",
  displayName: "Log Delivery Completion",
  description: "Records the completion of a delivery with timestamp and on-time status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pickupAddress: reqStr(),
    dropoffAddress: reqStr(),
    packageWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenMaintenanceOrder = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "open-maintenance-order",
  displayName: "Open Maintenance Order",
  description: "Opens a new maintenance order for a motorcycle vehicle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehiclePlate: reqStr(),
    issueDescription: reqStr(),
    estimatedCostYen: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitDispatchDecision = defineCreateObjectAction({
  objectType: objDispatchDecision,
  apiName: "submit-dispatch-decision",
  displayName: "Submit Dispatch Decision",
  description: "Submits a governor-gated dispatch decision through the actor pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionState: reqStr(),
    governorVerdict: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable audit ledger entry recording a state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    transitionLabel: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
