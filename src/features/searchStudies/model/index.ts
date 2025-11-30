import { useQuery } from "@tanstack/react-query";
import { fetchSearchStudies as fetchStudies } from "../api/api";
import type { SearchStudiesRequest, SearchStudiesResponse } from "../api/types";
import { flattenParams } from "@/shared/lib/flattenParams";

interface UseSearchStudiesProps extends Partial<SearchStudiesRequest> {
  enabled?: boolean;
  queryKeyPrefix?: string;
}

export const useSearchStudies = ({
  enabled = true,
  queryKeyPrefix = "searchStudies",
  ...params
}: UseSearchStudiesProps = {}) => {
  const queryKey = [queryKeyPrefix, params];

  const query = useQuery<SearchStudiesResponse>({
    queryKey,
    queryFn: () => {
      const flattenedParams = flattenParams(params);
      return fetchStudies(flattenedParams);
    },
    enabled,
    staleTime: 60_000,
  });

  return {
    ...query,
    studies: query.data?.studies ?? [],
    totalCount: query.data?.totalCount,
    nextPageToken: query.data?.nextPageToken,
  };
};
