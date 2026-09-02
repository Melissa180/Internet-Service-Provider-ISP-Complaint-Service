import Container from "@/components/ui/Container";

const steps = [
  {
    number: "01",
    title: "Tell us what's wrong",
    body: "File a complaint in minutes — company, location, and what happened.",
  },
  {
    number: "02",
    title: "We look into it",
    body: "Our team reviews your report and reaches out if we need more details.",
  },
  {
    number: "03",
    title: "Track it to resolution",
    body: "Follow your reference number until your issue is fully resolved.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-gray-950 py-20">
      <Container>
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-orange-500 text-sm font-bold tracking-[0.2em] uppercase mb-3">How It Works</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Three steps to a resolved issue</h2>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {steps.map(({ number, title, body }) => (
            <div key={number} className="flex flex-col gap-3">
              <span className="text-orange-500 text-4xl font-bold">{number}</span>
              <h3 className="text-white text-xl font-semibold">{title}</h3>
              <p className="text-gray-400 text-sm">{body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
