"use client";

import { useState } from "react";
import Select from "react-select";
import type { CarFiltersResponse } from "@/types/car";
import { selectStyles } from "./selectStyles";
import type { SelectOption } from "./selectStyles";
import styles from "./CarFilters.module.css";

interface CarFiltersProps {
  filtersData?: CarFiltersResponse;
  isLoading?: boolean;
}

const PRICE_STEP = 10;

export default function CarFilters({ filtersData, isLoading = false }: CarFiltersProps) {
  const [brand, setBrand] = useState<SelectOption | null>(null);
  const [price, setPrice] = useState<SelectOption | null>(null);
  const [minMileage, setMinMileage] = useState("");
  const [maxMileage, setMaxMileage] = useState("");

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

  const handleClear = () => {
    setBrand(null);
    setPrice(null);
    setMinMileage("");
    setMaxMileage("");
  };

  return (
    <form
      className={styles.form}
      aria-label="Car filters"
      onSubmit={(event) => event.preventDefault()}
    >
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
            placeholder="From"
            value={minMileage}
            onChange={(event) => {
              const value = event.target.value;

              if (/^\d*$/.test(value)) {
                setMinMileage(value);
              }
            }}
            className={styles.mileageInput}
          />

          <input
            type="text"
            inputMode="numeric"
            aria-label="Maximum mileage"
            placeholder="To"
            value={maxMileage}
            onChange={(event) => {
              const value = event.target.value;

              if (/^\d*$/.test(value)) {
                setMaxMileage(value);
              }
            }}
            className={styles.mileageInput}
          />
        </div>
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
