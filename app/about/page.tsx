import Hero from "@/components/ui/Hero";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";

const sections = [
  {
    title: "Our Mission",
    body: "To deliver reliable, affordable internet service while making it easy for customers to get support when something goes wrong.",
  },
  {
    title: "Coverage Area",
    body: "We currently serve Monrovia and surrounding regions, with plans to expand coverage nationwide.",
  },
  {
    title: "Why This Portal Exists",
    body: "This complaint system was built so customers can report service issues quickly, track resolution progress, and reach support without long wait times.",
  },
];

export default function About() {
  return (
    <>
      <Hero backgroundImage="/technician-network.jpg" title="About Us" minHeight="min-h-[40vh]" align="center" />

      <Container className="py-16">
        <p className="max-w-2xl mx-auto text-center text-gray-300 mb-10">
          ISP is an Internet Service Provider that operates under Orange Liberia to provide reliable
          internet services. We believe fast, dependable connectivity should be accessible to everyone.
          Our goal is to make sure that our customers have a seamless experience with our services that
          they can rely on.
        </p>

        <div className="grid gap-6 sm:grid-cols-3">
          {sections.map(({ title, body }) => (
            <Card key={title}>
              <h2 className="text-xl font-semibold text-white mb-2">{title}</h2>
              <p className="text-gray-300 text-sm">{body}</p>
            </Card>
          ))}
        </div>
      </Container>
    </>
  );
}
