"use client";

import { useForm } from "react-hook-form";
import type { BookingRequest } from "@/types/booking";
import styles from "./BookingForm.module.css";

export default function BookingForm() {
  const {
    register,
    handleSubmit,
    formState: { isSubmitSuccessful },
  } = useForm<BookingRequest>({
    defaultValues: {
      name: "",
      email: "",
      comment: "",
    },
  });

  const onSubmit = () => {
    // Backend integration will be added in the next stages.
  };

  return (
    <section className={styles.booking} aria-labelledby="booking-title">
      <h2 id="booking-title" className={styles.title}>
        Book your car now
      </h2>

      <p className={styles.description}>Stay connected! We are always ready to help you.</p>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={styles.fields}>
          <input
            {...register("name")}
            type="text"
            placeholder="Name*"
            aria-label="Name"
            autoComplete="name"
            className={styles.input}
          />

          <input
            {...register("email")}
            type="email"
            placeholder="Email*"
            aria-label="Email"
            autoComplete="email"
            className={styles.input}
          />

          <textarea
            {...register("comment")}
            placeholder="Comment"
            aria-label="Comment"
            className={styles.textarea}
          />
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
