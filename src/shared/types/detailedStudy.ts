import { OverallStatus } from "./studies";

/** Полная структура одного исследования (detailed view) **/
export interface DetailedStudy {
  protocolSection: ProtocolSection;
  resultsSection?: ResultsSection;
  annotationSection?: AnnotationSection;
  documentSection?: DocumentSection;
  derivedSection?: DerivedSection;
  hasResults: boolean;
}

/** --- protocolSection и его модули --- */
export interface ProtocolSection {
  identificationModule: IdentificationModule;
  statusModule: StatusModule;
  sponsorCollaboratorsModule?: SponsorCollaboratorsModule;
  oversightModule?: OversightModule;
  descriptionModule?: DescriptionModule;
  conditionsModule?: ConditionsModule;
  designModule?: DesignModule;
  armsInterventionsModule?: ArmsInterventionsModule;
  outcomesModule?: OutcomesModule;
  eligibilityModule?: EligibilityModule;
  contactsLocationsModule?: ContactsLocationsModule;
  referencesModule?: ReferencesModule;
  ipdSharingStatementModule?: IpdSharingStatementModule;
}

export interface IdentificationModule {
  nctId: string;
  nctIdAliases?: string[];
  orgStudyIdInfo?: OrgStudyIdInfo;
  secondaryIdInfos?: SecondaryIdInfo[];
  briefTitle?: string;
  officialTitle?: string;
  acronym?: string;
  organization: {
    fullName: string;
    class: string;
  };
}

export interface OrgStudyIdInfo {
  id: string;
  type: "NIH" | "FDA" | "VA" | "CDC" | "AHRQ" | "SAMHSA";
  link?: string;
}

export interface SecondaryIdInfo {
  id: string;
  type:
    | "NIH"
    | "FDA"
    | "VA"
    | "CDC"
    | "AHRQ"
    | "SAMHSA"
    | "OTHER_GRANT"
    | "EUDRACT_NUMBER"
    | "CTIS"
    | "REGISTRY"
    | "OTHER";
  domain: string;
  link?: string;
}

export interface StatusModule {
  statusVerifiedDate?: string;
  overallStatus: OverallStatus;
  lastKnownStatus?: OverallStatus;
  delayedPosting?: boolean;
  whyStopped?: string;
  expandedAccessInfo?: {
    hasExpandedAccess: boolean;
    nctId: string;
    statusForNctId: OverallStatus;
  };
  startDateStruct?: DateStruct;
  primaryCompletionDateStruct?: DateStruct;
  completionDateStruct?: DateStruct;
  studyFirstSubmitDate?: string;
  studyFirstSubmitQcDate?: string;
  studyFirstPostDateStruct?: DateStruct;
  resultsWaived?: boolean;
  resultsFirstSubmitDate?: string;
  resultsFirstSubmitQcDate?: string;
  resultsFirstPostDateStruct?: DateStruct;
  dispFirstSubmitDate?: string;
  dispFirstSubmitQcDate?: string;
  dispFirstPostDateStruct?: DateStruct;
  lastUpdateSubmitDate?: string;
  lastUpdatePostDateStruct?: DateStruct;
}

export interface DateStruct {
  date: string;
  type: "ACTUAL" | "ESTIMATED";
}

export interface SponsorCollaboratorsModule {
  responsibleParty?: ResponsibleParty;
  leadSponsor?: Sponsor;
  collaborators?: Sponsor[];
}

export interface ResponsibleParty {
  type: "SPONSOR" | "PRINCIPAL_INVESTIGATOR" | "SPONSOR_INVESTIGATOR";
  investigatorFullName?: string;
  investigatorTitle?: string;
  investigatorAffiliation?: string;
  oldNameTitle?: string;
  oldOrganization?: string;
}

export interface Sponsor {
  name: string;
  class: string;
}

