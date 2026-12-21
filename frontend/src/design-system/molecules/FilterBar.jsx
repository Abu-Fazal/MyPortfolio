import React from "react";
import { Select } from "../atoms/Select.jsx";
import { Text } from "../atoms/Text.jsx";
import { SearchBox } from "./SearchBox.jsx";

export function FilterBar({
  searchValue = "",
  onSearchChange,
  categoryValue = "",
  onCategoryChange,
  categories = [],
  searchPlaceholder = "Search...",
  categoryLabel = "All categories",
  className = "",
  idPrefix = "filter"
}) {
  return (
    <div className={`flex flex-col gap-mono-base md:flex-row md:items-end ${className}`.trim()}>
      <div className="flex-1">
        <Text as="label" htmlFor={`${idPrefix}-search`} scale={200} weight="medium" className="mb-mono-nano block text-mono-grey-500 dark:text-mono-grey-300">
          Search
        </Text>
        <SearchBox
          id={`${idPrefix}-search`}
          value={searchValue}
          onChange={(event) => onSearchChange?.(event.target.value)}
          onClear={() => onSearchChange?.("")}
          placeholder={searchPlaceholder}
          ariaLabel={searchPlaceholder}
        />
      </div>

      <div className="w-full md:w-64">
        <Text as="label" htmlFor={`${idPrefix}-category`} scale={200} weight="medium" className="mb-mono-nano block text-mono-grey-500 dark:text-mono-grey-300">
          Category
        </Text>
        <Select
          id={`${idPrefix}-category`}
          value={categoryValue}
          onChange={(event) => onCategoryChange?.(event.target.value)}
          aria-label="Filter by category"
        >
          <option value="">{categoryLabel}</option>
          {categories.map((category) => (
            <option key={category.value || category._id || category.slug} value={category.value || category.slug || category._id}>
              {category.label || category.name}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
