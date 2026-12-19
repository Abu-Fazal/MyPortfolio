import React from "react";
import { Button } from "../atoms/Button.jsx";
import { Icon } from "../atoms/Icon.jsx";
import { Input } from "../atoms/Input.jsx";
import { Label } from "../atoms/Label.jsx";
import { Textarea } from "../atoms/Textarea.jsx";
import { Text } from "../atoms/Text.jsx";

export const FormField = React.forwardRef(function FormField(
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
    <div className={`flex flex-col gap-mono-nano ${className}`.trim()}>
      {label ? (
        <Label htmlFor={id} required={required}>
          {label}
        </Label>
      ) : null}

      <div className="relative flex items-center">
        {multiline ? (
          <Textarea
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
          <Input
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
          <Button
            variant="textOnly"
            size="sm"
            aria-label={`Clear ${label || "input"}`}
            onClick={onClear}
            className="absolute right-1 text-mono-grey-400 hover:text-mono-coal-500 dark:hover:text-white"
          >
            <Icon name="close" size={14} />
          </Button>
        ) : null}
      </div>

      {hasError ? (
        <Text
          id={`${id}-error`}
          as="p"
          scale={100}
          weight="medium"
          role="alert"
          className="text-mono-coal-500"
        >
          {error}
        </Text>
      ) : helperText ? (
        <Text
          id={`${id}-helper`}
          as="p"
          scale={100}
          className="text-mono-grey-400 dark:text-mono-grey-300"
        >
          {helperText}
        </Text>
      ) : null}
    </div>
  );
});
