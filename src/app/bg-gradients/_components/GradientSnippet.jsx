"use client";

import { useState } from "react";

export function GradientSnippet({ classNameLabel, cssCode, tokens }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cssCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-background/12 bg-background/[0.04] backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-background/10 px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Active Gradient Class
          </span>
          <code className="rounded-md border border-background/15 bg-background/10 px-2 py-0.5 font-mono text-xs text-background">
            .{classNameLabel}
          </code>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-8 items-center rounded-lg border border-background/20 bg-background/10 px-3 py-1 text-xs font-semibold text-background transition-colors hover:border-primary/60 hover:bg-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
        >
          {copied ? "Copied!" : "Copy CSS"}
        </button>
      </div>

      <pre className="w-full overflow-x-auto px-4 py-4 font-mono text-xs leading-relaxed text-background/85 sm:px-5 sm:text-[13px]">
        <code>{cssCode}</code>
      </pre>

      {tokens && tokens.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 border-t border-background/10 px-4 py-3 sm:px-5">
          {tokens.map((t) => (
            <div
              key={t.name}
              className="inline-flex items-center gap-2 rounded-full border border-background/12 bg-background/[0.04] px-2.5 py-1"
            >
              <span
                className="size-3 shrink-0 rounded-full border border-background/25"
                style={{ backgroundColor: `var(${t.varName})` }}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] text-background/80">
                {t.name} ({t.hex})
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GradientSnippet;
