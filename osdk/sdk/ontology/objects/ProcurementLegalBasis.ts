import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegistrationTrack } from './RegistrationTrack.js';
import type { StatutoryFact } from './StatutoryFact.js';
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

export namespace ProcurementLegalBasis {
  export type PropertyKeys =
    | 'basisId'
    | 'cofaEligibility'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'factId'
    | 'governanceStatus'
    | 'instrumentName'
    | 'isCurrent'
    | 'scopeDescription'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingTrack: $SingleLinkAccessor<RegistrationTrack>;
    readonly referencedBy: $SingleLinkAccessor<StatutoryFact>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BasisId'
     */
    readonly basisId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CofaEligibility'
     */
    readonly cofaEligibility: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactId'
     */
    readonly factId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstrumentName'
     */
    readonly instrumentName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCurrent'
     */
    readonly isCurrent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeDescription'
     */
    readonly scopeDescription: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProcurementLegalBasis, ProcurementLegalBasis.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementLegalBasis.Props = keyof ProcurementLegalBasis.Props,
  > = $Osdk.Instance<ProcurementLegalBasis, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementLegalBasis.Props = keyof ProcurementLegalBasis.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementLegalBasis extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementLegalBasis';
  primaryKeyApiName: 'basisId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementLegalBasis.ObjectSet;
    props: ProcurementLegalBasis.Props;
    linksType: ProcurementLegalBasis.Links;
    strictProps: ProcurementLegalBasis.StrictProps;
    requiredProps: 'basisId';
    apiName: 'ProcurementLegalBasis';
    description: 'A legal instrument (statute, regulation, or COFA treaty provision) that governs public procurement eligibility and bidding rights in the Marshall Islands.';
    displayName: 'Procurement Legal Basis';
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
      governingTrack: $ObjectMetadata.Link<RegistrationTrack, false>;
      referencedBy: $ObjectMetadata.Link<StatutoryFact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'basisId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BasisId'
       */
      basisId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CofaEligibility'
       */
      cofaEligibility: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactId'
       */
      factId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstrumentName'
       */
      instrumentName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCurrent'
       */
      isCurrent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeDescription'
       */
      scopeDescription: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProcurementLegalBasis';
    status: 'ACTIVE';
    titleProperty: 'basisId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementLegalBasis = {
  type: 'object',
  apiName: 'ProcurementLegalBasis',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'basisId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementLegalBasis',
  },
} satisfies ProcurementLegalBasis & { internalDoNotUseMetadata: { rid: string } } as ProcurementLegalBasis;
