import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignRiderToShift {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riderName: {
      displayName: 'RiderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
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
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Assigns a rider and motorcycle to a delivery shift on the roster.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riderName: ActionParam.PrimitiveType<'string'>;

    readonly shiftEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehiclePlate?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a rider and motorcycle to a delivery shift on the roster.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignRiderToShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignRiderToShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a rider and motorcycle to a delivery shift on the roster.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} riderName
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [vehiclePlate]
 */
export interface assignRiderToShift extends ActionDefinition<assignRiderToShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignRiderToShift';
    description: 'Assigns a rider and motorcycle to a delivery shift on the roster.';
    displayName: 'Assign Rider to Shift';
    modifiedEntities: {
      RiderRoster: {
        created: true;
        modified: false;
      };
    };
    parameters: assignRiderToShift.ParamsDefinition;
    rid: 'ri.action.assign-rider-to-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-rider-to-shift';

    signatures: assignRiderToShift.Signatures;
  };
  apiName: 'assignRiderToShift';
  type: 'action';
  unsanitizedApiName: 'assign-rider-to-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignRiderToShift: assignRiderToShift = {
  apiName: 'assignRiderToShift',
  type: 'action',
  unsanitizedApiName: 'assign-rider-to-shift',
  osdkMetadata: $osdkMetadata,
};
