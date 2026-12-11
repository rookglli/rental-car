"use client";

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

  if (isPending) {
    return <p role="status">Loading cars...</p>;
  }

  if (isError) {
    return (
      <div role="alert">
        <p>Failed to load cars. Please try again.</p>

        <button type="button" onClick={() => void refetch()}>
          Try again
        </button>
      </div>
    );
  }

  const cars = data.pages.flatMap((page) => page.cars);

  return (
    <>
      <section aria-label="Available car filters">
        {isFiltersPending && <p role="status">Loading filters...</p>}

        {isFiltersError && (
          <div role="alert">
            <p>Failed to load filters.</p>

            <button type="button" onClick={() => void refetchFilters()}>
              Try again
            </button>
          </div>
        )}

        {filtersData && (
          <div>
            <p>Available brands: {filtersData.brands.length}</p>

            <p>Brands: {filtersData.brands.join(", ")}</p>

            <p>Minimum price: ${filtersData.price.min}</p>

            <p>Maximum price: ${filtersData.price.max}</p>
          </div>
        )}
      </section>

      {cars.length > 0 ? <CarList cars={cars} /> : <p>No cars found.</p>}
    </>
  );
}
