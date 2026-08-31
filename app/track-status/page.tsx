"use client";

import { useState } from "react";
import PageIntro from "@/components/ui/PageIntro";
import Card from "@/components/ui/Card";
import Field from "@/components/ui/Field";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";

export default function TrackStatus() {
  const [reference, setReference] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="flex-1 w-full flex flex-col items-center px-6 py-16">
      <PageIntro
        title="Track Your Request"
        description="Enter your reference number to check the status of your complaint or service request."
      />

      <Card className="max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 items-end">
          <div className="flex-1 w-full">
            <Field
              label="Reference Number"
              placeholder="e.g. CMP-1023"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              required
            />
          </div>
          <Button type="submit">Check Status</Button>
        </form>

        {submitted && (
          <div className="mt-6">
            <Alert variant="success">
              Thanks — we&apos;ve received your reference number{" "}
              <span className="font-semibold">{reference}</span>. Our team will follow up with you
              directly by phone or email regarding the current status of your request.
            </Alert>
          </div>
        )}
      </Card>
    </main>
  );
}
