"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchCarFilters } from "@/lib/api/cars";

export function useCarFilters() {
  return useQuery({
    queryKey: ["car-filters"],
    queryFn: ({ signal }) => fetchCarFilters(signal),
    staleTime: 10 * 60 * 1000,
  });
}
