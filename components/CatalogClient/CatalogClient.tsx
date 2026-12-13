"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import CarFilters from "@/components/CarFilters/CarFilters";
import CarList from "@/components/CarList/CarList";
import EmptyState from "@/components/EmptyState/EmptyState";
import Loader from "@/components/Loader/Loader";
import LoadMoreButton from "@/components/LoadMoreButton/LoadMoreButton";
import { getCarsQueryKey, useCars } from "@/hooks/useCars";
import { useCarFilters } from "@/hooks/useCarFilters";
import type { CarFilters as CarFiltersValues } from "@/types/car";
import styles from "./CatalogClient.module.css";

export default function CatalogClient() {
  const queryClient = useQueryClient();

  const [appliedFilters, setAppliedFilters] = useState<CarFiltersValues>({});

  const [filtersResetKey, setFiltersResetKey] = useState(0);

  const {
    data,
    isPending,
    isError,
    isFetching,
    isPaused,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useCars(appliedFilters);

  const {
    data: filtersData,
    isPending: isFiltersPending,
    isError: isFiltersError,
    refetch: refetchFilters,
  } = useCarFilters();

  const handleSearch = (filters: CarFiltersValues) => {
    void queryClient.resetQueries({
      queryKey: getCarsQueryKey(filters),
      exact: true,
    });

    setAppliedFilters(filters);
  };

  const handleReset = () => {
    setFiltersResetKey((previousKey) => previousKey + 1);

    handleSearch({});
  };

  const handleLoadMore = () => {
    if (hasNextPage && !isFetching && !isPaused) {
      void fetchNextPage({
        cancelRefetch: false,
      });
    }
  };

  const cars = data?.pages.flatMap((page) => page.cars) ?? [];

  const showLoader = isPending || isFetching || isPaused;

  const showFiltersError = isFiltersError && !filtersData;

  const showCarsError = !isPending && isError && (!data || (cars.length === 0 && !showLoader));

  const showCars = !isPending && !showCarsError && cars.length > 0;

  const showEmptyState = !showLoader && !isError && cars.length === 0;

  return (
    <>
      <CarFilters
        key={filtersResetKey}
        filtersData={filtersData}
        isLoading={isFiltersPending}
        onSearch={handleSearch}
      />

      {showFiltersError && (
        <div role="alert">
          <p>Failed to load filters.</p>

          <button type="button" onClick={() => void refetchFilters()}>
            Try again
          </button>
        </div>
      )}

      <div className={styles.results}>
        <div aria-busy={showLoader}>
          {showCarsError && (
            <div role="alert">
              <p>Failed to load cars. Please try again.</p>

              <button type="button" onClick={() => void refetch()}>
                Try again
              </button>
            </div>
          )}

          {showCars && (
            <>
              <CarList cars={cars} />

              {hasNextPage && (
                <LoadMoreButton
                  onLoadMore={handleLoadMore}
                  isLoading={isFetchingNextPage}
                  isDisabled={isFetching || isPaused}
                  hasError={isFetchNextPageError}
                />
              )}
            </>
          )}

          {showEmptyState && <EmptyState onReset={handleReset} />}
        </div>

        {showLoader && (
          <Loader
            title={isPaused ? "Waiting for connection..." : undefined}
            description={isPaused ? "Please check your internet connection." : undefined}
          />
        )}
      </div>
    </>
  );
}
