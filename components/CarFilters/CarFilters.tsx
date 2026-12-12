"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Select from "react-select";
import type { CarFilters as CarFiltersValues, CarFiltersResponse } from "@/types/car";
import { selectStyles } from "./selectStyles";
import type { SelectOption } from "./selectStyles";
import styles from "./CarFilters.module.css";

interface CarFiltersProps {
  filtersData?: CarFiltersResponse;
  isLoading?: boolean;
  onSearch: (filters: CarFiltersValues) => void;
}

const PRICE_STEP = 10;

export default function CarFilters({ filtersData, isLoading = false, onSearch }: CarFiltersProps) {
  const [brand, setBrand] = useState<SelectOption | null>(null);
  const [price, setPrice] = useState<SelectOption | null>(null);
  const [minMileage, setMinMileage] = useState("");
  const [maxMileage, setMaxMileage] = useState("");
  const [mileageError, setMileageError] = useState("");

  const brandOptions: SelectOption[] =
    filtersData?.brands.map((brandName) => ({
      value: brandName,
      label: brandName,
    })) ?? [];

  const priceOptions: SelectOption[] = [];

  if (filtersData) {
    const { min, max } = filtersData.price;

    for (let value = min; value <= max; value += PRICE_STEP) {
      priceOptions.push({
        value: String(value),
        label: String(value),
      });
    }

    if (priceOptions.at(-1)?.value !== String(max)) {
      priceOptions.push({
        value: String(max),
        label: String(max),
      });
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const min = minMileage !== "" ? Number(minMileage) : undefined;
    const max = maxMileage !== "" ? Number(maxMileage) : undefined;

    if (
      (min !== undefined && (!Number.isSafeInteger(min) || min < 0)) ||
      (max !== undefined && (!Number.isSafeInteger(max) || max < 0))
    ) {
      setMileageError("Please enter a valid mileage.");
      return;
    }

    if (min !== undefined && max !== undefined && min > max) {
      setMileageError("Minimum mileage cannot exceed maximum mileage.");
      return;
    }

    setMileageError("");

    const filters: CarFiltersValues = {};

    if (brand) {
      filters.brand = brand.value;
    }

    if (price) {
      filters.price = Number(price.value);
    }

    if (min !== undefined) {
      filters.minMileage = min;
    }

    if (max !== undefined) {
      filters.maxMileage = max;
    }

    onSearch(filters);
  };

  const handleClear = () => {
    setBrand(null);
    setPrice(null);
    setMinMileage("");
    setMaxMileage("");
    setMileageError("");

    onSearch({});
  };

  return (
    <form className={styles.form} aria-label="Car filters" onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="car-brand" className={styles.label}>
          Car brand
        </label>

        <Select<SelectOption, false>
          instanceId="car-brand"
          inputId="car-brand"
          options={brandOptions}
          value={brand}
          onChange={setBrand}
          placeholder="Choose a brand"
          styles={selectStyles}
          isMulti={false}
          isSearchable={false}
          isLoading={isLoading}
          isDisabled={!filtersData}
          maxMenuHeight={240}
          menuPlacement="bottom"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="car-price" className={styles.label}>
          Price/ 1 hour
        </label>

        <Select<SelectOption, false>
          instanceId="car-price"
          inputId="car-price"
          options={priceOptions}
          value={price}
          onChange={setPrice}
          placeholder="Choose a price"
          styles={selectStyles}
          isMulti={false}
          isSearchable={false}
          isLoading={isLoading}
          isDisabled={!filtersData}
          maxMenuHeight={192}
          menuPlacement="bottom"
          formatOptionLabel={(option, { context }) =>
            context === "value" ? `To $${option.value}` : option.label
          }
        />
      </div>

      <div className={styles.field}>
        <span id="mileage-label" className={styles.label}>
          Car mileage / km
        </span>

        <div className={styles.mileage} role="group" aria-labelledby="mileage-label">
          <input
            type="text"
            inputMode="numeric"
            aria-label="Minimum mileage"
            aria-invalid={Boolean(mileageError)}
            aria-describedby={mileageError ? "mileage-error" : undefined}
            placeholder="From"
            value={minMileage}
            onChange={(event) => {
              const value = event.target.value;

              if (/^\d*$/.test(value)) {
                setMinMileage(value);
                setMileageError("");
              }
            }}
            className={styles.mileageInput}
          />

          <input
            type="text"
            inputMode="numeric"
            aria-label="Maximum mileage"
            aria-invalid={Boolean(mileageError)}
            aria-describedby={mileageError ? "mileage-error" : undefined}
            placeholder="To"
            value={maxMileage}
            onChange={(event) => {
              const value = event.target.value;

              if (/^\d*$/.test(value)) {
                setMaxMileage(value);
                setMileageError("");
              }
            }}
            className={styles.mileageInput}
          />
        </div>

        {mileageError && (
          <p id="mileage-error" className={styles.error} role="alert">
            {mileageError}
          </p>
        )}
      </div>

      <div className={styles.actions}>
        <button type="submit" className={styles.searchButton}>
          Search
        </button>

        <button type="button" className={styles.clearButton} onClick={handleClear}>
          Clear filters
        </button>
      </div>
    </form>
  );
}
