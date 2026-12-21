import { cn } from "@/lib/utils";

type Tone = "neutral" | "yellow" | "green" | "blue" | "red" | "dark";

const tones: Record<Tone, string> = {
  neutral: "bg-cream text-navy",
  yellow: "bg-yellow text-navy",
  green: "bg-green/15 text-green",
  blue: "bg-blue/12 text-action",
  red: "bg-red/12 text-red",
  dark: "bg-paper/10 text-paper",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.14em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}