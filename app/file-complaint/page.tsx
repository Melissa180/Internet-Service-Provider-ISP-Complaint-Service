"use client";

import { useState } from "react";
import PageIntro from "@/components/ui/PageIntro";
import Card from "@/components/ui/Card";
import Field from "@/components/ui/Field";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import { useSubmitState } from "@/hooks/useSubmitState";

export default function FileComplaint() {
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [reason, setReason] = useState("");
  const { status, setStatus } = useSubmitState();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/send-complaint", {
        method: "POST",
        body: JSON.stringify({ company, location, reason }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setCompany("");
      setLocation("");
      setReason("");
    } catch (error) {
      console.error("Failed to submit complaint:", error);
      setStatus("error");
    }
  };

  return (
    <main className="flex-1 w-full flex flex-col items-center px-6 py-16">
      <PageIntro
        title="File a Complaint"
        description="Tell us what happened and we'll follow up with you directly."
      />

      <Card className="max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {status === "success" && <Alert variant="success">Complaint submitted! We'll be in touch.</Alert>}
          {status === "error" && <Alert variant="error">Something went wrong. Please try again.</Alert>}

          <Field label="Company Name" value={company} onChange={(e) => setCompany(e.target.value)} required />
          <Field label="Location" value={location} onChange={(e) => setLocation(e.target.value)} required />
          <Field
            label="Reason for Complaint"
            multiline
            rows={5}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
          />

          <Button type="submit" fullWidth disabled={status === "loading"}>
            {status === "loading" ? "Submitting..." : "Submit Complaint"}
          </Button>
        </form>
      </Card>
    </main>
  );
}
