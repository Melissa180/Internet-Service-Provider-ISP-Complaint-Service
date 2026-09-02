import Container from "@/components/ui/Container";
import LinkButton from "@/components/ui/LinkButton";
import ArrowIcon from "@/components/ui/ArrowIcon";

export default function CTASection() {
  return (
    <section className="bg-orange-500 py-16">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Having issues with your service?</h2>
          <p className="text-white/90 mt-1">Let us know — most complaints get a response within 48 hours.</p>
        </div>
        <LinkButton href="/file-complaint" variant="dark" className="uppercase tracking-wide text-sm shrink-0">
          File a Complaint <ArrowIcon />
        </LinkButton>
      </Container>
    </section>
  );
}
