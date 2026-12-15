import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConditionReport } from './ConditionReport.js';
import type { GovernorDecision } from './GovernorDecision.js';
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

export namespace ActorPipelineRun {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'currentStage'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCommitted'
    | 'retryCount'
    | 'runId'
    | 'startedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly decisions: GovernorDecision.ObjectSet;
    readonly producedReports: ConditionReport.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentStage'
     */
    readonly currentStage: $PropType['string'] | undefined;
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
     *   display name: 'IsCommitted'
     */
    readonly isCommitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetryCount'
     */
    readonly retryCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ActorPipelineRun, ActorPipelineRun.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ActorPipelineRun.Props = keyof ActorPipelineRun.Props,
  > = $Osdk.Instance<ActorPipelineRun, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ActorPipelineRun.Props = keyof ActorPipelineRun.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ActorPipelineRun extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ActorPipelineRun';
  primaryKeyApiName: 'runId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ActorPipelineRun.ObjectSet;
    props: ActorPipelineRun.Props;
    linksType: ActorPipelineRun.Links;
    strictProps: ActorPipelineRun.StrictProps;
    requiredProps: 'runId';
    apiName: 'ActorPipelineRun';
    description: 'A record of a single execution of the RealEstateActor state graph, tracking the progression through intake, advise, govern, decide, and commit stages.';
    displayName: 'Actor Pipeline Run';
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
      decisions: $ObjectMetadata.Link<GovernorDecision, true>;
      producedReports: $ObjectMetadata.Link<ConditionReport, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'runId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentStage'
       */
      currentStage: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsCommitted'
       */
      isCommitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetryCount'
       */
      retryCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ActorPipelineRun';
    status: 'ACTIVE';
    titleProperty: 'runId';
    type: 'object';
    visibility: undefined;
  };
}

export const ActorPipelineRun = {
  type: 'object',
  apiName: 'ActorPipelineRun',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'runId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ActorPipelineRun',
  },
} satisfies ActorPipelineRun & { internalDoNotUseMetadata: { rid: string } } as ActorPipelineRun;
