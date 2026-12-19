import React from "react";
import { SushiButton } from "../atoms/SushiButton.jsx";
import { SushiIcon } from "../atoms/SushiIcon.jsx";
import { SushiInput } from "../atoms/SushiInput.jsx";
import { SushiLabel } from "../atoms/SushiLabel.jsx";
import { SushiTextarea } from "../atoms/SushiTextarea.jsx";
import { SushiText } from "../atoms/SushiText.jsx";

/**
 * Sushi Form Field Molecule combining Label, Input, optional Clear button, and validation message.
 */
export const SushiFormField = React.forwardRef(function SushiFormField(
  {
    id,
    label,
    required = false,
    error = "",
    helperText = "",
    onClear,
    showClear = false,
    variant = "boxed",
    multiline = false,
    rows = 4,
    className = "",
    inputProps = {},
    ...rest
  },
  ref
) {
  const hasError = Boolean(error);
  const describedById = hasError ? `${id}-error` : helperText ? `${id}-helper` : undefined;

  return (
    <div className={`flex flex-col gap-sushi-nano ${className}`.trim()}>
      {label ? (
        <SushiLabel htmlFor={id} required={required}>
          {label}
        </SushiLabel>
      ) : null}

      <div className="relative flex items-center">
        {multiline ? (
          <SushiTextarea
            ref={ref}
            id={id}
            rows={rows}
            hasError={hasError}
            aria-describedby={describedById}
            className={showClear ? "pr-9" : ""}
            {...inputProps}
            {...rest}
          />
        ) : (
          <SushiInput
            ref={ref}
            id={id}
            variant={variant}
            hasError={hasError}
            aria-describedby={describedById}
            className={showClear ? "pr-9" : ""}
            {...inputProps}
            {...rest}
          />
        )}

        {showClear && onClear ? (
          <SushiButton
            variant="textOnly"
            size="sm"
            aria-label={`Clear ${label || "input"}`}
            onClick={onClear}
            className="absolute right-1 text-sushi-grey-400 hover:text-sushi-coal-500 dark:hover:text-white"
          >
            <SushiIcon name="close" size={14} />
          </SushiButton>
        ) : null}
      </div>

      {hasError ? (
        <SushiText
          id={`${id}-error`}
          as="p"
          scale={100}
          weight="medium"
          role="alert"
          className="text-sushi-red-500"
        >
          {error}
        </SushiText>
      ) : helperText ? (
        <SushiText
          id={`${id}-helper`}
          as="p"
          scale={100}
          className="text-sushi-grey-400 dark:text-sushi-grey-300"
        >
          {helperText}
        </SushiText>
      ) : null}
    </div>
  );
});
