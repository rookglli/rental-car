"use client";

import { useMutation } from "@tanstack/react-query";
import { createBookingRequest } from "@/lib/api/booking";
import type { BookingRequest, BookingResponse } from "@/types/booking";

export function useBooking(carId: string) {
  return useMutation<BookingResponse, Error, BookingRequest>({
    mutationKey: ["booking", carId],

    mutationFn: (booking) => createBookingRequest(carId, booking),

    retry: false,

    networkMode: "always",
  });
}
