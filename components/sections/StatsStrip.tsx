"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "@/components/ui/Container";
import LinkButton from "@/components/ui/LinkButton";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 2400, prefix: "", suffix: "+", label: "Complaints Resolved" },
  { value: 48, prefix: "< ", suffix: "hr", label: "Average Response Time" },
  { value: 98, prefix: "", suffix: "%", label: "Customer Satisfaction" },
  { value: 24, prefix: "", suffix: "/7", label: "Complaint Filing Availability" },
];

export default function StatsStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stats-reveal", {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      numberRefs.current.forEach((el, i) => {
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: stats[i].value,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(counter.val).toLocaleString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-black py-20">
      <Container>
        <div className="flex flex-col  lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <span className="stats-reveal inline-block bg-orange-500/15 text-orange-400 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-none mb-5">
              Why Choose Us
            </span>
            <h2 className="stats-reveal text-3xl sm:text-4xl lg:text-5xl font-base text-white leading-14">
              We keep Liberia connected with reliable service, fast response, and support you can
              count on.
            </h2>
          </div>

          <LinkButton href="/about" className=" shrink-0">
            About Us
          </LinkButton>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="stats-reveal bg-orange-500/60 rounded-none p-8">
              <p className="text-4xl sm:text-6xl font-base text-white whitespace-nowrap">
                {stat.prefix}
                <span
                  ref={(el) => {
                    numberRefs.current[i] = el;
                  }}
                >
                  0
                </span>
                {stat.suffix}
              </p>
              <p className="text-white text-sm mt-4">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
