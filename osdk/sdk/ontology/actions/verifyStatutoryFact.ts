import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStatutoryFact {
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
    factId: {
      displayName: 'FactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factText: {
      displayName: 'FactText';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    repealStatus: {
      displayName: 'RepealStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceCitation: {
      displayName: 'SourceCitation';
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Marks a statutory fact as verified against the official MHL source, updating the verification timestamp and confirming repeal status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factId: ActionParam.PrimitiveType<'string'>;

    readonly factText: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly repealStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceCitation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a statutory fact as verified against the official MHL source, updating the verification timestamp and confirming repeal status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStatutoryFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStatutoryFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a statutory fact as verified against the official MHL source, updating the verification timestamp and confirming repeal status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factId
 * @param {ActionParam.PrimitiveType<"string">} factText
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} [repealStatus]
 * @param {ActionParam.PrimitiveType<"string">} sourceCitation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verificationDate]
 */
export interface verifyStatutoryFact extends ActionDefinition<verifyStatutoryFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStatutoryFact';
    description: 'Marks a statutory fact as verified against the official MHL source, updating the verification timestamp and confirming repeal status.';
    displayName: 'Verify Statutory Fact';
    modifiedEntities: {
      StatutoryFact: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStatutoryFact.ParamsDefinition;
    rid: 'ri.action.verify-statutory-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-statutory-fact';

    signatures: verifyStatutoryFact.Signatures;
  };
  apiName: 'verifyStatutoryFact';
  type: 'action';
  unsanitizedApiName: 'verify-statutory-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStatutoryFact: verifyStatutoryFact = {
  apiName: 'verifyStatutoryFact',
  type: 'action',
  unsanitizedApiName: 'verify-statutory-fact',
  osdkMetadata: $osdkMetadata,
};
