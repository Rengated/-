import type { OverallStatus } from "@/shared/types/studies";

export interface Study {
  nctId: string;
  briefTitle: string;
  overallStatus: OverallStatus;
  hasResults: boolean;
  description?: string;
  detailedDescription?: string;
  startDate?: string;
  completionDate?: string;
  locations?: string[];
  contact?: {
    email?: string;
    phone?: string;
    website?: string;
  };
}
