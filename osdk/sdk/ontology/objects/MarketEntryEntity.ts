import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegistrationTrack } from './RegistrationTrack.js';
import type { CompliancePhase } from './CompliancePhase.js';
import type { CultureRecord } from './CultureRecord.js';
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

export namespace MarketEntryEntity {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'entityType'
    | 'executionMode'
    | 'governanceStatus'
    | 'jurisdictionOfOrigin'
    | 'lastUpdated'
    | 'legalName'
    | 'phaseId'
    | 'recordId'
    | 'registrationStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly associatedRecords: $SingleLinkAccessor<CultureRecord>;
    readonly currentPhase: $SingleLinkAccessor<CompliancePhase>;
    readonly registrationTracks: RegistrationTrack.ObjectSet;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EntityType'
     */
    readonly entityType: $PropType['string'] | undefined;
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
     *   display name: 'JurisdictionOfOrigin'
     */
    readonly jurisdictionOfOrigin: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegalName'
     */
    readonly legalName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordId'
     */
    readonly recordId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationStatus'
     */
    readonly registrationStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MarketEntryEntity, MarketEntryEntity.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryEntity.Props = keyof MarketEntryEntity.Props,
  > = $Osdk.Instance<MarketEntryEntity, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryEntity.Props = keyof MarketEntryEntity.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketEntryEntity extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketEntryEntity';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketEntryEntity.ObjectSet;
    props: MarketEntryEntity.Props;
    linksType: MarketEntryEntity.Links;
    strictProps: MarketEntryEntity.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MarketEntryEntity';
    description: 'A foreign or domestic entity seeking to conduct business within or from the Marshall Islands, tracked through its registration status across both tracks.';
    displayName: 'Market-Entry Entity';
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
      associatedRecords: $ObjectMetadata.Link<CultureRecord, false>;
      currentPhase: $ObjectMetadata.Link<CompliancePhase, false>;
      registrationTracks: $ObjectMetadata.Link<RegistrationTrack, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityType'
       */
      entityType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'JurisdictionOfOrigin'
       */
      jurisdictionOfOrigin: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegalName'
       */
      legalName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordId'
       */
      recordId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationStatus'
       */
      registrationStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MarketEntryEntity';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketEntryEntity = {
  type: 'object',
  apiName: 'MarketEntryEntity',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketEntryEntity',
  },
} satisfies MarketEntryEntity & { internalDoNotUseMetadata: { rid: string } } as MarketEntryEntity;
