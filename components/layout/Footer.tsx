import Image from "next/image";
import Link from "next/link";
import LinkButton from "@/components/ui/LinkButton";
import ArrowIcon from "@/components/ui/ArrowIcon";
import NewsletterForm from "@/components/ui/NewsletterForm";

const supportLinks = [
  { href: "/file-complaint", label: "File Complaint" },
  { href: "/track-status", label: "Track Status" },
  { href: "/report-history", label: "Report History" },
  { href: "/survey", label: "Survey" },
];

const socialLinks = [
  { href: "#", label: "Facebook" },
  { href: "#", label: "Instagram" },
  { href: "#", label: "X" },
  { href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-black">
      <section
        className="relative min-h-[420px] flex items-center"
        style={{
          backgroundImage: "url('/team-office.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/75" />

        <div className="relative z-10 w-full px-6 sm:px-12 lg:px-20 py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <div className="max-w-xl flex flex-col gap-4">
            <p className="text-gray-300 text-sm">Stay Connected</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
              Stay online, without the downtime.
            </h2>
            <p className="text-gray-300 text-sm sm:text-base">
              One short email when it matters service alerts, maintenance windows, and updates. No
              spam, no fluff.
            </p>
          </div>

          <NewsletterForm />
        </div>
      </section>

      <div className="px-6 sm:px-12 lg:px-20 py-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image src="/logo.png" alt="Orange Liberia" width={32} height={32} className="h-8 w-8 rounded-none" />
          <span className="text-white font-bold text-lg">Orange Liberia</span>
        </Link>

        <div className="flex flex-wrap gap-12">
          <div>
            <p className="text-white text-xs font-bold tracking-widest uppercase mb-3">Support</p>
            <ul className="flex flex-col gap-2 text-sm">
              {supportLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-gray-400 hover:text-orange-400">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white text-xs font-bold tracking-widest uppercase mb-3">Follow Us</p>
            <ul className="flex flex-col gap-2 text-sm">
              {socialLinks.map(({ href, label }) => (
                <li key={label}>
                  <a href={href} className="text-gray-400 hover:text-orange-400">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <LinkButton href="/file-complaint" className="uppercase tracking-wide text-sm">
            File a Complaint <ArrowIcon />
          </LinkButton>
          <LinkButton href="/contact-support" variant="dark" className="uppercase tracking-wide text-sm">
            Contact Support <ArrowIcon />
          </LinkButton>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 sm:px-12 lg:px-20 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Orange Liberia ISP Complaint System. All rights reserved.
      </div>
    </footer>
  );
}
