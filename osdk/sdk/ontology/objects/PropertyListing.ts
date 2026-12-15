import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConditionReport } from './ConditionReport.js';
import type { TenancyRecord } from './TenancyRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PropertyListing {
  export type PropertyKeys =
    | 'address'
    | 'askingPrice'
    | 'bedroomCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'floorArea'
    | 'governanceStatus'
    | 'isAvailable'
    | 'listedAt'
    | 'listingId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly conditionReports: ConditionReport.ObjectSet;
    readonly tenancyRecords: TenancyRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Address'
     */
    readonly address: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AskingPrice'
     */
    readonly askingPrice: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BedroomCount'
     */
    readonly bedroomCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FloorArea'
     */
    readonly floorArea: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAvailable'
     */
    readonly isAvailable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListedAt'
     */
    readonly listedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PropertyListing, PropertyListing.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PropertyListing.Props = keyof PropertyListing.Props,
  > = $Osdk.Instance<PropertyListing, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PropertyListing.Props = keyof PropertyListing.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PropertyListing extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PropertyListing';
  primaryKeyApiName: 'listingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PropertyListing.ObjectSet;
    props: PropertyListing.Props;
    linksType: PropertyListing.Links;
    strictProps: PropertyListing.StrictProps;
    requiredProps: 'listingId';
    apiName: 'PropertyListing';
    description: 'A real estate listing record managed by the property-condition documentation robot, containing property details, pricing, and availability status.';
    displayName: 'Property Listing';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      conditionReports: $ObjectMetadata.Link<ConditionReport, true>;
      tenancyRecords: $ObjectMetadata.Link<TenancyRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'listingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Address'
       */
      address: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AskingPrice'
       */
      askingPrice: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BedroomCount'
       */
      bedroomCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FloorArea'
       */
      floorArea: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAvailable'
       */
      isAvailable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListedAt'
       */
      listedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PropertyListing';
    status: 'ACTIVE';
    titleProperty: 'listingId';
    type: 'object';
    visibility: undefined;
  };
}

export const PropertyListing = {
  type: 'object',
  apiName: 'PropertyListing',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'listingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PropertyListing',
  },
} satisfies PropertyListing & { internalDoNotUseMetadata: { rid: string } } as PropertyListing;
