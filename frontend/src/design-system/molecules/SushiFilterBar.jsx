import React from "react";
import { SushiSelect } from "../atoms/SushiSelect.jsx";
import { SushiText } from "../atoms/SushiText.jsx";
import { SushiSearchBox } from "./SushiSearchBox.jsx";

/**
 * Sushi Filter Bar Molecule combining search and category controls.
 */
export function SushiFilterBar({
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
    <div className={`flex flex-col gap-sushi-base md:flex-row md:items-end ${className}`.trim()}>
      <div className="flex-1">
        <SushiText as="label" htmlFor={`${idPrefix}-search`} scale={200} weight="medium" className="mb-sushi-nano block text-sushi-grey-500 dark:text-sushi-grey-300">
          Search
        </SushiText>
        <SushiSearchBox
          id={`${idPrefix}-search`}
          value={searchValue}
          onChange={(event) => onSearchChange?.(event.target.value)}
          onClear={() => onSearchChange?.("")}
          placeholder={searchPlaceholder}
          ariaLabel={searchPlaceholder}
        />
      </div>

      <div className="w-full md:w-64">
        <SushiText as="label" htmlFor={`${idPrefix}-category`} scale={200} weight="medium" className="mb-sushi-nano block text-sushi-grey-500 dark:text-sushi-grey-300">
          Category
        </SushiText>
        <SushiSelect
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
        </SushiSelect>
      </div>
    </div>
  );
}
