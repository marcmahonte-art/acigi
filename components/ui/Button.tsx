import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "outline-light" | "outline-dark" | "link";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm font-display font-semibold transition-colors duration-200 select-none";

const variants: Record<Variant, string> = {
  primary: "bg-action text-paper hover:bg-action-hover",
  accent: "bg-yellow text-navy hover:bg-yellow/90",
  "outline-light": "border border-paper/30 text-paper hover:bg-paper hover:text-navy",
  "outline-dark": "border border-navy/25 text-navy hover:bg-navy hover:text-paper",
  link: "text-action hover:text-action-hover underline-offset-4 hover:underline px-0",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  type = "button",
  onClick,
  disabled,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}) {
  const classes = cn(
    base,
    variants[variant],
    variant !== "link" && sizes[size],
    disabled && "opacity-50 pointer-events-none",
    className
  );
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 shrink-0" />}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}