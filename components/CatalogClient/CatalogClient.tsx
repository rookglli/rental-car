"use client";

import CarList from "@/components/CarList/CarList";
import { useCars } from "@/hooks/useCars";

export default function CatalogClient() {
  const { data, isPending, isError, refetch } = useCars();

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

  if (cars.length === 0) {
    return <p>No cars found.</p>;
  }

  return <CarList cars={cars} />;
}
