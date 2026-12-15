import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logDeliveryCompletion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveredAt: {
      displayName: 'DeliveredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    dropoffAddress: {
      displayName: 'DropoffAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isOnTime: {
      displayName: 'IsOnTime';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    packageWeightKg: {
      displayName: 'PackageWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pickupAddress: {
      displayName: 'PickupAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Records the completion of a delivery with timestamp and on-time status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly dropoffAddress: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnTime?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly packageWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly pickupAddress: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the completion of a delivery with timestamp and on-time status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logDeliveryCompletion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logDeliveryCompletion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the completion of a delivery with timestamp and on-time status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveredAt]
 * @param {ActionParam.PrimitiveType<"string">} dropoffAddress
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnTime]
 * @param {ActionParam.PrimitiveType<"double">} packageWeightKg
 * @param {ActionParam.PrimitiveType<"string">} pickupAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logDeliveryCompletion extends ActionDefinition<logDeliveryCompletion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logDeliveryCompletion';
    description: 'Records the completion of a delivery with timestamp and on-time status.';
    displayName: 'Log Delivery Completion';
    modifiedEntities: {
      DeliveryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logDeliveryCompletion.ParamsDefinition;
    rid: 'ri.action.log-delivery-completion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-delivery-completion';

    signatures: logDeliveryCompletion.Signatures;
  };
  apiName: 'logDeliveryCompletion';
  type: 'action';
  unsanitizedApiName: 'log-delivery-completion';
  osdkMetadata: typeof $osdkMetadata;
}

export const logDeliveryCompletion: logDeliveryCompletion = {
  apiName: 'logDeliveryCompletion',
  type: 'action',
  unsanitizedApiName: 'log-delivery-completion',
  osdkMetadata: $osdkMetadata,
};
