"use client";

import styles from "./LoadMoreButton.module.css";

interface LoadMoreButtonProps {
  onLoadMore: () => void;
  isLoading: boolean;
  isDisabled: boolean;
  hasError: boolean;
}

export default function LoadMoreButton({
  onLoadMore,
  isLoading,
  isDisabled,
  hasError,
}: LoadMoreButtonProps) {
  return (
    <div className={styles.wrapper}>
      {hasError && !isLoading && (
        <p className={styles.error} role="alert">
          Failed to load more cars. Please try again.
        </p>
      )}

      <button
        type="button"
        className={styles.button}
        onClick={onLoadMore}
        disabled={isDisabled || isLoading}
        aria-busy={isLoading}
      >
        {isLoading ? "Loading..." : "Load more"}
      </button>
    </div>
  );
}
