"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";

const faqs = [
  {
    q: "How do I file a complaint?",
    a: "Go to the File Complaint page, enter your company, location, and a description of the issue, then submit. You'll get a reference number to track it.",
  },
  {
    q: "How long does it take to resolve a complaint?",
    a: "Most complaints are reviewed within 24–48 hours. Resolution time depends on the issue, but we'll keep you updated throughout.",
  },
  {
    q: "Can I check the status of my complaint later?",
    a: "Yes — use the Track Status page with your reference number any time.",
  },
  {
    q: "Is filing a complaint or taking the survey free?",
    a: "Yes, filing a complaint, submitting a report, and taking the survey are all completely free.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-black py-20">
      <Container className="max-w-3xl">
        <div className="text-center mb-12">
          <p className="text-orange-500 text-sm font-bold tracking-[0.2em] uppercase mb-3">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Common questions</h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map(({ q, a }, i) => {
            const open = openIndex === i;
            return (
              <div key={q} className="border border-gray-700 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-white font-semibold bg-neutral-950/90 hover:bg-neutral-900 transition-colors"
                  aria-expanded={open}
                >
                  {q}
                  <span className={`shrink-0 text-orange-500 text-xl leading-none transition-transform ${open ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
                {open && <div className="px-5 py-4 text-gray-300 text-sm bg-neutral-950/60">{a}</div>}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
