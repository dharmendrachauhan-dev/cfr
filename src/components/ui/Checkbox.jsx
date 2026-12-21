"use client";

import { useEffect, useId, useRef } from "react";

export function Checkbox({
  id,
  label,
  description,
  indeterminate = false,
  disabled = false,
  className = "",
  containerClassName = "",
  ...props
}) {
  const generatedId = useId();
  const checkboxId = id || generatedId;
  const descriptionId = `${checkboxId}-desc`;
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <label
      htmlFor={checkboxId}
      className={[
        "inline-flex w-full min-w-0 min-h-11 items-start gap-3 py-2 select-none",
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
        containerClassName,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <input
        ref={inputRef}
        id={checkboxId}
        type="checkbox"
        disabled={disabled}
        aria-describedby={description ? descriptionId : undefined}
        className={["ui-checkbox mt-0.5", className].filter(Boolean).join(" ")}
        {...props}
      />
      {(label || description) && (
        <span className="flex min-w-0 flex-col gap-0.5">
          {label && (
            <span className="text-sm font-medium leading-snug text-foreground">
              {label}
            </span>
          )}
          {description && (
            <span
              id={descriptionId}
              className="text-xs leading-relaxed text-primary-900"
            >
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
}

export default Checkbox;
