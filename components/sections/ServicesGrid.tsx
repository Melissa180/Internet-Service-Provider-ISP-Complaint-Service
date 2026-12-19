import Link from "next/link";
import Container from "@/components/ui/Container";
import { ChecklistIcon, ClockIcon, FlagIcon, HeadsetIcon, HistoryIcon } from "@/components/ui/ServiceIcons";

const services = [
  {
    href: "/file-complaint",
    icon: FlagIcon,
    title: "File a Complaint",
    body: "Report an issue with your internet service in minutes and get a reference number to follow up.",
    featured: true,
  },
  {
    href: "/track-status",
    icon: ClockIcon,
    title: "Track Status",
    body: "Check the progress of a complaint or service request using your reference number.",
  },
  {
    href: "/report-history",
    icon: HistoryIcon,
    title: "Report History",
    body: "Submit a report on a past or ongoing issue so our team can look into it.",
  },
  {
    href: "/survey",
    icon: ChecklistIcon,
    title: "Take the Survey",
    body: "Tell us about the service you're interested in and help us improve.",
  },
  {
    href: "/contact-support",
    icon: HeadsetIcon,
    title: "Contact Support",
    body: "Reach our support team directly by phone, email, or message.",
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-black py-20">
      <Container>
        <div className="max-w-3xl mx-auto text-center mb-12 flex flex-col items-center">
          <span className="inline-block bg-[var(--brand-orange)]/15 text-[var(--brand-orange)] text-xs font-bold tracking-widest uppercase px-3 py-1.5 mb-5">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-base text-white leading-tight">
            Everything you need, in one place
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ href, icon: Icon, title, body, featured }) => (
            <Link
              key={href}
              href={href}
              className={`group border border-neutral-800 bg-neutral-950/90 hover:border-[var(--brand-orange)] transition-colors p-8 flex flex-col ${
                featured ? "lg:row-span-2 justify-between" : "justify-start gap-4"
              }`}
            >
              <span className="inline-flex items-center justify-center w-14 h-14 shrink-0 bg-[var(--brand-orange)]/15 text-[var(--brand-orange)]">
                <Icon className="w-6 h-6" />
              </span>

              <div className={featured ? "mt-16 lg:mt-0" : ""}>
                <h3 className="text-white text-xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-400 text-sm">{body}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
