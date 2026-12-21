import { ArrowDown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

function FlowBox({
  children,
  accent = false,
}: {
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className={
        accent
          ? "rounded-md border-2 border-yellow bg-navy px-6 py-4 text-center"
          : "rounded-md bg-navy px-6 py-4 text-center"
      }
    >
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <div aria-hidden className="flex justify-center py-2 text-gray">
      <ArrowDown className="size-5" />
    </div>
  );
}

/** Schéma SPV : ACIGI → structuration → SPV → parties prenantes → réalisation. */
export function SPVDiagram() {
  return (
    <Reveal className="rounded-lg border border-line bg-cream p-6 md:p-10">
      <p className="eyebrow mb-8 text-center text-action">Schéma de structuration</p>
      <div className="mx-auto max-w-md">
        <FlowBox>
          <span className="font-display text-base font-bold uppercase tracking-wide text-paper">ACIGI</span>
          <span className="mt-1 block text-xs text-gray">Développeur · Arrangeur · Partenaire</span>
        </FlowBox>
        <Arrow />
        <FlowBox>
          <span className="font-display text-sm font-semibold uppercase tracking-wide text-paper">
            Structuration du projet
          </span>
        </FlowBox>
        <Arrow />
        <FlowBox accent>
          <span className="font-display text-base font-bold uppercase tracking-wide text-yellow">
            SPV / Société de projet
          </span>
          <span className="mt-1 block text-xs text-gray">Entité dédiée par opération</span>
        </FlowBox>
        <Arrow />
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {["Investisseurs", "Banques", "Partenaires", "EPC"].map((label) => (
            <div key={label} className="rounded-sm border border-navy-line bg-navy-soft px-2 py-3 text-center">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-paper">{label}</span>
            </div>
          ))}
        </div>
        <Arrow />
        <FlowBox>
          <span className="font-display text-sm font-semibold uppercase tracking-wide text-paper">
            Réalisation et valorisation de l'actif
          </span>
        </FlowBox>
      </div>
    </Reveal>
  );
}