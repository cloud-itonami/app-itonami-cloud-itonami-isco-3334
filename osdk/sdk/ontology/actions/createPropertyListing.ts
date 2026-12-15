import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createPropertyListing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    address: {
      displayName: 'Address';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    askingPrice: {
      displayName: 'AskingPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    bedroomCount: {
      displayName: 'BedroomCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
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
    floorArea: {
      displayName: 'FloorArea';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listedAt: {
      displayName: 'ListedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    listingId: {
      displayName: 'ListingId';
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
   * Creates a new property listing record with initial availability status and pricing information.
   */
  export interface Params {
    readonly address: ActionParam.PrimitiveType<'string'>;

    readonly askingPrice: ActionParam.PrimitiveType<'double'>;

    readonly bedroomCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly floorArea: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly listingId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new property listing record with initial availability status and pricing information.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createPropertyListing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createPropertyListing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new property listing record with initial availability status and pricing information.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} address
 * @param {ActionParam.PrimitiveType<"double">} askingPrice
 * @param {ActionParam.PrimitiveType<"integer">} [bedroomCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} floorArea
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [listedAt]
 * @param {ActionParam.PrimitiveType<"string">} listingId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createPropertyListing extends ActionDefinition<createPropertyListing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createPropertyListing';
    description: 'Creates a new property listing record with initial availability status and pricing information.';
    displayName: 'Create Property Listing';
    modifiedEntities: {
      PropertyListing: {
        created: true;
        modified: false;
      };
    };
    parameters: createPropertyListing.ParamsDefinition;
    rid: 'ri.action.create-property-listing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-property-listing';

    signatures: createPropertyListing.Signatures;
  };
  apiName: 'createPropertyListing';
  type: 'action';
  unsanitizedApiName: 'create-property-listing';
  osdkMetadata: typeof $osdkMetadata;
}

export const createPropertyListing: createPropertyListing = {
  apiName: 'createPropertyListing',
  type: 'action',
  unsanitizedApiName: 'create-property-listing',
  osdkMetadata: $osdkMetadata,
};
