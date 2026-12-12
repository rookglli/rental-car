"use client";

import Link from "next/link";
import { isAxiosError } from "axios";
import Loader from "@/components/Loader/Loader";
import { useCarDetails } from "@/hooks/useCarDetails";

interface CarDetailsClientProps {
  carId: string;
}

export default function CarDetailsClient({
  carId,
}: CarDetailsClientProps) {
  const { data: car, isPending, isError, isPaused, error, refetch } =
    useCarDetails(carId);

  if (isPending) {
    return (
      <Loader
        title={
          isPaused
            ? "Waiting for connection..."
            : "Loading car details..."
        }
        description={
          isPaused
            ? "Please check your internet connection."
            : "Please wait while we fetch information about your car."
        }
      />
    );
  }

  if (isError && !car) {
    const isNotFound =
      isAxiosError(error) && error.response?.status === 404;

    return (
      <section role="alert">
        <h1>
          {isNotFound
            ? "Car not found"
            : "Failed to load car details"}
        </h1>

        <p>
          {isNotFound
            ? "The requested car could not be found."
            : "Something went wrong. Please try again."}
        </p>

        {!isNotFound && (
          <button
            type="button"
            onClick={() => void refetch()}
          >
            Try again
          </button>
        )}

        <p>
          <Link href="/catalog">Back to catalog</Link>
        </p>
      </section>
    );
  }

  if (!car) {
    return null;
  }

  return (
    <article>
      <h1>
        {car.brand} {car.model}, {car.year}
      </h1>

      <p>Price: ${car.rentalPrice}</p>

      <p>
        Location: {car.location.city}, {car.location.country}
      </p>

      <p>{car.description}</p>

      <h2>Rental Conditions:</h2>

      <ul>
        {car.rentalConditions.map((condition, index) => (
          <li key={`${condition}-${index}`}>
            {condition}
          </li>
        ))}
      </ul>

      <h2>Car Specifications:</h2>

      <ul>
        <li>Year: {car.year}</li>
        <li>Type: {car.type}</li>
        <li>Fuel Consumption: {car.fuelConsumption}</li>
        <li>Engine: {car.engine}</li>
        <li>Mileage: {car.mileage} km</li>
      </ul>

      <h2>Features</h2>

      <ul>
        {car.features.map((feature, index) => (
          <li key={`${feature}-${index}`}>
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}