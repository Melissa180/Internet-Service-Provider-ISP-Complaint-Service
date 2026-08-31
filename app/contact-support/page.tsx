"use client";

import { useState } from "react";
import Hero from "@/components/ui/Hero";
import Card from "@/components/ui/Card";
import Field from "@/components/ui/Field";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import { useSubmitState } from "@/hooks/useSubmitState";

export default function ContactSupport() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { status, setStatus } = useSubmitState();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/send-contact", {
        method: "POST",
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Failed to send message:", error);
      setStatus("error");
    }
  };

  return (
    <>
      <Hero
        backgroundImage="/customer-support.jpg"
        title="Contact Support"
        description="Need help? Reach out to our support team using the details below, or send us a message."
        minHeight="min-h-[40vh]"
        align="center"
      />

      <main className="flex-1 w-full flex flex-col items-center px-6 py-16">
        <div className="w-full max-w-md flex flex-col gap-6 mb-8">
          <Card className="grid sm:grid-cols-2 gap-6">
            <div>
              <h2 className="text-sm font-semibold text-white mb-1">Email</h2>
              <a href="mailto:melissayyeanay@gmail.com" className="text-orange-400 hover:underline text-sm">
                melissayyeanay@gmail.com
              </a>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white mb-1">Phone</h2>
              <a href="tel:+231761225390" className="text-orange-400 hover:underline text-sm">
                +231 761225390
              </a>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white mb-1">Office Hours</h2>
              <p className="text-gray-300 text-sm">Mon – Fri: 8:00 AM – 6:00 PM</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white mb-1">Office Location</h2>
              <p className="text-gray-300 text-sm">Byepass, Monrovia</p>
            </div>
          </Card>
        </div>

        <Card className="max-w-md">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {status === "success" && <Alert variant="success">Message sent! We'll get back to you soon.</Alert>}
            {status === "error" && <Alert variant="error">Something went wrong. Please try again.</Alert>}

            <Field label="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Field
              label="Your Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Field
              label="Your Message"
              multiline
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />

            <Button type="submit" fullWidth disabled={status === "loading"}>
              {status === "loading" ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </Card>
      </main>
    </>
  );
}
