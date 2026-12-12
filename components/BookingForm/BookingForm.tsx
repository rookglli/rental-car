"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LuCircleAlert } from "react-icons/lu";
import { bookingSchema } from "@/schemas/bookingSchema";
import type { BookingRequest } from "@/types/booking";
import styles from "./BookingForm.module.css";

export default function BookingForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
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

  const onSubmit = () => {
    // Backend integration will be added in the next stage.
  };

  return (
    <section className={styles.booking} aria-labelledby="booking-title">
      <h2 id="booking-title" className={styles.title}>
        Book your car now
      </h2>

      <p className={styles.description}>Stay connected! We are always ready to help you.</p>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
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

        <button type="submit" className={styles.button}>
          Send
        </button>

        {isSubmitSuccessful && (
          <p className={styles.previewStatus} role="status">
            Form captured locally. Booking has not been sent yet.
          </p>
        )}
      </form>
    </section>
  );
}
