import { forwardRef, useId } from "react";

export const Select = forwardRef(function Select(
  {
    id,
    label,
    helperText,
    error,
    placeholder,
    options = [],
    className = "",
    containerClassName = "",
    required = false,
    disabled = false,
    children,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const selectId = id || generatedId;
  const messageId = `${selectId}-message`;
  const hasMessage = Boolean(error || helperText);

  return (
    <div className={["flex w-full min-w-0 flex-col gap-1.5", containerClassName].filter(Boolean).join(" ")}>
      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-foreground"
        >
          {label}
          {required && (
            <span className="ml-1 text-primary-800" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className="relative w-full min-w-0">
        <select
          ref={ref}
          id={selectId}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={[
            "min-h-11 w-full min-w-0 max-w-full appearance-none truncate rounded-xl border bg-background pl-3.5 pr-10 py-2.5 text-sm sm:text-base text-foreground transition-colors duration-150 cursor-pointer",
            "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent focus-visible:border-accent",
            "disabled:cursor-not-allowed disabled:bg-primary-50 disabled:opacity-65",
            error
              ? "border-primary-950 bg-primary-50"
              : "border-primary-300 hover:border-primary-600",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              disabled={opt.disabled}
            >
              {opt.label}
            </option>
          ))}
          {children}
        </select>
        <svg
          className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-primary-900"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
      {hasMessage && (
        <p
          id={messageId}
          className={`text-xs leading-normal ${
            error ? "font-medium text-primary-950" : "text-primary-900"
          }`}
          role={error ? "alert" : undefined}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
});

export default Select;
