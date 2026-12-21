const VARIANT_CLASSES = {
  primary: "bg-primary text-foreground border-primary-600/30",
  accent: "bg-accent text-background border-accent",
  soft: "bg-surface text-primary-950 border-primary-300",
  subtle: "bg-primary-50 text-primary-900 border-primary-200",
  outline: "bg-transparent text-primary-900 border-primary-700",
  outlineLight: "bg-transparent text-primary-100 border-primary-300/60",
  dark: "bg-primary-950 text-primary-50 border-primary-950",
};

const DOT_CLASSES = {
  primary: "bg-foreground",
  accent: "bg-primary",
  soft: "bg-primary-700",
  subtle: "bg-primary-600",
  outline: "bg-primary-700",
  outlineLight: "bg-primary",
  dark: "bg-primary",
};

const SIZE_CLASSES = {
  sm: "px-2.5 py-0.5 text-xs gap-1.5",
  md: "px-3 py-1 text-xs sm:text-sm gap-2",
};

export function Badge({
  variant = "soft",
  size = "md",
  dot = false,
  className = "",
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.soft;
  const dotClass = DOT_CLASSES[variant] || DOT_CLASSES.soft;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <span
      className={[
        "inline-flex max-w-full items-center rounded-full border font-medium leading-tight whitespace-nowrap",
        sizeClass,
        variantClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {dot && (
        <span
          className={`size-1.5 shrink-0 rounded-full ${dotClass}`}
          aria-hidden="true"
        />
      )}
      <span className="truncate">{children}</span>
    </span>
  );
}

export default Badge;
