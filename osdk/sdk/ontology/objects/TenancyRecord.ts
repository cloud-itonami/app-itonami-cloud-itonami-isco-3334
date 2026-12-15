import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PropertyListing } from './PropertyListing.js';
import type { ConditionReport } from './ConditionReport.js';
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

export namespace TenancyRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'leaseEnd'
    | 'leaseStart'
    | 'listingId'
    | 'monthlyRent'
    | 'tenancyId'
    | 'tenantName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly conditionReports: ConditionReport.ObjectSet;
    readonly listing: $SingleLinkAccessor<PropertyListing>;
  }

  export interface Props {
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeaseEnd'
     */
    readonly leaseEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeaseStart'
     */
    readonly leaseStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MonthlyRent'
     */
    readonly monthlyRent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenancyId'
     */
    readonly tenancyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TenantName'
     */
    readonly tenantName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TenancyRecord, TenancyRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenancyRecord.Props = keyof TenancyRecord.Props,
  > = $Osdk.Instance<TenancyRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenancyRecord.Props = keyof TenancyRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TenancyRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TenancyRecord';
  primaryKeyApiName: 'tenancyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TenancyRecord.ObjectSet;
    props: TenancyRecord.Props;
    linksType: TenancyRecord.Links;
    strictProps: TenancyRecord.StrictProps;
    requiredProps: 'tenancyId';
    apiName: 'TenancyRecord';
    description: 'A lease or tenancy agreement record linking a property to a tenant, tracking occupancy and contractual terms.';
    displayName: 'Tenancy Record';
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
      listing: $ObjectMetadata.Link<PropertyListing, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tenancyId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeaseEnd'
       */
      leaseEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeaseStart'
       */
      leaseStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MonthlyRent'
       */
      monthlyRent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenancyId'
       */
      tenancyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenantName'
       */
      tenantName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TenancyRecord';
    status: 'ACTIVE';
    titleProperty: 'tenancyId';
    type: 'object';
    visibility: undefined;
  };
}

export const TenancyRecord = {
  type: 'object',
  apiName: 'TenancyRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tenancyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TenancyRecord',
  },
} satisfies TenancyRecord & { internalDoNotUseMetadata: { rid: string } } as TenancyRecord;
