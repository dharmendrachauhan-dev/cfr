"use client";

import { useState } from "react";

const VARIANT_CLASSES = {
  info: "bg-accent/5 border-accent text-foreground",
  brand: "bg-surface border-primary-500 text-foreground",
  subtle: "bg-primary-50 border-primary-300 text-foreground",
  warning: "bg-primary-100 border-primary-800 text-primary-950",
  dark: "bg-accent border-accent text-background",
};

const ICON_COLOR_CLASSES = {
  info: "text-accent",
  brand: "text-primary-800",
  subtle: "text-primary-700",
  warning: "text-primary-900",
  dark: "text-primary",
};

function AlertIcon({ variant }) {
  if (variant === "warning") {
    return (
      <svg
        className="size-5 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    );
  }
  return (
    <svg
      className="size-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

export function Alert({
  variant = "brand",
  title,
  dismissible = false,
  onDismiss,
  className = "",
  children,
  ...props
}) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.brand;
  const iconClass = ICON_COLOR_CLASSES[variant] || ICON_COLOR_CLASSES.brand;

  const handleDismiss = () => {
    setVisible(false);
    if (onDismiss) onDismiss();
  };

  return (
    <div
      role={variant === "warning" ? "alert" : "status"}
      className={[
        "flex w-full min-w-0 items-start gap-3 rounded-2xl border p-4 sm:p-5",
        variantClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <span className={`mt-0.5 shrink-0 ${iconClass}`}>
        <AlertIcon variant={variant} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {title && (
          <p className="text-sm sm:text-base font-semibold leading-snug">
            {title}
          </p>
        )}
        {children && (
          <div className="text-sm leading-relaxed opacity-90">{children}</div>
        )}
      </div>
      {dismissible && (
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss alert"
          className={[
            "inline-flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors cursor-pointer",
            "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent",
            variant === "dark"
              ? "text-background/80 hover:bg-background/10 hover:text-background focus-visible:outline-primary"
              : "text-primary-900 hover:bg-primary-200/70 hover:text-foreground focus-visible:outline-accent",
          ].join(" ")}
        >
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default Alert;
