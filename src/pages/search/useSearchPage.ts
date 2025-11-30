import { useCallback, useEffect, useMemo, useState } from "react";
import type { Study } from "@/shared/types";
import { useDebounce } from "@/shared/model/useDebounce";
import { useSearchStudies } from "@/features/searchStudies";
import { useFiltersStore } from "@/features/filterStudies";
import { useShallow } from "zustand/shallow";

export const useSearchPage = () => {
  const [pageToken, setPageToken] = useState<string | undefined>(undefined);
  const [studiesList, setStudiesList] = useState<Study[]>([]);
  const [totalCountCached, setTotalCountCached] = useState<number>(0);

  const {
    searchTerm,
    overallStatus,
    ids,
    geoLat,
    geoLon,
    geoZip,
    geoDistance,
    conditions,
    interventions,
    sponsors,
    setSearchTerm,
    pageToken: storePageToken,
    setPageToken: setStorePageToken,
  } = useFiltersStore(
    useShallow((state) => ({
      searchTerm: state.searchTerm,
      overallStatus: state.overallStatus,
      ids: state.ids,
      geoLat: state.geoLat,
      geoLon: state.geoLon,
      geoZip: state.geoZip,
      geoDistance: state.geoDistance,
      conditions: state.conditions,
      interventions: state.interventions,
      sponsors: state.sponsors,
      setSearchTerm: state.setSearchTerm,
      pageToken: state.pageToken,
      setPageToken: state.setPageToken,
    }))
  );

  const resetPagination = useCallback(() => {
    setPageToken(undefined);
    setStorePageToken(undefined);
  }, [setStorePageToken]);

  const debouncedQuery = useDebounce(searchTerm, 400);

  const buildGeoFilter = useCallback(() => {
    if (geoLat !== undefined && geoLon !== undefined && geoDistance) {
      return { lat: geoLat, lon: geoLon, distance: geoDistance };
    }
    if (geoZip && geoDistance) {
      return { zip: geoZip, distance: geoDistance };
    }
    return undefined;
  }, [geoLat, geoLon, geoZip, geoDistance]);

  const requestParams = useMemo(
    () => ({
      query: {
        ...(debouncedQuery ? { term: debouncedQuery } : {}),
        ...(conditions ? { cond: conditions } : {}),
        ...(interventions ? { intr: interventions } : {}),
        ...(sponsors ? { spons: sponsors } : {}),
      },
      filter: {
        overallStatus: overallStatus?.length ? overallStatus : undefined,
        ids: ids.length ? ids : undefined,
        geo: buildGeoFilter(),
      },
      pageToken: pageToken || storePageToken,
      pageSize: 50,
      countTotal: true,
    }),
    [
      debouncedQuery,
      conditions,
      interventions,
      sponsors,
      overallStatus,
      ids,
      buildGeoFilter,
      pageToken,
      storePageToken,
    ]
  );

  const { studies, totalCount, nextPageToken, isLoading } =
    useSearchStudies(requestParams);

  useEffect(() => {
    if (pageToken === undefined && storePageToken === undefined) {
      setStudiesList(studies);
      setTotalCountCached(totalCount ?? 0);
    }
  }, [studies, totalCount, pageToken, storePageToken]);

  const loadMore = useCallback(() => {
    if (nextPageToken) {
      setPageToken(nextPageToken);
      setStorePageToken(nextPageToken);
    }
    setStudiesList((prev) => [...prev, ...studies]);
  }, [nextPageToken, setStorePageToken, studies]);

  return {
    studiesList,
    loadMore,
    isLoading,
    showLoadButton: !!nextPageToken,
    totalCountCached,
    searchTerm,
    setSearchTerm,
    resetPagination,
  };
};

export default useSearchPage;
