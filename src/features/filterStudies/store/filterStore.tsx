import type { SearchStudiesRequest } from '@/features/searchStudies';
import type { OverallStatus, FilterParams } from '@/shared/types';
import { create } from 'zustand';

interface FiltersState extends SearchStudiesRequest {

    searchTerm: string;
    overallStatus: OverallStatus[];
    ids: string[];
    geoLat: number | undefined;
    geoLon: number | undefined;
    geoZip: string;
    geoDistance: string;
    conditions: string;
    interventions: string;
    sponsors: string;
    phase: string[];
    pageToken?: string;


    setSearchTerm: (value: string) => void;
    setOverallStatus: (values: OverallStatus[]) => void;
    setIds: (values: string[]) => void;
    setGeoLatLon: (lat: number | undefined, lon: number | undefined, distance: string) => void;
    setGeoZip: (zip: string, distance: string) => void;
    setConditions: (conditions: string) => void;
    setInterventions: (interventions: string) => void;
    setSponsors: (sponsors: string) => void;
    setPhase: (phases: string[]) => void;
    setPageToken: (token?: string) => void;
    resetFilters: () => void;

    buildRequest: () => SearchStudiesRequest;
}

export const useFiltersStore = create<FiltersState>((set, get) => ({
    searchTerm: '',
    overallStatus: [],
    ids: [],
    geoLat: undefined,
    geoLon: undefined,
    geoZip: '',
    geoDistance: '',
    conditions: '',
    interventions: '',
    sponsors: '',
    phase: [],
    // sort removed
    pageToken: undefined,
    format: 'json',
    markupFormat: 'markdown',
    query: {},
    filter: {},
    postFilter: {},
    aggFilters: undefined,
    geoDecay: undefined,
    fields: [],
    sort: [],
    countTotal: true,
    pageSize: 20,


    setSearchTerm: (value: any) => set({ searchTerm: value, pageToken: undefined }),
    setOverallStatus: (values: any) => set({ overallStatus: values, pageToken: undefined }),
    setIds: (values: any) => set({ ids: values, pageToken: undefined }),
    setGeoLatLon: (lat: any, lon: any, distance: any) => set({ geoLat: lat, geoLon: lon, geoDistance: distance, pageToken: undefined }),
    setGeoZip: (zip: any, distance: any) => set({ geoZip: zip, geoDistance: distance, pageToken: undefined }),
    setConditions: (conditions: any) => set({ conditions, pageToken: undefined }),
    setInterventions: (interventions: any) => set({ interventions, pageToken: undefined }),
    setSponsors: (sponsors: any) => set({ sponsors, pageToken: undefined }),
    setPhase: (phase: any) => set({ phase, pageToken: undefined }),
    setPageToken: (token: any) => set({ pageToken: token }),
    resetFilters: () =>
        set({
            searchTerm: '',
            overallStatus: [],
            ids: [],
            geoLat: undefined,
            geoLon: undefined,
            geoZip: '',
            geoDistance: '',
            conditions: '',
            interventions: '',
            sponsors: '',
            phase: [],
            // sort removed
            pageToken: undefined,
            query: {},
            filter: {},
            postFilter: {},
        }),

    buildRequest: () => {
        const { searchTerm, overallStatus, ids, geoLat, geoLon, geoZip, geoDistance, conditions, interventions, sponsors, pageToken } = get();

        const query: SearchStudiesRequest['query'] = {
            ...(searchTerm ? { term: searchTerm } : {}),
            ...(conditions ? { cond: conditions } : {}),
            ...(interventions ? { intr: interventions } : {}),
            ...(sponsors ? { spons: sponsors } : {}),
        };

        let geo: FilterParams['geo'] | undefined;
        if (geoLat !== undefined && geoLon !== undefined && geoDistance) {
            geo = { lat: geoLat, lon: geoLon, distance: geoDistance };
        } else if (geoZip && geoDistance) {
            geo = { zip: geoZip, distance: geoDistance };
        }

        const filter: SearchStudiesRequest['filter'] = {
            overallStatus: overallStatus.length ? overallStatus : undefined,
            ids: ids.length ? ids : undefined,
            geo,
        };

        return {
            query,
            filter,
            pageToken,
        };
    },
}));

export const filtersSelector = (state: FiltersState) => ({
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
    phase: state.phase,
    // sort removed
});
