import {
  DraftingCompass,
  HardHat,
  Landmark,
  Container,
  HandCoins,
  Settings,
  Leaf,
  Users,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/** Résolution des icônes déclarées par nom dans /data (une seule famille : Lucide). */
const registry: Record<string, LucideIcon> = {
  DraftingCompass,
  HardHat,
  Landmark,
  Container,
  HandCoins,
  Settings,
  Leaf,
  Users,
  ShieldCheck,
};

export function DataIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = registry[name] ?? DraftingCompass;
  return <Cmp aria-hidden className={className} strokeWidth={1.75} />;
}