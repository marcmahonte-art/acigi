import { Hero } from "@/components/sections/home/Hero";
import {
  GroupPresentation,
  ExpertisesSection,
  SecteursSection,
  CycleSection,
  SPVSection,
  ProjetsSection,
  ESGSection,
  VisionSection,
  PartenairesSection,
  ActualitesSection,
  ContactCTA,
} from "@/components/sections/home/HomeSections";
import { AssistantDemo } from "@/components/ui/AssistantDemo";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: site.name,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    alternateName: site.name,
    slogan: site.signature,
    description: site.positioning,
    url: site.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abidjan",
      addressCountry: "CI",
    },
    telephone: site.phones,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Hero />
      <GroupPresentation />
      <ExpertisesSection />
      <SecteursSection />
      <CycleSection />
      <SPVSection />
      <ProjetsSection />
      <ESGSection />
      <VisionSection />
      <PartenairesSection />
      <ActualitesSection />
      <ContactCTA />
      <AssistantDemo />
    </>
  );
}