export interface OversightModule {
  oversightHasDmc?: boolean;
  isFdaRegulatedDrug?: boolean;
  isFdaRegulatedDevice?: boolean;
  isUnapprovedDevice?: boolean;
  isPpsd?: boolean;
  isUsExport?: boolean;
  fdaaa801Violation?: boolean;
}

export interface DescriptionModule {
  briefSummary?: string;
  detailedDescription?: string;
}

export interface ConditionsModule {
  conditions?: string[];
  keywords?: string[];
}

export interface DesignModule {
  studyType?: "EXPANDED_ACCESS" | "INTERVENTIONAL" | "OBSERVATIONAL";
  nPtrsToThisExpAccNctId?: number;
  expandedAccessTypes?: {
    individual: boolean;
    intermediate: boolean;
    treatment: boolean;
  };
  patientRegistry?: boolean;
  targetDuration?: string;
  phases?: (
    | "NA"
    | "EARLY_PHASE1"
    | "PHASE1"
    | "PHASE2"
    | "PHASE3"
    | "PHASE4"
  )[];
  designInfo?: {
    allocation?: "RANDOMIZED" | "NON_RANDOMIZED" | "NA";
    interventionModel?:
      | "SINGLE_GROUP"
      | "PARALLEL"
      | "CROSSOVER"
      | "FACTORIAL"
      | "SEQUENTIAL";
    interventionModelDescription?: string;
    primaryPurpose?: string;
    observationalModel?: string;
    timePerspective?:
      | "RETROSPECTIVE"
      | "PROSPECTIVE"
      | "CROSS_SECTIONAL"
      | "OTHER";
    maskingInfo?: {
      masking: "NONE" | "SINGLE" | "DOUBLE" | "TRIPLE" | "QUADRUPLE";
      maskingDescription?: string;
      whoMasked?: (
        | "PARTICIPANT"
        | "CARE_PROVIDER"
        | "INVESTIGATOR"
        | "OUTCOMES_ASSESSOR"
      )[];
    };
  };
  bioSpec?: {
    retention?: "NONE_RETAINED" | "SAMPLES_WITH_DNA" | "SAMPLES_WITHOUT_DNA";
    description?: string;
  };
  enrollmentInfo?: {
    count?: number;
    type?: "ACTUAL" | "ESTIMATED";
  };
}

export interface ArmsInterventionsModule {
  armGroups?: ArmGroup[];
  interventions?: Intervention[];
}

export interface ArmGroup {
  label: string;
  type:
    | "EXPERIMENTAL"
    | "ACTIVE_COMPARATOR"
    | "PLACEBO_COMPARATOR"
    | "SHAM_COMPARATOR"
    | "NO_INTERVENTION"
    | "OTHER";
  description?: string;
  interventionNames?: string[];
}

export interface Intervention {
  type:
    | "BEHAVIORAL"
    | "BIOLOGICAL"
    | "COMBINATION_PRODUCT"
    | "DEVICE"
    | "DIAGNOSTIC_TEST"
    | "DIETARY_SUPPLEMENT"
    | "DRUG"
    | "GENETIC"
    | "PROCEDURE"
    | "RADIATION"
    | "OTHER";
  name: string;
  description?: string;
  armGroupLabels?: string[];
  otherNames?: string[];
}

export interface OutcomesModule {
  primaryOutcomes?: Outcome[];
  secondaryOutcomes?: Outcome[];
  otherOutcomes?: Outcome[];
}

export interface Outcome {
  measure: string;
  description?: string;
  timeFrame?: string;
}

export interface EligibilityModule {
  eligibilityCriteria?: string;
  healthyVolunteers?: boolean;
  sex?: "FEMALE" | "MALE" | "ALL";
  genderBased?: boolean;
  genderDescription?: string;
  minimumAge?: string;
  maximumAge?: string;
  stdAges?: ("CHILD" | "ADULT" | "OLDER_ADULT")[];
  studyPopulation?: string;
  samplingMethod?: "PROBABILITY_SAMPLE" | "NON_PROBABILITY_SAMPLE";
}

