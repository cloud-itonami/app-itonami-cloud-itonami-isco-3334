import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateConditionReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedRepairCost: {
      displayName: 'EstimatedRepairCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isRobotGenerated: {
      displayName: 'IsRobotGenerated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    overallCondition: {
      displayName: 'OverallCondition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tenancyId: {
      displayName: 'TenancyId';
      multiplicity: false;
      nullable: true;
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
   * Triggers the robotics pipeline to produce a new property condition documentation report for a listing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedRepairCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isRobotGenerated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly overallCondition: ActionParam.PrimitiveType<'string'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tenancyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the robotics pipeline to produce a new property condition documentation report for a listing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateConditionReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateConditionReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the robotics pipeline to produce a new property condition documentation report for a listing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} defectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedRepairCost]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectionDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isRobotGenerated]
 * @param {ActionParam.PrimitiveType<"string">} [listingId]
 * @param {ActionParam.PrimitiveType<"string">} overallCondition
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"string">} [tenancyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateConditionReport extends ActionDefinition<generateConditionReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateConditionReport';
    description: 'Triggers the robotics pipeline to produce a new property condition documentation report for a listing.';
    displayName: 'Generate Condition Report';
    modifiedEntities: {
      ConditionReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateConditionReport.ParamsDefinition;
    rid: 'ri.action.generate-condition-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-condition-report';

    signatures: generateConditionReport.Signatures;
  };
  apiName: 'generateConditionReport';
  type: 'action';
  unsanitizedApiName: 'generate-condition-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateConditionReport: generateConditionReport = {
  apiName: 'generateConditionReport',
  type: 'action',
  unsanitizedApiName: 'generate-condition-report',
  osdkMetadata: $osdkMetadata,
};
