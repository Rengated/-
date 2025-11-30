import { useQuery } from "@tanstack/react-query";
import { fetchStudy } from "../api";
import type { DetailedStudy } from "@/shared/types/detailedStudy";

export const useStudy = (nctId: string | undefined) => {
  const query = useQuery<DetailedStudy>({
    queryKey: ["study", nctId],
    queryFn: () => fetchStudy(nctId!),
    staleTime: 5 * 60_000,
  });

  return {
    ...query,
    enabled: !!nctId,
    study: query.data,
  };
};
