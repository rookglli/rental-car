"use client";

import Image from "next/image";
import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  onReset: () => void;
}

export default function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <section className={styles.emptyState} aria-labelledby="empty-state-title">
      <Image
        src="/images/rental-car-empty.png"
        alt=""
        width={408}
        height={408}
        className={styles.image}
      />

      <h2 id="empty-state-title" className={styles.title}>
        No cars found
      </h2>

      <p className={styles.description}>
        We couldn&apos;t find any cars that match your current filters. Try changing your search
        criteria or reset the filters.
      </p>

      <button type="button" className={styles.button} onClick={onReset}>
        Reset filters
      </button>
    </section>
  );
}
