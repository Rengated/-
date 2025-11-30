 
import type {
  StudiesFormat,
  MarkupFormat,
  SortOption,
  GeoDecay,
  QueryParams,
  FilterParams,
  Study,
} from '@/shared/types';

 
export interface SearchStudiesRequest {
  format?: StudiesFormat;  
  markupFormat?: MarkupFormat; 
  query?: QueryParams;
  filter?: FilterParams;
  postFilter?: FilterParams;
  aggFilters?: string;
  geoDecay?: GeoDecay;
  fields?: string[];  
  sort?: SortOption[]; 
  countTotal?: boolean;
  pageSize?: number;  
  pageToken?: string;  
}

export interface SearchStudiesResponse {
    totalCount?: number;
    studies: Study[];
    nextPageToken?: string;
}