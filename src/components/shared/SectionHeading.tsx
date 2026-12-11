import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface SectionHeadingProps {
  overline?: string;
  title: ReactNode;
  text?: string;
  align?: "left" | "center";
  /** "dark" renders light text for use on forest-green surfaces. */
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  overline,
  title,
  text,
  align = "left",
  tone = "dark",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {overline ? (
        <p
          className={cn(
            "mb-3 text-xs font-bold uppercase tracking-[0.2em]",
            tone === "light" ? "text-gold-soft" : "text-gold-dark",
          )}
        >
          {overline}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl",
          tone === "light" ? "text-white" : "text-forest",
        )}
      >
        {title}
      </h2>
      {text ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            tone === "light" ? "text-[#D6E3DC]" : "text-ink-soft",
          )}
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}