export interface ContactsLocationsModule {
  centralContacts?: Contact[];
  overallOfficials?: Official[];
  locations?: LocationInfo[];
}

export interface Contact {
  name?: string;
  role?: string;
  phone?: string;
  phoneExt?: string;
  email?: string;
}

export interface Official {
  name?: string;
  affiliation?: string;
  role?: string;
}

export interface LocationInfo {
  facility?: string;
  status?: OverallStatus;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  contacts?: Contact[];
  geoPoint?: {
    lat: number;
    lon: number;
  };
}

export interface ReferencesModule {
  references?: Reference[];
  seeAlsoLinks?: { label: string; url: string }[];
  availIpds?: { id: string; type: string; url: string; comment?: string }[];
}

export interface Reference {
  pmid?: string;
  type?: "BACKGROUND" | "RESULT" | "DERIVED";
  citation?: string;
  retractions?: { pmid: string; source: string }[];
}

export interface IpdSharingStatementModule {
  ipdSharing?: "YES" | "NO" | "UNDECIDED";
  description?: string;
  infoTypes?: string[];
  timeFrame?: string;
  accessCriteria?: string;
  url?: string;
}

export interface ResultsSection {
  participantFlowModule?: ParticipantFlowModule;
  baselineCharacteristicsModule?: BaselineCharacteristicsModule;
  outcomeMeasuresModule?: OutcomeMeasuresModule;
  adverseEventsModule?: AdverseEventsModule;
}

export interface ParticipantFlowModule {
  preAssignmentDetails?: string;
  recruitmentDetails?: string;
  typeUnitsAnalyzed?: string;
  groups?: PFGroup[];
  periods?: Period[];
}

export interface PFGroup {
  id: string;
  title?: string;
  description?: string;
}

export interface Period {
  title?: string;
  milestones?: PFMilestone[];
  dropWithdraws?: PFWithdraw[];
}

export interface PFMilestone {
  type?: string;
  comment?: string;
  achievements?: {
    groupId: string;
    comment?: string;
    numSubjects?: string;
    numUnits?: string;
  }[];
}

export interface PFWithdraw {
  type?: string;
  comment?: string;
  reasons?: {
    groupId: string;
    comment?: string;
    numSubjects?: string;
    numUnits?: string;
  }[];
}

export interface BaselineCharacteristicsModule {
  populationDescription?: string;
  typeUnitsAnalyzed?: string;
  groups?: BCGroup[];
  denoms?: Denom[];
  measures?: BCMeasure[];
}

export interface BCGroup {
  id: string;
  title?: string;
  description?: string;
}

export interface Denom {
  units?: string;
  counts?: { groupId: string; value: string }[];
}

export interface BCMeasure {
  title?: string;
  description?: string;
  populationDescription?: string;
  paramType?: string;
  dispersionType?: string;
  unitOfMeasure?: string;
  calculatePct?: boolean;
  denomUnitsSelected?: string;
  denoms?: Denom[];
  classes?: {
    title?: string;
    denoms?: Denom[];
    categories?: {
      title?: string;
      measurements?: {
        groupId: string;
        value?: string;
        spread?: string;
        lowerLimit?: string;
        upperLimit?: string;
        comment?: string;
      }[];
    }[];
  }[];
}

export interface OutcomeMeasuresModule {
  outcomeMeasures?: OutcomeMeasure[];
}

