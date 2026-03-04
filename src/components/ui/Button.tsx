/**
 * Button — primary CTA and secondary action button
 *
 * Variants:
 *   primary  — gradient blue→purple fill, white text
 *   secondary — transparent with border, slate text, hover brightens
 *
 * Sizes: sm | md (default) | lg
 *
 * Renders <a> when href is provided, <button> otherwise.
 */

import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
}

const sizeClasses = {
  sm: "px-5 py-2 text-sm",
  md: "px-8 py-3 text-base",
  lg: "px-10 py-4 text-lg",
};

const variantClasses = {
  primary: [
    "shimmer",
    "bg-gradient-to-r from-accent-blue-600 to-accent-purple-500",
    "hover:from-accent-blue-500 hover:to-accent-purple-400",
    "text-white font-semibold glow-btn",
    "hover:shadow-[0_0_40px_rgba(59,130,246,0.45)]",
    "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-accent-blue-600 disabled:hover:to-accent-purple-500",
  ].join(" "),
  secondary: [
    "border border-border-active",
    "text-text-secondary hover:text-text-primary",
    "hover:border-accent-blue-500 hover:bg-accent-blue-500/5",
    "font-medium",
    "disabled:opacity-40 disabled:cursor-not-allowed",
  ].join(" "),
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base";

export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  onClick,
  href,
  disabled,
  type = "button",
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
