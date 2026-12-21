import { forwardRef } from "react";

const VARIANT_CLASSES = {
  primary:
    "bg-primary text-foreground border-primary hover:bg-primary-600 hover:border-primary-600 active:bg-primary-700",
  accent:
    "bg-accent text-background border-accent hover:bg-accent/90 active:bg-accent/95",
  secondary:
    "bg-surface text-foreground border-primary-300 hover:bg-primary-200 hover:border-primary-400 active:bg-primary-300",
  outline:
    "bg-transparent text-foreground border-primary-700 hover:bg-primary-50 active:bg-surface",
  outlineLight:
    "bg-transparent text-background border-background/50 hover:bg-background/10 hover:border-background active:bg-background/20 focus-visible:outline-primary",
  ghost:
    "bg-transparent text-foreground border-transparent hover:bg-primary-50 active:bg-surface",
  dark:
    "bg-primary-950 text-background border-primary-950 hover:bg-primary-900 active:bg-primary-800",
};

const SIZE_CLASSES = {
  sm: "min-h-9 px-3.5 py-1.5 text-sm gap-1.5 rounded-lg",
  md: "min-h-11 px-5 py-2.5 text-sm sm:text-base gap-2 rounded-xl",
  lg: "min-h-12 px-6 py-3 text-base gap-2.5 rounded-xl",
};

function Spinner() {
  return (
    <svg
      className="size-4 shrink-0 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export const Button = forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    fullWidth = false,
    loading = false,
    disabled = false,
    type = "button",
    className = "",
    children,
    ...props
  },
  ref
) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const isDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={[
        "inline-flex max-w-full items-center justify-center border font-semibold leading-none transition-colors duration-150 cursor-pointer",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "disabled:cursor-not-allowed disabled:opacity-55",
        fullWidth ? "w-full" : "w-auto",
        sizeClass,
        variantClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {loading && <Spinner />}
      <span className="inline-flex min-w-0 items-center gap-2 truncate">
        {children}
      </span>
    </button>
  );
});

export default Button;
