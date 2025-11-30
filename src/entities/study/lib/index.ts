import { OverallStatus, type Study } from '@/shared/types';
import type { StudyCardProps } from '../types';

export const mapStudyToCard = (study: Study): StudyCardProps => {
  const { identificationModule, statusModule } = study.protocolSection;
  return {
    nctId: identificationModule.nctId,
    briefTitle: identificationModule.briefTitle,
    officialTitle: identificationModule.officialTitle,
    acronym: identificationModule.acronym,
    organization: identificationModule.organization,
    overallStatus: statusModule.overallStatus,
    startDate: study.protocolSection.statusModule?.startDateStruct?.date,
    phases: study.protocolSection.designModule?.phases,
    hasResults: study.hasResults,
  };
};