export interface OutcomeMeasure {
  type?: "PRIMARY" | "SECONDARY" | "OTHER_PRE_SPECIFIED" | "POST_HOC";
  title?: string;
  description?: string;
  populationDescription?: string;
  reportingStatus?: "NOT_POSTED" | "POSTED";
  anticipatedPostingDate?: string;
  paramType?: string;
  dispersionType?: string;
  unitOfMeasure?: string;
  calculatePct?: boolean;
  timeFrame?: string;
  typeUnitsAnalyzed?: string;
  denomUnitsSelected?: string;
  groups?: { id: string; title?: string; description?: string }[];
  denoms?: Denom[];
  classes?: {
    title?: string;
    denoms?: Denom[];
    categories?: {
      title?: string;
      measurements?: {
        groupId: string;
        value?: string;
        spread?: string;
        lowerLimit?: string;
        upperLimit?: string;
        comment?: string;
      }[];
    }[];
  }[];
  analyses?: {
    paramType?: string;
    paramValue?: string;
    dispersionType?: "STANDARD_DEVIATION" | "STANDARD_ERROR_OF_MEAN";
    dispersionValue?: string;
    statisticalMethod?: string;
    statisticalComment?: string;
    pValue?: string;
    pValueComment?: string;
    ciNumSides?: "ONE_SIDED" | "TWO_SIDED";
    ciPctValue?: string;
    ciLowerLimit?: string;
    ciUpperLimit?: string;
    ciLowerLimitComment?: string;
    ciUpperLimitComment?: string;
    estimateComment?: string;
    testedNonInferiority?: boolean;
    nonInferiorityType?: string;
    nonInferiorityComment?: string;
    otherAnalysisDescription?: string;
    groupDescription?: string;
    groupIds?: string[];
  }[];
}

export interface AdverseEventsModule {
  frequencyThreshold?: string;
  timeFrame?: string;
  description?: string;
  allCauseMortalityComment?: string;
  eventGroups?: {
    id?: string;
    title?: string;
    description?: string;
    deathsNumAffected?: number;
    deathsNumAtRisk?: number;
    seriousNumAffected?: number;
    seriousNumAtRisk?: number;
    otherNumAffected?: number;
    otherNumAtRisk?: number;
  }[];
  seriousEvents?: AdverseEvent[];
  otherEvents?: AdverseEvent[];
}

export interface AdverseEvent {
  term?: string;
  organSystem?: string;
  sourceVocabulary?: string;
  assessmentType?: "NON_SYSTEMATIC_ASSESSMENT" | "SYSTEMATIC_ASSESSMENT";
  notes?: string;
  stats?: {
    groupId: string;
    numEvents?: number;
    numAffected?: number;
    numAtRisk?: number;
  }[];
}

export interface AnnotationSection {
  annotationModule?: {
    unpostedAnnotation?: {
      unpostedResponsibleParty?: string;
      unpostedEvents?: { type: string; date?: string; dateUnknown?: boolean }[];
    };
    violationAnnotation?: {
      violationEvents?: {
        type: string;
        description?: string;
        creationDate?: string;
        issuedDate?: string;
        releaseDate?: string;
        postedDate?: string;
      }[];
    };
  };
}

export interface DocumentSection {
  largeDocumentModule?: {
    noSap?: boolean;
    largeDocs?: {
      typeAbbrev?: string;
      hasProtocol?: boolean;
      hasSap?: boolean;
      hasIcf?: boolean;
      label?: string;
      date?: string;
      uploadDate?: string;
      filename?: string;
      size?: number;
    }[];
  };
}

export interface DerivedSection {
  miscInfoModule?: {
    versionHolder?: string;
    removedCountries?: string[];
    submissionTracking?: {
      estimatedResultsFirstSubmitDate?: string;
      firstMcpInfo?: { postDateStruct?: DateStruct };
      submissionInfos?: {
        releaseDate?: string;
        unreleaseDate?: string;
        unreleaseDateUnknown?: boolean;
        resetDate?: string;
        mcpReleaseN?: number;
      }[];
    };
  };
  conditionBrowseModule?: BrowseModule;
  interventionBrowseModule?: BrowseModule;
}

export interface BrowseModule {
  meshes?: { id: string; term: string }[];
  ancestors?: { id: string; term: string }[];
  browseLeaves?: {
    id: string;
    name: string;
    asFound: string;
    relevance: "LOW" | "HIGH";
  }[];
  browseBranches?: { abbrev: string; name: string }[];
}
