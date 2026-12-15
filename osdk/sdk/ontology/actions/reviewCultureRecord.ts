import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewCultureRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contextCategory: {
      displayName: 'ContextCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    culturalTerm: {
      displayName: 'CulturalTerm';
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
    englishGloss: {
      displayName: 'EnglishGloss';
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
    lastReviewed: {
      displayName: 'LastReviewed';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    recordId: {
      displayName: 'RecordId';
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
    usageFrequency: {
      displayName: 'UsageFrequency';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the last-reviewed timestamp and usage frequency for a cultural record after a periodic review cycle.
   */
  export interface Params {
    readonly contextCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly culturalTerm: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly englishGloss: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewed?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usageFrequency?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the last-reviewed timestamp and usage frequency for a cultural record after a periodic review cycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewCultureRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewCultureRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the last-reviewed timestamp and usage frequency for a cultural record after a periodic review cycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contextCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} culturalTerm
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} englishGloss
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewed]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [usageFrequency]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewCultureRecord extends ActionDefinition<reviewCultureRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewCultureRecord';
    description: 'Updates the last-reviewed timestamp and usage frequency for a cultural record after a periodic review cycle.';
    displayName: 'Review Culture Record';
    modifiedEntities: {
      CultureRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewCultureRecord.ParamsDefinition;
    rid: 'ri.action.review-culture-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-culture-record';

    signatures: reviewCultureRecord.Signatures;
  };
  apiName: 'reviewCultureRecord';
  type: 'action';
  unsanitizedApiName: 'review-culture-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewCultureRecord: reviewCultureRecord = {
  apiName: 'reviewCultureRecord',
  type: 'action',
  unsanitizedApiName: 'review-culture-record',
  osdkMetadata: $osdkMetadata,
};
