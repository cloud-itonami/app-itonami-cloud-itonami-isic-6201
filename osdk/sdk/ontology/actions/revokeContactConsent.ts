import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeContactConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentId: {
      displayName: 'ConsentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentSource: {
      displayName: 'ConsentSource';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contactId: {
      displayName: 'ContactId';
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
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    revokedAt: {
      displayName: 'RevokedAt';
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
  };

  /**
   * Marks a consent record as revoked, which blocks all future campaign sends to the associated contact.
   */
  export interface Params {
    readonly consentId: ActionParam.PrimitiveType<'string'>;

    readonly consentSource?: ActionParam.PrimitiveType<'string'> | null;

    readonly contactId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly revokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a consent record as revoked, which blocks all future campaign sends to the associated contact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeContactConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeContactConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a consent record as revoked, which blocks all future campaign sends to the associated contact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentId
 * @param {ActionParam.PrimitiveType<"string">} [consentSource]
 * @param {ActionParam.PrimitiveType<"string">} contactId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"timestamp">} revokedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeContactConsent extends ActionDefinition<revokeContactConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeContactConsent';
    description: 'Marks a consent record as revoked, which blocks all future campaign sends to the associated contact.';
    displayName: 'Revoke Contact Consent';
    modifiedEntities: {
      ConsentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeContactConsent.ParamsDefinition;
    rid: 'ri.action.revoke-contact-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-contact-consent';

    signatures: revokeContactConsent.Signatures;
  };
  apiName: 'revokeContactConsent';
  type: 'action';
  unsanitizedApiName: 'revoke-contact-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeContactConsent: revokeContactConsent = {
  apiName: 'revokeContactConsent',
  type: 'action',
  unsanitizedApiName: 'revoke-contact-consent',
  osdkMetadata: $osdkMetadata,
};
