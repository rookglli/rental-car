import { isAxiosError } from "axios";

export function getBookingErrorMessage(error: unknown): string {
  if (!isAxiosError(error)) {
    return "Something went wrong. Unable to confirm your booking request.";
  }

  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return "The request timed out. We could not confirm your booking.";
  }

  if (!error.response) {
    return "Unable to confirm your booking. Please check your internet connection.";
  }

  const status = error.response.status;

  if (status === 400 || status === 422) {
    return "Please check your booking details and try again.";
  }

  if (status === 404) {
    return "This car is no longer available.";
  }

  if (status === 429) {
    return "Too many requests. Please try again later.";
  }

  if (status >= 500) {
    return "Server error. We could not confirm your booking request.";
  }

  return "Unable to confirm your booking request.";
}
