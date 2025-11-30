import { useState } from "react";
import { SearchInput } from "@/features/searchStudies/ui/SearchInput";
import { FiltersDrawer } from "@/features/filterStudies";
import { PageContent } from "./components/PageContent";
import SettingIcon from '@rsuite/icons/Setting';
import useSearchPage from './useSearchPage';

export const SearchPage = () => {
    const [isFiltersOpened, setFiltersOpened] = useState(false);

    const {
        studiesList,
        loadMore,
        isLoading,
        showLoadButton,
        totalCountCached,
        searchTerm,
        setSearchTerm,
        resetPagination,
    } = useSearchPage();

    const toggleFilters = () => setFiltersOpened((prev) => !prev);

    return (
        <div className="flex flex-col">
            <FiltersDrawer open={isFiltersOpened} onClose={toggleFilters} />
            <div className="flex gap-x-3 items-center mb-3">
                <SearchInput
                    value={searchTerm}
                    onChange={(v) => {
                        resetPagination();
                        setSearchTerm(v);
                    }}
                />
                <SettingIcon size={33} className="cursor-pointer" onClick={toggleFilters} />
            </div>

            <PageContent
                studies={studiesList}
                onLoadClick={loadMore}
                loading={isLoading}
                showLoadButton={showLoadButton}
                total={totalCountCached}
            />
        </div>
    );
};
