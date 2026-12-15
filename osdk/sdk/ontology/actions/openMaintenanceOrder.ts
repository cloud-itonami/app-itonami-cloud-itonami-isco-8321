import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openMaintenanceOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedCostYen: {
      displayName: 'EstimatedCostYen';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issueDescription: {
      displayName: 'IssueDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vehiclePlate: {
      displayName: 'VehiclePlate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Opens a new maintenance order for a motorcycle vehicle.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCostYen: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issueDescription: ActionParam.PrimitiveType<'string'>;

    readonly openedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehiclePlate: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new maintenance order for a motorcycle vehicle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openMaintenanceOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openMaintenanceOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new maintenance order for a motorcycle vehicle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} estimatedCostYen
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"string">} issueDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vehiclePlate
 */
export interface openMaintenanceOrder extends ActionDefinition<openMaintenanceOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openMaintenanceOrder';
    description: 'Opens a new maintenance order for a motorcycle vehicle.';
    displayName: 'Open Maintenance Order';
    modifiedEntities: {
      MaintenanceOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: openMaintenanceOrder.ParamsDefinition;
    rid: 'ri.action.open-maintenance-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-maintenance-order';

    signatures: openMaintenanceOrder.Signatures;
  };
  apiName: 'openMaintenanceOrder';
  type: 'action';
  unsanitizedApiName: 'open-maintenance-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const openMaintenanceOrder: openMaintenanceOrder = {
  apiName: 'openMaintenanceOrder',
  type: 'action',
  unsanitizedApiName: 'open-maintenance-order',
  osdkMetadata: $osdkMetadata,
};
