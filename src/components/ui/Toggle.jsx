"use client";

import { useId } from "react";

export function Toggle({
  id,
  label,
  description,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  className = "",
  ...props
}) {
  const generatedId = useId();
  const toggleId = id || generatedId;
  const descriptionId = `${toggleId}-desc`;

  return (
    <label
      htmlFor={toggleId}
      className={[
        "inline-flex w-full min-w-0 min-h-11 items-center justify-between gap-4 py-2 select-none",
        disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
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
      <span className="relative inline-flex shrink-0 items-center">
        <input
          id={toggleId}
          type="checkbox"
          role="switch"
          checked={checked}
          defaultChecked={defaultChecked}
          onChange={onChange}
          disabled={disabled}
          aria-describedby={description ? descriptionId : undefined}
          className="peer sr-only"
          {...props}
        />
        <span
          aria-hidden="true"
          className={[
            "relative h-7 w-12 rounded-full border border-primary-400 bg-primary-200 transition-colors duration-150 motion-reduce:transition-none",
            "peer-checked:border-accent peer-checked:bg-accent",
            "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
            "after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-background after:shadow-sm after:transition-transform after:duration-150 motion-reduce:after:transition-none",
            "peer-checked:after:translate-x-5",
          ].join(" ")}
        />
      </span>
    </label>
  );
}

export default Toggle;
