import api from "./client";
import type { BookingRequest, BookingResponse } from "@/types/booking";

export async function createBookingRequest(
  carId: string,
  booking: BookingRequest,
): Promise<BookingResponse> {
  const response = await api.post<BookingResponse>(`/cars/${carId}/booking-requests`, booking);

  return response.data;
}
