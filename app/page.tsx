import Hero from "@/components/ui/Hero";
import LinkButton from "@/components/ui/LinkButton";
import ArrowIcon from "@/components/ui/ArrowIcon";
import StatsStrip from "@/components/sections/StatsStrip";
import ServicesGrid from "@/components/sections/ServicesGrid";
import HowItWorks from "@/components/sections/HowItWorks";
import FAQ from "@/components/sections/FAQ";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Hero
        backgroundImage="/team-office.jpg"
        eyebrow="ORANGE LIBERIA"
        title="ISP Complaint System"
        description="File a complaint about your internet service, track its status, or take our survey to help us improve. We're here to make sure your connection stays reliable."
        minHeight="min-h-screen"
      >
        <div className="flex flex-wrap gap-4">
          <LinkButton href="/file-complaint" className="uppercase tracking-wide text-sm">
            File a Complaint
          </LinkButton>
          <LinkButton href="/track-status" variant="dark" className="uppercase tracking-wide text-sm">
            Track Status <ArrowIcon />
          </LinkButton>
        </div>
      </Hero>

      <StatsStrip />
      <ServicesGrid />
      <HowItWorks />
      <FAQ />
      <CTASection />
    </>
  );
}
