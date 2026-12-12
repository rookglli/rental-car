"use client";

import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { fetchCarById } from "@/lib/api/cars";

export function useCarDetails(carId: string) {
  return useQuery({
    queryKey: ["car", carId],

    queryFn: ({ signal }) => fetchCarById(carId, signal),

    retry: (failureCount, error) => {
      if (isAxiosError(error) && error.response?.status === 404) {
        return false;
      }

      return failureCount < 1;
    },
  });
}
