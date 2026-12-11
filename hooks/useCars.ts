"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchCars } from "@/lib/api/cars";
import type { CarFilters } from "@/types/car";

const CARS_PER_PAGE = 12;

export function getCarsQueryKey(filters: CarFilters = {}) {
  return ["cars", filters] as const;
}

export function useCars(filters: CarFilters = {}) {
  return useInfiniteQuery({
    queryKey: getCarsQueryKey(filters),

    initialPageParam: 1,

    queryFn: ({ pageParam, signal }) =>
      fetchCars(
        {
          ...filters,
          page: pageParam,
          perPage: CARS_PER_PAGE,
        },
        signal,
      ),

    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }

      return undefined;
    },
  });
}
