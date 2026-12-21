import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "eyebrow mb-4 flex items-center gap-3",
            align === "center" && "justify-center",
            tone === "dark" ? "text-yellow" : "text-action"
          )}
        >
          <span
            aria-hidden
            className={cn(
              "inline-block h-px w-8",
              tone === "dark" ? "bg-yellow" : "bg-action"
            )}
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display balance text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-5xl",
          tone === "dark" ? "text-paper" : "text-navy"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "pretty mt-5 text-base leading-relaxed md:text-lg",
            tone === "dark" ? "text-gray" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}