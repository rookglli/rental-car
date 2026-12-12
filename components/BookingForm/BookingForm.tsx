"use client";

import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LuCircleAlert } from "react-icons/lu";
import toast from "react-hot-toast";
import { useBooking } from "@/hooks/useBooking";
import { bookingSchema } from "@/schemas/bookingSchema";
import type { BookingRequest } from "@/types/booking";
import { getBookingErrorMessage } from "@/utils/getBookingErrorMessage";
import styles from "./BookingForm.module.css";

interface BookingFormProps {
  carId: string;
}

export default function BookingForm({ carId }: BookingFormProps) {
  const submissionLock = useRef(false);

  const { mutateAsync, isPending } = useBooking(carId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingRequest>({
    resolver: zodResolver(bookingSchema),

    defaultValues: {
      name: "",
      email: "",
      comment: "",
    },

    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const isBusy = isPending || isSubmitting;

  return (
    <section className={styles.booking} aria-labelledby="booking-title">
      <h2 id="booking-title" className={styles.title}>
        Book your car now
      </h2>

      <p className={styles.description}>Stay connected! We are always ready to help you.</p>

      <form
        className={styles.form}
        onSubmit={async (event) => {
          event.preventDefault();

          if (submissionLock.current) {
            return;
          }

          submissionLock.current = true;

          let bookingSent = false;

          try {
            await handleSubmit(async (booking) => {
              await mutateAsync(booking);

              bookingSent = true;
            })(event);

            if (bookingSent) {
              reset();

              toast.success("Booking request sent successfully! We will contact you soon.");
            }
          } catch (error: unknown) {
            toast.error(getBookingErrorMessage(error));
          } finally {
            submissionLock.current = false;
          }
        }}
        aria-busy={isBusy}
        noValidate
      >
        <div className={styles.fields}>
          <div className={styles.field}>
            <div className={styles.control}>
              <input
                {...register("name")}
                type="text"
                placeholder="Name*"
                aria-label="Name"
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "booking-name-error" : undefined}
                autoComplete="name"
                readOnly={isBusy}
                className={styles.input}
              />

              {errors.name && (
                <>
                  <span className={styles.floatingLabel} aria-hidden="true">
                    Name*
                  </span>

                  <LuCircleAlert className={styles.errorIcon} aria-hidden="true" />
                </>
              )}
            </div>

            {errors.name && (
              <p id="booking-name-error" className={styles.errorMessage} role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <div className={styles.control}>
              <input
                {...register("email")}
                type="email"
                placeholder="Email*"
                aria-label="Email"
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "booking-email-error" : undefined}
                autoComplete="email"
                readOnly={isBusy}
                className={styles.input}
              />

              {errors.email && (
                <>
                  <span className={styles.floatingLabel} aria-hidden="true">
                    Email*
                  </span>

                  <LuCircleAlert className={styles.errorIcon} aria-hidden="true" />
                </>
              )}
            </div>

            {errors.email && (
              <p id="booking-email-error" className={styles.errorMessage} role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <div className={styles.control}>
              <textarea
                {...register("comment")}
                placeholder="Comment"
                aria-label="Comment"
                aria-required="true"
                aria-invalid={!!errors.comment}
                aria-describedby={errors.comment ? "booking-comment-error" : undefined}
                readOnly={isBusy}
                className={styles.textarea}
              />

              {errors.comment && <LuCircleAlert className={styles.errorIcon} aria-hidden="true" />}
            </div>

            {errors.comment && (
              <p id="booking-comment-error" className={styles.errorMessage} role="alert">
                {errors.comment.message}
              </p>
            )}
          </div>
        </div>

        <button type="submit" className={styles.button} disabled={isBusy}>
          {isBusy ? "Sending..." : "Send"}
        </button>
      </form>
    </section>
  );
}
