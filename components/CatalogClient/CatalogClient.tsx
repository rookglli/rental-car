"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import CarFilters from "@/components/CarFilters/CarFilters";
import CarList from "@/components/CarList/CarList";
import Loader from "@/components/Loader/Loader";
import LoadMoreButton from "@/components/LoadMoreButton/LoadMoreButton";
import { getCarsQueryKey, useCars } from "@/hooks/useCars";
import { useCarFilters } from "@/hooks/useCarFilters";
import type { CarFilters as CarFiltersValues } from "@/types/car";
import styles from "./CatalogClient.module.css";

export default function CatalogClient() {
  const queryClient = useQueryClient();

  const [appliedFilters, setAppliedFilters] = useState<CarFiltersValues>({});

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

  const handleLoadMore = () => {
    if (hasNextPage && !isFetching && !isPaused) {
      void fetchNextPage({
        cancelRefetch: false,
      });
    }
  };

  const cars = data?.pages.flatMap((page) => page.cars) ?? [];
  const showLoader = isPending || isFetching || isPaused;

  return (
    <>
      <CarFilters filtersData={filtersData} isLoading={isFiltersPending} onSearch={handleSearch} />

      {isFiltersError && !filtersData && (
        <div role="alert">
          <p>Failed to load filters.</p>

          <button type="button" onClick={() => void refetchFilters()}>
            Try again
          </button>
        </div>
      )}

      <div className={styles.results}>
        <div aria-busy={showLoader}>
          {isPending ? null : isError && !data ? (
            <div role="alert">
              <p>Failed to load cars. Please try again.</p>

              <button type="button" onClick={() => void refetch()}>
                Try again
              </button>
            </div>
          ) : cars.length > 0 ? (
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
          ) : !showLoader ? (
            <p>No cars found.</p>
          ) : null}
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
