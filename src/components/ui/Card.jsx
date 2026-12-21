const VARIANT_CLASSES = {
  default: "bg-background text-foreground border-primary-200 shadow-sm",
  surface: "bg-surface text-foreground border-primary-300",
  tint: "bg-primary-50 text-foreground border-primary-200",
  accent: "bg-accent text-background border-accent shadow-sm",
};

export function Card({
  variant = "default",
  padding = "none",
  className = "",
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default;
  const paddingClass =
    padding === "sm"
      ? "p-4"
      : padding === "md"
      ? "p-5 sm:p-6"
      : padding === "lg"
      ? "p-6 sm:p-8"
      : "";

  return (
    <div
      className={[
        "flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border",
        variantClass,
        paddingClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className = "", children, ...props }) {
  return (
    <div
      className={["flex flex-col gap-1.5 p-5 sm:p-6 pb-0", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({ as: Tag = "h3", className = "", children, ...props }) {
  return (
    <Tag
      className={["text-lg font-semibold leading-snug tracking-tight", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function CardDescription({ className = "", children, ...props }) {
  return (
    <p
      className={["text-sm leading-relaxed opacity-80", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({ className = "", children, ...props }) {
  return (
    <div
      className={["flex-1 min-w-0 p-5 sm:p-6", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardFooter({ className = "", children, ...props }) {
  return (
    <div
      className={[
        "flex flex-wrap items-center gap-3 px-5 sm:px-6 pb-5 sm:pb-6 pt-0",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
