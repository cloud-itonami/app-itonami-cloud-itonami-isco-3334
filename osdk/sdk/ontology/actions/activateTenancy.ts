import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateTenancy {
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
    leaseEnd: {
      displayName: 'LeaseEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    leaseStart: {
      displayName: 'LeaseStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    monthlyRent: {
      displayName: 'MonthlyRent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    tenancyId: {
      displayName: 'TenancyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenantName: {
      displayName: 'TenantName';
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
   * Activates a tenancy record, marking it as currently occupied and linking it to the associated property listing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly leaseEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly leaseStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly listingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly monthlyRent: ActionParam.PrimitiveType<'double'>;

    readonly tenancyId: ActionParam.PrimitiveType<'string'>;

    readonly tenantName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a tenancy record, marking it as currently occupied and linking it to the associated property listing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateTenancy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateTenancy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a tenancy record, marking it as currently occupied and linking it to the associated property listing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [leaseEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} leaseStart
 * @param {ActionParam.PrimitiveType<"string">} [listingId]
 * @param {ActionParam.PrimitiveType<"double">} monthlyRent
 * @param {ActionParam.PrimitiveType<"string">} tenancyId
 * @param {ActionParam.PrimitiveType<"string">} tenantName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateTenancy extends ActionDefinition<activateTenancy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateTenancy';
    description: 'Activates a tenancy record, marking it as currently occupied and linking it to the associated property listing.';
    displayName: 'Activate Tenancy';
    modifiedEntities: {
      TenancyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: activateTenancy.ParamsDefinition;
    rid: 'ri.action.activate-tenancy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-tenancy';

    signatures: activateTenancy.Signatures;
  };
  apiName: 'activateTenancy';
  type: 'action';
  unsanitizedApiName: 'activate-tenancy';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateTenancy: activateTenancy = {
  apiName: 'activateTenancy',
  type: 'action',
  unsanitizedApiName: 'activate-tenancy',
  osdkMetadata: $osdkMetadata,
};
