"use client";

import Link from "next/link";
import { isAxiosError } from "axios";
import CarDetails from "@/components/CarDetails/CarDetails";
import Loader from "@/components/Loader/Loader";
import { useCarDetails } from "@/hooks/useCarDetails";
import styles from "./CarDetailsClient.module.css";

interface CarDetailsClientProps {
  carId: string;
}

export default function CarDetailsClient({ carId }: CarDetailsClientProps) {
  const { data: car, isPending, isError, isPaused, error, refetch } = useCarDetails(carId);

  if (isPending) {
    return (
      <Loader
        title={isPaused ? "Waiting for connection..." : "Loading car details..."}
        description={
          isPaused
            ? "Please check your internet connection."
            : "Please wait while we fetch information about your car."
        }
      />
    );
  }

  if (isError && !car) {
    const isNotFound = isAxiosError(error) && error.response?.status === 404;

    return (
      <section className={styles.error} role="alert">
        <h1 className={styles.title}>
          {isNotFound ? "Car not found" : "Failed to load car details"}
        </h1>

        <p className={styles.description}>
          {isNotFound
            ? "The requested car could not be found."
            : "Something went wrong. Please try again."}
        </p>

        <div className={styles.actions}>
          {!isNotFound && (
            <button type="button" className={styles.button} onClick={() => void refetch()}>
              Try again
            </button>
          )}

          <Link href="/catalog" className={styles.button}>
            Back to catalog
          </Link>
        </div>
      </section>
    );
  }

  if (!car) {
    return null;
  }

  return <CarDetails car={car} />;
}
