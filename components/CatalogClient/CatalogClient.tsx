"use client";

import CarCard from "@/components/CarCard/CarCard";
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
  const totalCars = data.pages[0]?.totalCars ?? 0;

  if (cars.length === 0) {
    return <p>No cars found.</p>;
  }

  return (
    <section aria-label="Available rental cars">
      <p>Total available cars: {totalCars}</p>
      <p>Loaded cars: {cars.length}</p>

      <ul>
        {cars.map((car) => (
          <li key={car.id}>
            <CarCard car={car} />
          </li>
        ))}
      </ul>
    </section>
  );
}
