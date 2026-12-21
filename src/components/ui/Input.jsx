import { forwardRef, useId } from "react";

export const Input = forwardRef(function Input(
  {
    id,
    label,
    helperText,
    error,
    leadingIcon,
    trailingIcon,
    className = "",
    containerClassName = "",
    required = false,
    disabled = false,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const messageId = `${inputId}-message`;
  const hasMessage = Boolean(error || helperText);

  return (
    <div className={["flex w-full min-w-0 flex-col gap-1.5", containerClassName].filter(Boolean).join(" ")}>
      {label && (
        <label
          htmlFor={inputId}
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
      <div className="relative flex w-full min-w-0 items-center">
        {leadingIcon && (
          <span
            className="pointer-events-none absolute left-3.5 flex shrink-0 items-center text-primary-900"
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={[
            "min-h-11 w-full min-w-0 max-w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm sm:text-base text-foreground placeholder:text-primary-900/60 transition-colors duration-150",
            "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent focus-visible:border-accent",
            "disabled:cursor-not-allowed disabled:bg-primary-50 disabled:opacity-65",
            error
              ? "border-primary-950 bg-primary-50"
              : "border-primary-300 hover:border-primary-600",
            leadingIcon ? "pl-10" : "",
            trailingIcon ? "pr-10" : "",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
        {trailingIcon && (
          <span
            className="pointer-events-none absolute right-3.5 flex shrink-0 items-center text-primary-900"
            aria-hidden="true"
          >
            {trailingIcon}
          </span>
        )}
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

export const Textarea = forwardRef(function Textarea(
  {
    id,
    label,
    helperText,
    error,
    rows = 4,
    className = "",
    containerClassName = "",
    required = false,
    disabled = false,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const textareaId = id || generatedId;
  const messageId = `${textareaId}-message`;
  const hasMessage = Boolean(error || helperText);

  return (
    <div className={["flex w-full min-w-0 flex-col gap-1.5", containerClassName].filter(Boolean).join(" ")}>
      {label && (
        <label
          htmlFor={textareaId}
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
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={hasMessage ? messageId : undefined}
        className={[
          "w-full min-w-0 max-w-full resize-y rounded-xl border bg-background px-3.5 py-2.5 text-sm sm:text-base text-foreground placeholder:text-primary-900/60 transition-colors duration-150",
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
      />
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

export default Input;
