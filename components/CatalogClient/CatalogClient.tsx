"use client";

import CarFilters from "@/components/CarFilters/CarFilters";
import CarList from "@/components/CarList/CarList";
import { useCars } from "@/hooks/useCars";
import { useCarFilters } from "@/hooks/useCarFilters";

export default function CatalogClient() {
  const { data, isPending, isError, refetch } = useCars();

  const {
    data: filtersData,
    isPending: isFiltersPending,
    isError: isFiltersError,
    refetch: refetchFilters,
  } = useCarFilters();

  const cars = data?.pages.flatMap((page) => page.cars) ?? [];

  return (
    <>
      <CarFilters filtersData={filtersData} isLoading={isFiltersPending} />

      {isFiltersError && !filtersData && (
        <div role="alert">
          <p>Failed to load filters.</p>

          <button type="button" onClick={() => void refetchFilters()}>
            Try again
          </button>
        </div>
      )}

      {isPending ? (
        <p role="status">Loading cars...</p>
      ) : isError && !data ? (
        <div role="alert">
          <p>Failed to load cars. Please try again.</p>

          <button type="button" onClick={() => void refetch()}>
            Try again
          </button>
        </div>
      ) : cars.length > 0 ? (
        <CarList cars={cars} />
      ) : (
        <p>No cars found.</p>
      )}
    </>
  );
}
