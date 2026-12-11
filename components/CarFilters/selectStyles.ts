import type { StylesConfig } from "react-select";

export interface SelectOption {
  value: string;
  label: string;
}

export const selectStyles: StylesConfig<SelectOption, false> = {
  control: (base, state) => ({
    ...base,
    minHeight: 44,
    height: 44,
    border: 0,
    borderRadius: 12,
    backgroundColor: "var(--color-white)",
    boxShadow: state.isFocused ? "0 0 0 1px var(--color-accent)" : "none",
    cursor: state.isDisabled ? "not-allowed" : "pointer",
    fontSize: 16,
    fontWeight: 500,
  }),

  valueContainer: (base) => ({
    ...base,
    padding: "0 16px",
  }),

  placeholder: (base) => ({
    ...base,
    color: "var(--color-primary)",
  }),

  singleValue: (base) => ({
    ...base,
    color: "var(--color-primary)",
  }),

  input: (base) => ({
    ...base,
    margin: 0,
    padding: 0,
    color: "var(--color-primary)",
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),

  dropdownIndicator: (base, state) => ({
    ...base,
    padding: 12,
    color: "var(--color-primary)",
    transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : "rotate(0deg)",
    transition: "transform 250ms ease-in-out",

    "&:hover": {
      color: "var(--color-accent)",
    },
  }),

  menu: (base) => ({
    ...base,
    marginTop: 4,
    borderRadius: 12,
    backgroundColor: "var(--color-white)",
    boxShadow: "0 4px 16px rgba(16, 24, 40, 0.08)",
    overflow: "hidden",
    zIndex: 20,
  }),

  menuList: (base) => ({
    ...base,
    padding: "8px 0",
    scrollbarWidth: "thin",
    scrollbarColor: "var(--color-border) transparent",

    "&::-webkit-scrollbar": {
      width: 8,
    },

    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "var(--color-border)",
      borderRadius: 8,
    },
  }),

  option: (base, state) => ({
    ...base,
    padding: "6px 16px",
    fontSize: 16,
    lineHeight: "20px",
    fontWeight: 500,
    cursor: "pointer",

    color: state.isSelected || state.isFocused ? "var(--color-primary)" : "var(--color-secondary)",

    backgroundColor: state.isFocused ? "var(--color-gray-300)" : "var(--color-white)",

    "&:active": {
      backgroundColor: "var(--color-gray-100)",
    },
  }),
};
