import api from "./client";
import type { Car, CarFiltersResponse, CarsRequestParams, CarsResponse } from "@/types/car";

export async function fetchCars(
  params: CarsRequestParams = {},
  signal?: AbortSignal,
): Promise<CarsResponse> {
  const response = await api.get<CarsResponse>("/cars", {
    params,
    signal,
  });

  return response.data;
}

export async function fetchCarFilters(signal?: AbortSignal): Promise<CarFiltersResponse> {
  const response = await api.get<CarFiltersResponse>("/cars/filters", {
    signal,
  });

  return response.data;
}

export async function fetchCarById(carId: string, signal?: AbortSignal): Promise<Car> {
  const response = await api.get<Car>(`/cars/${carId}`, {
    signal,
  });

  return response.data;
}
